const express = require("express");
const {
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
} = require("../controllers/bookingController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("customer", "admin"), createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.get("/:id", protect, getBookingById);
router.put("/:id/status", protect, authorizeRoles("provider", "admin"), updateBookingStatus);

module.exports = router;
