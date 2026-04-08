require('dotenv').config({ path: './.env', override: true });
const { sendBrandedMail } = require('./utils/mailer');

async function testEmail() {
  try {
    await sendBrandedMail({
      to: 'test@example.com', // replace with a real email for testing
      subject: 'Test OTP',
      text: 'Test OTP: 123456',
      html: '<p>Test OTP: <strong>123456</strong></p>'
    });
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

testEmail();