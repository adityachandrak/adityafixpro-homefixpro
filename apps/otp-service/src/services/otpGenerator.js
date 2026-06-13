const redis = require('../config/redis');
const crypto = require('crypto');

const OTP_LENGTH = 6;
const OTP_TTL_SECONDS = parseInt(process.env.OTP_TTL_SECONDS || '300', 10); // 5 minutes
const MAX_ATTEMPTS = parseInt(process.env.OTP_MAX_ATTEMPTS || '5', 10);

/**
 * Generate a cryptographically secure OTP code
 */
function generateOtpCode() {
  const code = crypto.randomInt(100000, 999999).toString();
  return code;
}

/**
 * Create and store an OTP for the given identifier (email or phone)
 * @param {string} identifier - Email or phone number
 * @param {string} purpose - 'signup' | 'login' | 'password_reset' | 'phone_verify'
 * @returns {Promise<{code: string, expiresIn: number}>}
 */
async function createOtp(identifier, purpose = 'signup') {
  const key = `otp:${purpose}:${identifier}`;
  const attemptsKey = `otp_attempts:${purpose}:${identifier}`;

  // Check if there's an existing unexpired OTP (prevent spam)
  const existingTtl = await redis.ttl(key);
  if (existingTtl > (OTP_TTL_SECONDS - 60)) {
    throw new Error('Please wait before requesting a new OTP');
  }

  const code = generateOtpCode();

  // Store OTP with TTL
  await redis.setex(key, OTP_TTL_SECONDS, code);

  // Reset attempt counter
  await redis.setex(attemptsKey, OTP_TTL_SECONDS, '0');

  return { code, expiresIn: OTP_TTL_SECONDS };
}

/**
 * Verify an OTP code
 * @param {string} identifier - Email or phone number
 * @param {string} code - OTP code to verify
 * @param {string} purpose - 'signup' | 'login' | 'password_reset' | 'phone_verify'
 * @returns {Promise<{valid: boolean, message: string}>}
 */
async function verifyOtp(identifier, code, purpose = 'signup') {
  const key = `otp:${purpose}:${identifier}`;
  const attemptsKey = `otp_attempts:${purpose}:${identifier}`;

  // Check attempts
  const attempts = parseInt(await redis.get(attemptsKey) || '0', 10);
  if (attempts >= MAX_ATTEMPTS) {
    await redis.del(key);
    await redis.del(attemptsKey);
    throw new Error('Too many verification attempts. Please request a new OTP.');
  }

  // Get stored OTP
  const storedCode = await redis.get(key);

  if (!storedCode) {
    return { valid: false, message: 'OTP has expired or does not exist' };
  }

  // Increment attempts
  await redis.incr(attemptsKey);

  if (storedCode !== code) {
    return { valid: false, message: `Invalid OTP. ${MAX_ATTEMPTS - attempts - 1} attempts remaining.` };
  }

  // Valid — delete the OTP (single use)
  await redis.del(key);
  await redis.del(attemptsKey);

  return { valid: true, message: 'OTP verified successfully' };
}

module.exports = { generateOtpCode, createOtp, verifyOtp };
