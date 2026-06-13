const { db } = require("../config/db");

async function getProviderForUser(userId) {
  const [providers] = await db.query(
    "SELECT provider_id FROM providers WHERE user_id = ?",
    [userId]
  );
  return providers[0] || null;
}

async function getProviderJobs(req, res) {
  try {
    const provider = await getProviderForUser(req.user.user_id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found.",
      });
    }

    const [jobs] = await db.query(
      `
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
      `,
      [provider.provider_id]
    );

    res.json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Provider jobs error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch provider jobs.",
    });
  }
}

async function acceptJob(req, res) {
  try {
    const { id } = req.params;
    const provider = await getProviderForUser(req.user.user_id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found.",
      });
    }

    const [result] = await db.query(
      "UPDATE bookings SET status = 'accepted' WHERE booking_id = ? AND provider_id = ?",
      [id, provider.provider_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found for this provider.",
      });
    }

    res.json({
      success: true,
      message: "Job accepted successfully.",
    });
  } catch (error) {
    console.error("Accept job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to accept job.",
    });
  }
}

async function updateJobStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowedStatuses = [
      "accepted",
      "on_the_way",
      "in_progress",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid provider job status.",
      });
    }

    const provider = await getProviderForUser(req.user.user_id);
    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found.",
      });
    }

    const [result] = await db.query(
      "UPDATE bookings SET status = ? WHERE booking_id = ? AND provider_id = ?",
      [status, id, provider.provider_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Job not found for this provider.",
      });
    }

    res.json({
      success: true,
      message: "Job status updated successfully.",
    });
  } catch (error) {
    console.error("Update provider job error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update job status.",
    });
  }
}

module.exports = {
  getProviderJobs,
  acceptJob,
  updateJobStatus,
};
