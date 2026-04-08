const nodemailer = require('nodemailer');
const dns = require('dns').promises;
const net = require('net');
const path = require('path');
const fs = require('fs');

const bannerImagePath = path.join(__dirname, '..', 'images', 'pawfinds-banner-wide.jpeg');

const buildHostsToTry = async (host) => {
  const hosts = [];
  if (!net.isIP(host)) {
    try {
      const ipv6 = await dns.resolve6(host);
      if (ipv6.length) {
        hosts.push(...ipv6);
      }
    } catch {
      // ignore IPv6 resolution issues
    }
  }
  hosts.push(host);
  return hosts;
};

const sendBrandedMail = async (mailOptions) => {
  const emailUser = process.env.EMAIL_USER?.trim();
  const emailPass = process.env.EMAIL_APP_PASS?.replace(/\s+/g, '').trim();

  if (!emailUser || !emailPass) {
    const err = new Error('Email sender not configured');
    err.isConfigError = true;
    throw err;
  }

  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
  const smtpSecure = smtpPort === 465;

  const baseOptions = {
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: emailUser,
      pass: emailPass
    },
    tls: {
      rejectUnauthorized: false,
      servername: smtpHost
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000
  };

  const hostsToTry = await buildHostsToTry(smtpHost);
  let lastError;

  const bannerExists = fs.existsSync(bannerImagePath);
  if (!bannerExists) {
    console.warn('Banner image not found at', bannerImagePath, '- continuing without attachment.');
  }

  for (const host of hostsToTry) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        ...baseOptions
      });

      await transporter.sendMail({
        from: emailUser,
        attachments: [
          ...(bannerExists ? [{
            filename: 'pawfinds-banner-wide.jpeg',
            path: bannerImagePath,
            cid: 'pawfindsBanner'
          }] : []),
          ...(mailOptions.attachments || [])
        ],
        ...mailOptions
      });
      return;
    } catch (error) {
      lastError = error;
      const retriable = ['ETIMEDOUT', 'ECONNECTION', 'ESOCKET'].includes(error.code);
      if (!retriable) {
        break;
      }
    }
  }

  throw lastError;
};

module.exports = {
  sendBrandedMail,
  bannerImagePath
};
