/**
 * SMS Service — Twilio integration (optional)
 *
 * To enable SMS OTP:
 * 1. Install twilio: pnpm --filter @adityafixpro/otp-service add twilio
 * 2. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER in .env
 */

/**
 * Send an OTP via SMS
 * @param {string} phoneNumber - Recipient phone number (E.164 format)
 * @param {string} code - OTP code
 * @returns {Promise<{success: boolean, messageId?: string}>}
 */
async function sendOtpSms(phoneNumber, code) {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    console.warn('⚠️ Twilio not configured — SMS OTP skipped');
    return { success: false, error: 'SMS service not configured' };
  }

  try {
    const twilio = require('twilio');
    const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

    const message = await client.messages.create({
      body: `Your AdityaFixPro verification code is: ${code}. It expires in 5 minutes.`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber,
    });

    return { success: true, messageId: message.sid };
  } catch (error) {
    console.error('SMS send error:', error);
    return { success: false, error: error.message };
  }
}

module.exports = { sendOtpSms };
