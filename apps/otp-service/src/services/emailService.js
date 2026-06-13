const nodemailer = require('nodemailer');

let transporter;

async function getTransporter() {
  if (transporter) return transporter;

  // For development: use Ethereal (test email service)
  if (process.env.NODE_ENV !== 'production' && !process.env.SMTP_HOST) {
    console.log('⚠️ No SMTP config — using Ethereal (test email service)');
    if (!process.env.ETHEREAL_USER || !process.env.ETHEREAL_PASS) {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      console.log(`✅ Ethereal test account created: ${testAccount.user}`);
      return transporter;
    }

    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: process.env.ETHEREAL_USER,
        pass: process.env.ETHEREAL_PASS,
      },
    });
    return transporter;
  }

  // Production: use configured SMTP
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return transporter;
}

/**
 * Send an OTP email
 * @param {string} to - Recipient email
 * @param {string} code - OTP code
 * @param {string} purpose - Purpose of OTP
 * @returns {Promise<{success: boolean, messageId?: string, previewUrl?: string}>}
 */
async function sendOtpEmail(to, code, purpose = 'signup') {
  const transport = await getTransporter();

  const purposeLabels = {
    signup: 'Account Verification',
    login: 'Login Verification',
    password_reset: 'Password Reset',
    phone_verify: 'Phone Verification',
  };

  const subject = `${purposeLabels[purpose] || 'Verification'} - Your OTP Code`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0;padding:0;background-color:#f5f7fa;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
      <div style="max-width:480px;margin:40px auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
        <div style="background:linear-gradient(135deg,#2563eb,#7c3aed);padding:32px 24px;text-align:center;">
          <h1 style="color:#ffffff;margin:0;font-size:24px;font-weight:700;">AdityaFixPro</h1>
          <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:14px;">${purposeLabels[purpose] || 'Verification'}</p>
        </div>
        <div style="padding:32px 24px;text-align:center;">
          <p style="color:#374151;font-size:16px;margin:0 0 24px;">Your one-time verification code is:</p>
          <div style="background:#f0f4ff;border:2px dashed #2563eb;border-radius:12px;padding:20px;margin:0 auto;display:inline-block;">
            <span style="font-size:36px;font-weight:800;letter-spacing:8px;color:#1e40af;">${code}</span>
          </div>
          <p style="color:#6b7280;font-size:14px;margin:24px 0 0;">This code will expire in <strong>5 minutes</strong>.</p>
          <p style="color:#6b7280;font-size:13px;margin:8px 0 0;">If you didn't request this code, please ignore this email.</p>
        </div>
        <div style="background:#f9fafb;padding:16px 24px;text-align:center;border-top:1px solid #e5e7eb;">
          <p style="color:#9ca3af;font-size:12px;margin:0;">&copy; ${new Date().getFullYear()} AdityaFixPro. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    const info = await transport.sendMail({
      from: process.env.SMTP_FROM || '"AdityaFixPro" <noreply@adityafixpro.com>',
      to,
      subject,
      html,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log('📧 Preview URL:', previewUrl);
    }

    return { success: true, messageId: info.messageId, previewUrl: previewUrl || undefined };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
}

module.exports = { sendOtpEmail };
