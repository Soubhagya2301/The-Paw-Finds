const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');
const crypto = require('crypto');
const User = require('./UserModel')
const { sendBrandedMail } = require('../utils/mailer');
const isGmailAddress = (email) => email.toLowerCase().endsWith('@gmail.com');

const otpSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  otpCode: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
  }
});

otpSchema.statics.genOtp = async function (name, email, password) {
  const exists = await User.findOne({ email })
  if (exists) {
    throw Error('Email already in use')
  }
  if (!name || !email || !password) {
    throw new Error('All fields must be filled');
  }

  if (!validator.isEmail(email)) {
    throw new Error('Email not valid');
  }
  if (!isGmailAddress(email)) {
    throw new Error('Email must end with @gmail.com');
  }

  if (!validator.isStrongPassword(password)) {
    throw new Error('Password not strong enough');
  }

  const existingOtp = await this.findOne({ email });
  if (existingOtp) {
    if (existingOtp.expiresAt > Date.now()) {
      const timeRemainingMs = existingOtp.expiresAt - Date.now();
      const minutesRemaining = Math.floor(timeRemainingMs / 1000 / 60);
      const secondsRemaining = Math.floor((timeRemainingMs / 1000) % 60);
      throw new Error(`An OTP has already been sent. Please wait ${minutesRemaining} minute(s) and ${secondsRemaining} second(s) before requesting again.`);
    } else {
      await this.deleteOne({ email });
    }
  }

  // Clean up any stale OTP entries for this email
  await this.deleteMany({ email });

  const otp = crypto.randomInt(100000, 999999).toString();
  const plainOtp = otp;

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(otp, salt);

  const expiresAt = new Date(Date.now() + 60 * 1000); // 60 seconds - allow quick resend

  const userOtp = await this.create({ name, email, otpCode: hash, expiresAt });

  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_APP_PASS?.replace(/\s+/g, '').trim();

  userOtp.plainOtp = plainOtp; // always attach for client display if needed

  if (!emailUser || !emailPass) {
    console.warn('Email sender not configured; returning OTP only.');
    userOtp.emailSent = false;
    return userOtp;
  }

  const mailOptions = {
    to: email,
    subject: 'PawFinds - Your OTP Code',
    text: `Dear ${name},\n\nWelcome to PawFinds! We are excited to have you with us.\n\nYour one-time passcode is: ${otp}\n\nIt expires in 60 seconds.\n\nHelpful tips:\n- Do not share this code with anyone.\n- If this wasn't you, ignore this email and contact PawFinds support.\n- Need help? Just reply and we will assist.\n\nWarm wags,\nTeam PawFinds`,
    html: `<div style="font-family: Arial, sans-serif; color: #0f172a;">
        <p>Dear ${name},</p>
        <p>Welcome to PawFinds! We are excited to have you with us.</p>
        <p><strong>Your one-time passcode:</strong> <span style="font-size: 20px; letter-spacing: 2px;">${otp}</span></p>
        <p>This code expires in 60 seconds.</p>
        <ul style="padding-left:18px; margin-top:8px; margin-bottom:12px;">
          <li>Do not share this code with anyone.</li>
          <li>If this wasn’t you, ignore this email and contact PawFinds support.</li>
          <li>Need help? Just reply and we will assist.</li>
        </ul>
        <img src="cid:pawfindsBanner" alt="PawFinds" style="width:100%; max-width:480px; height:auto; margin-top:12px; border-radius: 12px; display:block;" />
        <p style="margin-top: 16px;">Warm wags,<br/>Team PawFinds</p>
      </div>`,
  };

  try {
    console.log(`Sending OTP email to: ${email}`);
    if (process.env.NODE_ENV !== 'production' || process.env.LOG_OTP === 'true') {
      console.log(`DEV OTP for ${email}: ${otp}`);
    }
    await sendBrandedMail(mailOptions);
    console.log(`OTP email sent successfully to: ${email}`);
    userOtp.emailSent = true;
    return userOtp;
  } catch (error) {
    console.error('Error sending OTP email:', {
      code: error.code,
      command: error.command,
      response: error.response,
      message: error.message
    });
    userOtp.emailSent = false;
    console.warn('Returning OTP without email delivery.');
    return userOtp;
  }
}

