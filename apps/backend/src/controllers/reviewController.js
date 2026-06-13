const { db } = require("../config/db");

async function createReview(req, res) {
  try {
    const requesterId = req.user.user_id;
    const { booking_id, rating, comment, status } = req.body;
    const allowedReviewStatuses = ["published", "pending", "rejected"];
    const reviewStatus = allowedReviewStatuses.includes(status) ? status : "published";
    const ratingValue = Number(rating);

    if (!booking_id || !ratingValue) {
      return res.status(400).json({
        success: false,
        message: "Booking and rating are required.",
      });
    }

    if (!Number.isInteger(ratingValue) || ratingValue < 1 || ratingValue > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be a whole number between 1 and 5.",
      });
    }

    const [bookings] = await db.query(
      `
      SELECT booking_id, customer_id, provider_id, status, payment_status
      FROM bookings
      WHERE booking_id = ?
      `,
      [booking_id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    const booking = bookings[0];
    if (booking.customer_id !== requesterId && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You can review only your own booking.",
      });
    }

    if (booking.status !== "completed" && booking.payment_status !== "paid") {
      return res.status(400).json({
        success: false,
        message: "Review allowed only after payment or completed booking.",
      });
    }

    await db.query(
      `
      INSERT INTO reviews (booking_id, customer_id, provider_id, rating, comment, status)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [booking_id, booking.customer_id, booking.provider_id, ratingValue, comment || null, reviewStatus]
    );

    if (booking.provider_id) {
      await db.query(
        `
        UPDATE providers p
        SET
          average_rating = (
            SELECT AVG(rating) FROM reviews WHERE provider_id = ?
          ),
          total_reviews = (
            SELECT COUNT(*) FROM reviews WHERE provider_id = ?
          )
        WHERE p.provider_id = ?
        `,
        [booking.provider_id, booking.provider_id, booking.provider_id]
      );
    }

    res.status(201).json({
      success: true,
      message: "Review submitted successfully.",
    });
  } catch (error) {
    console.error("Create review error:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Review already submitted for this booking.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to submit review.",
    });
  }
}

module.exports = {
  createReview,
};
