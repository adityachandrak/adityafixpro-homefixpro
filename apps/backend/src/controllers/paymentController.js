const { db } = require("../config/db");

async function createOrder(req, res) {
  try {
    const { booking_id, payment_method } = req.body;
    const [bookings] = await db.query(
      "SELECT booking_id, customer_id, total_amount FROM bookings WHERE booking_id = ?",
      [booking_id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    const booking = bookings[0];
    if (req.user.role === "customer" && booking.customer_id !== req.user.user_id) {
      return res.status(403).json({
        success: false,
        message: "You can pay only for your own booking.",
      });
    }

    const transactionId = "MOCK_TXN_" + Date.now();
    await db.query(
      `
      INSERT INTO payments
      (booking_id, amount, payment_status, payment_method, transaction_id, payment_provider)
      VALUES (?, ?, 'pending', ?, ?, 'mock')
      ON DUPLICATE KEY UPDATE
      amount = VALUES(amount),
      payment_method = VALUES(payment_method),
      transaction_id = VALUES(transaction_id),
      payment_status = 'pending'
      `,
      [
        booking.booking_id,
        booking.total_amount,
        payment_method || "mock_card",
        transactionId,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Mock payment order created.",
      order: {
        booking_id,
        amount: booking.total_amount,
        currency: "INR",
        transaction_id: transactionId,
        status: "pending",
      },
    });
  } catch (error) {
    console.error("Create payment order error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create payment order.",
    });
  }
}

async function verifyPayment(req, res) {
  try {
    const { booking_id, transaction_id } = req.body;
    const [paymentResult] = await db.query(
      "UPDATE payments SET payment_status = 'paid' WHERE booking_id = ? AND transaction_id = ?",
      [booking_id, transaction_id]
    );

    if (paymentResult.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found.",
      });
    }

    await db.query(
      "UPDATE bookings SET payment_status = 'paid', status = 'confirmed' WHERE booking_id = ?",
      [booking_id]
    );

    res.json({
      success: true,
      message: "Payment verified successfully.",
    });
  } catch (error) {
    console.error("Verify payment error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to verify payment.",
    });
  }
}

module.exports = {
  createOrder,
  verifyPayment,
};