otpSchema.statics.verifyOtp = async function (email, otp) {
  if (!email || !otp) {
    throw new Error('All fields must be filled');
  }

  const userOtp = await this.findOne({ email });
  if (!userOtp) {
    throw new Error('OTP not found for this email');
  }

  if (userOtp.expiresAt < Date.now()) {
    await this.deleteOne({ email });
    throw new Error('OTP has expired');
  }

  const isMatch = await bcrypt.compare(otp, userOtp.otpCode);
  if (!isMatch) {
    throw new Error('Incorrect OTP');
  }

  await this.deleteOne({ email });

  return { success: true, message: 'OTP verified successfully' };
}

otpSchema.statics.forgotOtp = async function (email) {
  if (!email) {
    throw new Error('Email is Required');
  }
  if (!validator.isEmail(email)) {
    throw new Error('Email not valid');
  }
  if (!isGmailAddress(email)) {
    throw new Error('Email must end with @gmail.com');
  }

  const exists = await User.findOne({ email });
  if (!exists) {
    throw new Error('Email not found');
  }

  const existingOtp = await this.findOne({ email });
  if (existingOtp) {
    if (existingOtp.expiresAt > Date.now()) {
      const timeRemainingMs = existingOtp.expiresAt - Date.now();
      const minutesRemaining = Math.floor(timeRemainingMs / 1000 / 60);
      const secondsRemaining = Math.floor((timeRemainingMs / 1000) % 60);
      throw new Error(`An OTP has already been sent. Please wait ${minutesRemaining} minute(s) and ${secondsRemaining} second(s) before requesting again.`);
    } else {
      await this.deleteOne({ email });
    }
  }

  // Clean up any stale OTP entries for this email
  await this.deleteMany({ email });

  const otp = crypto.randomInt(100000, 999999).toString();
  const plainOtp = otp;

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(otp, salt);

  const expiresAt = new Date(Date.now() + 60 * 1000); // 60 seconds - allow quick resend

  const userOtp = await this.create({ name: exists.name, email, otpCode: hash, expiresAt });

  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_APP_PASS?.replace(/\s+/g, '').trim();

  userOtp.plainOtp = plainOtp; // always attach for client display if needed

  if (!emailUser || !emailPass) {
    console.warn('Email sender not configured; returning OTP only.');
    userOtp.emailSent = false;
    return userOtp;
  }

  const mailOptions = {
    to: email,
    subject: 'PawFinds - Reset Your Password',
    text: `Dear ${exists.name},\n\nWe received a request to reset your password and want to get you back in quickly.\n\nYour one-time passcode is: ${otp}\n\nIt expires in 60 seconds.\n\nHelpful tips:\n- Only use this code on the PawFinds app/site.\n- If you didn't request a reset, ignore this email and tell us.\n- Need help? Just reply and we will assist.\n\nWarm wags,\nTeam PawFinds`,
    html: `<div style="font-family: Arial, sans-serif; color: #0f172a;">
        <p>Dear ${exists.name},</p>
        <p>We received a request to reset your password and want to get you back in quickly.</p>
        <p><strong>Your one-time passcode:</strong> <span style="font-size: 20px; letter-spacing: 2px;">${otp}</span></p>
        <p>This code expires in 60 seconds.</p>
        <ul style="padding-left:18px; margin-top:8px; margin-bottom:12px;">
          <li>Only use this code on the PawFinds app/site.</li>
          <li>If you didn't request a reset, ignore this email and tell us.</li>
          <li>Need help? Just reply and we will assist.</li>
        </ul>
        <img src="cid:pawfindsBanner" alt="PawFinds" style="width:100%; max-width:480px; height:auto; margin-top:12px; border-radius: 12px; display:block;" />
        <p style="margin-top: 16px;">Warm wags,<br/>Team PawFinds</p>
      </div>`
  };

  try {
    if (process.env.NODE_ENV !== 'production' || process.env.LOG_OTP === 'true') {
      console.log(`DEV OTP for ${email}: ${otp}`);
    }
    await sendBrandedMail(mailOptions);
    userOtp.emailSent = true;
    return userOtp;
  } catch (error) {
    console.error('Error sending OTP email:', {
      code: error.code,
      command: error.command,
      response: error.response,
      message: error.message
    });
    userOtp.emailSent = false;
    console.warn('Returning OTP without email delivery.');
    return userOtp;
  }
};




module.exports = mongoose.model('Otp', otpSchema);
