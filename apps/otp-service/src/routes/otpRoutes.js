const express = require('express');
const router = express.Router();
const { sendOtp, verifyOtpHandler, resendOtp } = require('../controllers/otpController');
const { otpSendLimiter, otpVerifyLimiter } = require('../middleware/rateLimiter');
const redis = require('../config/redis');

// POST /otp/send — Generate and send OTP
router.post('/send', otpSendLimiter, sendOtp);

// POST /otp/verify — Verify an OTP code
router.post('/verify', otpVerifyLimiter, verifyOtpHandler);

// POST /otp/resend — Resend OTP (same as send, with rate limiting)
router.post('/resend', otpSendLimiter, resendOtp);

// DEV helper: GET /otp/dev?identifier=... — return stored OTP (only in non-production)
router.get('/dev', async (req, res) => {
	if (process.env.NODE_ENV === 'production') {
		return res.status(403).json({ status: 'error', message: 'Not allowed' });
	}

	const { identifier, purpose = 'signup' } = req.query;
	if (!identifier) {
		return res.status(400).json({ status: 'error', message: 'identifier is required' });
	}

	try {
		const key = `otp:${purpose}:${identifier}`;
		const code = await redis.get(key);
		if (!code) {
			return res.status(404).json({ status: 'error', message: 'OTP not found or expired' });
		}
		res.json({ status: 'success', code });
	} catch (err) {
		res.status(500).json({ status: 'error', message: err.message });
	}
});

module.exports = router;
