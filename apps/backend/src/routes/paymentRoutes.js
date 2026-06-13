const express = require("express");
const { createOrder, verifyPayment } = require("../controllers/paymentController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/create-order", protect, authorizeRoles("customer", "admin"), createOrder);
router.post("/verify", protect, authorizeRoles("customer", "admin"), verifyPayment);

module.exports = router;
