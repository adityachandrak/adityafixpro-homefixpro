const nodemailer = require("nodemailer");
const { saveOtp, verifyOtp } = require("../services/otp.store");

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function getRequestEmail(body) {
  return body.email || body.identifier;
}

function getRequestOtp(body) {
  return body.otp || body.code;
}

async function sendOtp(req, res) {
  try {
    const email = getRequestEmail(req.body);
    const role = req.body.role || "customer";

    if (!email || !role) {
      return res.status(400).json({
        success: false,
        message: "Email and role are required.",
      });
    }

    const otp = generateOtp();
    saveOtp(email, otp, role);

    console.log("====================================");
    console.log("DEV OTP");
    console.log("Email:", email);
    console.log("Role:", role);
    console.log("OTP:", otp);
    console.log("====================================");

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.FROM_EMAIL || process.env.SMTP_FROM || process.env.SMTP_USER,
        to: email,
        subject: "Your AdityaFixPro OTP Verification Code",
        html: `
          <h2>AdityaFixPro OTP Verification</h2>
          <p>Your OTP is:</p>
          <h1>${otp}</h1>
          <p>This OTP is valid for ${process.env.OTP_EXPIRY_MINUTES || 5} minutes.</p>
        `,
      });
    }

    return res.status(200).json({
      success: true,
      status: "success",
      message: "OTP sent successfully.",
      data: process.env.NODE_ENV === "production" ? undefined : { devCode: otp },
    });
  } catch (error) {
    console.error("Send OTP error:", error);
    return res.status(500).json({
      success: false,
      status: "error",
      message: "Failed to send OTP.",
    });
  }
}

function verifyOtpController(req, res) {
  try {
    const email = getRequestEmail(req.body);
    const otp = getRequestOtp(req.body);

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required.",
      });
    }

    const result = verifyOtp(email, otp);

    if (!result.success) {
      return res.status(400).json({
        ...result,
        status: "error",
      });
    }

    return res.status(200).json({
      ...result,
      status: "success",
      data: { verified: true, role: result.role },
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    return res.status(500).json({
      success: false,
      status: "error",
      message: "Failed to verify OTP.",
    });
  }
}

module.exports = {
  sendOtp,
  verifyOtpController,
};
