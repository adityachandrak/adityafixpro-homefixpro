const { db } = require("../config/db");

async function createBooking(req, res) {
  try {
    const customerId = req.user.user_id;
    const { service_id, booking_date, booking_time, address, notes } = req.body;

    if (!service_id || !booking_date || !booking_time || !address) {
      return res.status(400).json({
        success: false,
        message: "Service, date, time and address are required.",
      });
    }

    const [services] = await db.query(
      "SELECT service_id, price, provider_id FROM services WHERE service_id = ? AND is_active = TRUE",
      [service_id]
    );

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    const service = services[0];
    const [overlap] = await db.query(
      `
      SELECT booking_id FROM bookings
      WHERE service_id = ?
      AND booking_date = ?
      AND booking_time = ?
      AND status NOT IN ('cancelled', 'completed')
      `,
      [service_id, booking_date, booking_time]
    );

    if (overlap.length > 0) {
      return res.status(409).json({
        success: false,
        message: "This slot is already booked. Choose another slot.",
      });
    }

    const [result] = await db.query(
      `
      INSERT INTO bookings
      (customer_id, service_id, provider_id, booking_date, booking_time, address, total_amount, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        customerId,
        service_id,
        service.provider_id,
        booking_date,
        booking_time,
        address,
        service.price,
        notes || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking_id: result.insertId,
      status: "pending",
      payment_status: "pending",
      total_amount: service.price,
    });
  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create booking.",
    });
  }
}

async function getMyBookings(req, res) {
  try {
    const user = req.user;
    let sql = "";
    let params = [];

    if (user.role === "customer") {
      sql = `
        SELECT
          b.*,
          s.title AS service_title,
          s.category,
          p.company_name AS provider_name,
          r.review_id
        FROM bookings b
        JOIN services s ON b.service_id = s.service_id
        LEFT JOIN providers p ON b.provider_id = p.provider_id
        LEFT JOIN reviews r ON b.booking_id = r.booking_id
        WHERE b.customer_id = ?
        ORDER BY b.created_at DESC
      `;
      params = [user.user_id];
    } else if (user.role === "provider") {
      const [providers] = await db.query(
        "SELECT provider_id FROM providers WHERE user_id = ?",
        [user.user_id]
      );

      if (providers.length === 0) {
        return res.json({
          success: true,
          bookings: [],
        });
      }

      sql = `
        SELECT
          b.*,
          s.title AS service_title,
          u.name AS customer_name,
          u.phone AS customer_phone
        FROM bookings b
        JOIN services s ON b.service_id = s.service_id
        JOIN users u ON b.customer_id = u.user_id
        WHERE b.provider_id = ?
        ORDER BY b.created_at DESC
      `;
      params = [providers[0].provider_id];
    } else {
      sql = `
        SELECT
          b.*,
          s.title AS service_title,
          u.name AS customer_name,
          p.company_name AS provider_name
        FROM bookings b
        JOIN services s ON b.service_id = s.service_id
        JOIN users u ON b.customer_id = u.user_id
        LEFT JOIN providers p ON b.provider_id = p.provider_id
        ORDER BY b.created_at DESC
      `;
    }

    const [bookings] = await db.query(sql, params);
    res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get my bookings error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings.",
    });
  }
}

async function getBookingById(req, res) {
  try {
    const { id } = req.params;
    const [bookings] = await db.query(
      `
      SELECT
        b.*,
        s.title AS service_title,
        s.description AS service_description,
        u.name AS customer_name,
        u.phone AS customer_phone,
        p.company_name AS provider_name
      FROM bookings b
      JOIN services s ON b.service_id = s.service_id
      JOIN users u ON b.customer_id = u.user_id
      LEFT JOIN providers p ON b.provider_id = p.provider_id
      WHERE b.booking_id = ?
      `,
      [id]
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
        message: "Access denied.",
      });
    }

    if (req.user.role === "provider") {
      const [providers] = await db.query(
        "SELECT provider_id FROM providers WHERE user_id = ?",
        [req.user.user_id]
      );
      if (providers.length === 0 || booking.provider_id !== providers[0].provider_id) {
        return res.status(403).json({
          success: false,
          message: "Access denied.",
        });
      }
    }

    res.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Get booking error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch booking.",
    });
  }
}

async function updateBookingStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowedStatuses = [
      "pending",
      "confirmed",
      "assigned",
      "accepted",
      "on_the_way",
      "in_progress",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    const [result] = await db.query(
      "UPDATE bookings SET status = ? WHERE booking_id = ?",
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    res.json({
      success: true,
      message: "Booking status updated successfully.",
    });
  } catch (error) {
    console.error("Update booking status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update booking status.",
    });
  }
}

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
};
