const otpStore = new Map();

function getExpiryMs() {
  const minutes = Number(process.env.OTP_EXPIRY_MINUTES || 5);
  return minutes * 60 * 1000;
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function saveOtp(email, otp, role) {
  otpStore.set(normalizeEmail(email), {
    otp,
    role,
    expiresAt: Date.now() + getExpiryMs(),
    verified: false,
  });
}

function verifyOtp(email, otp) {
  const key = normalizeEmail(email);
  const record = otpStore.get(key);

  if (!record) {
    return {
      success: false,
      message: "OTP not found. Please request a new OTP.",
    };
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(key);
    return {
      success: false,
      message: "OTP expired. Please request a new OTP.",
    };
  }

  if (record.otp !== String(otp)) {
    return {
      success: false,
      message: "Invalid OTP.",
    };
  }

  record.verified = true;
  otpStore.set(key, record);

  return {
    success: true,
    message: "OTP verified successfully.",
    role: record.role,
  };
}

function isEmailVerified(email) {
  const record = otpStore.get(normalizeEmail(email));
  return Boolean(record && record.verified === true);
}

function getDevOtp(email) {
  const record = otpStore.get(normalizeEmail(email));
  if (!record || Date.now() > record.expiresAt) {
    return null;
  }

  return record.otp;
}

module.exports = {
  saveOtp,
  verifyOtp,
  isEmailVerified,
  getDevOtp,
};
