const express = require("express");
const { sendOtp, verifyOtpController } = require("../controllers/otp.controller");
const { getDevOtp, isEmailVerified } = require("../services/otp.store");

const router = express.Router();

router.post("/send", sendOtp);
router.post("/resend", sendOtp);
router.post("/verify", verifyOtpController);

router.get("/dev", (req, res) => {
  if (process.env.NODE_ENV === "production") {
    return res.status(403).json({ success: false, message: "Not allowed." });
  }

  const email = req.query.email || req.query.identifier;
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required." });
  }

  const otp = getDevOtp(email);
  if (!otp) {
    return res.status(404).json({
      success: false,
      message: "OTP not found or expired.",
    });
  }

  return res.json({
    success: true,
    code: otp,
  });
});

router.get("/status", (req, res) => {
  const email = req.query.email || req.query.identifier;
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required." });
  }

  return res.json({
    success: true,
    verified: isEmailVerified(email),
  });
});

module.exports = router;
