const { createOtp, verifyOtp } = require('../services/otpGenerator');
const { sendOtpEmail } = require('../services/emailService');
const { sendOtpSms } = require('../services/smsService');

/**
 * POST /otp/send
 * Body: { identifier: string, channel: 'email' | 'sms', purpose: string }
 */
async function sendOtp(req, res, next) {
  try {
    const { identifier, channel = 'email', purpose = 'signup' } = req.body;

    if (!identifier) {
      return res.status(400).json({
        status: 'error',
        message: 'Identifier (email or phone) is required',
      });
    }

    const validPurposes = ['signup', 'login', 'password_reset', 'phone_verify'];
    if (!validPurposes.includes(purpose)) {
      return res.status(400).json({
        status: 'error',
        message: `Invalid purpose. Must be one of: ${validPurposes.join(', ')}`,
      });
    }

    const { code, expiresIn } = await createOtp(identifier, purpose);

    let sendResult;
    if (channel === 'sms') {
      sendResult = await sendOtpSms(identifier, code);
    } else {
      sendResult = await sendOtpEmail(identifier, code, purpose);
    }

    if (!sendResult.success) {
      if (process.env.NODE_ENV !== 'production') {
        console.log(`📱 OTP for ${identifier}: ${code} (delivery failed, but code stored in Redis)`);
        return res.status(200).json({
          status: 'success',
          message: `OTP generated (delivery via ${channel} failed — check console for code in dev mode)`,
          data: {
            expiresIn,
            channel,
            ...(process.env.NODE_ENV !== 'production' && { devCode: code }),
          },
        });
      }
      return res.status(500).json({ status: 'error', message: 'Failed to send OTP' });
    }

    res.status(200).json({
      status: 'success',
      message: `OTP sent via ${channel}`,
      data: {
        expiresIn,
        channel,
        ...(sendResult.previewUrl && { previewUrl: sendResult.previewUrl }),
        ...(process.env.NODE_ENV !== 'production' && { devCode: code }),
      },
    });
  } catch (error) {
    if (error.message.includes('wait before requesting')) {
      return res.status(429).json({ status: 'error', message: error.message });
    }
    next(error);
  }
}

/**
 * POST /otp/verify
 * Body: { identifier: string, code: string, purpose: string }
 */
async function verifyOtpHandler(req, res, next) {
  try {
    const { identifier, code, purpose = 'signup' } = req.body;

    if (!identifier || !code) {
      return res.status(400).json({
        status: 'error',
        message: 'Identifier and code are required',
      });
    }

    if (code.length !== 6 || !/^\d{6}$/.test(code)) {
      return res.status(400).json({
        status: 'error',
        message: 'OTP must be a 6-digit number',
      });
    }

    const result = await verifyOtp(identifier, code, purpose);

    if (!result.valid) {
      return res.status(400).json({
        status: 'error',
        message: result.message,
      });
    }

    res.status(200).json({
      status: 'success',
      message: result.message,
      data: { verified: true },
    });
  } catch (error) {
    if (error.message.includes('Too many verification')) {
      return res.status(429).json({ status: 'error', message: error.message });
    }
    next(error);
  }
}

/**
 * POST /otp/resend
 * Body: { identifier: string, channel: 'email' | 'sms', purpose: string }
 */
async function resendOtp(req, res, next) {
  return sendOtp(req, res, next);
}

module.exports = { sendOtp, verifyOtpHandler, resendOtp };
