const express = require("express");
const { body } = require("express-validator");
const { signup, login, profile, verifyEmail } = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/signup",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("role")
      .optional()
      .isIn(["customer", "provider"])
      .withMessage("Invalid role"),
  ],
  signup
);

router.post(
  "/login",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login
);

router.post(
  "/verify-email",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),
    body("code")
      .trim()
      .isLength({ min: 6, max: 6 })
      .withMessage("OTP code must be a 6-digit number."),
  ],
  verifyEmail
);

router.get("/profile", protect, profile);

module.exports = router;
