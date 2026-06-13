require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const otpRoutes = require("./routes/otp.routes");

const app = express();
const PORT = process.env.OTP_PORT || process.env.OTP_SERVICE_PORT || 4001;
const allowedOrigins = [
  process.env.CORS_ORIGIN,
  "http://localhost:5176",
  "http://localhost:5173",
].filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "otp-service",
    message: "OTP service is running",
  });
});

app.use("/api/otp", otpRoutes);
app.use("/otp", otpRoutes);

app.use((err, req, res, next) => {
  console.error("OTP Service Error:", err);
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

app.listen(PORT, () => {
  console.log(`OTP service running on http://localhost:${PORT}`);
});
