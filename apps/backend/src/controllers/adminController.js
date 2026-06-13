const { db } = require("../config/db");

async function getDashboard(req, res) {
  try {
    const [[usersCount]] = await db.query("SELECT COUNT(*) AS total_users FROM users");
    const [[customersCount]] = await db.query("SELECT COUNT(*) AS total_customers FROM users WHERE role = 'customer'");
    const [[providersCount]] = await db.query("SELECT COUNT(*) AS total_providers FROM providers");
    const [[servicesCount]] = await db.query("SELECT COUNT(*) AS total_services FROM services WHERE is_active = TRUE");
    const [[bookingsCount]] = await db.query("SELECT COUNT(*) AS total_bookings FROM bookings");
    const [[revenue]] = await db.query("SELECT COALESCE(SUM(amount), 0) AS total_revenue FROM payments WHERE payment_status = 'paid'");

    res.json({
      success: true,
      dashboard: {
        total_users: usersCount.total_users,
        total_customers: customersCount.total_customers,
        total_providers: providersCount.total_providers,
        total_services: servicesCount.total_services,
        total_bookings: bookingsCount.total_bookings,
        total_revenue: revenue.total_revenue,
      },
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard.",
    });
  }
}

async function getTableSummary(req, res) {
  try {
    const tableQueries = [
      ["users", "SELECT COUNT(*) AS total FROM users"],
      ["providers", "SELECT COUNT(*) AS total FROM providers"],
      ["categories", "SELECT COUNT(*) AS total FROM categories"],
      ["services", "SELECT COUNT(*) AS total FROM services"],
      ["bookings", "SELECT COUNT(*) AS total FROM bookings"],
      ["payments", "SELECT COUNT(*) AS total FROM payments"],
      ["reviews", "SELECT COUNT(*) AS total FROM reviews"],
    ];

    const summaries = await Promise.all(
      tableQueries.map(async ([tableName, query]) => {
        const [[row]] = await db.query(query);
        return {
          table_name: tableName,
          total: Number(row.total || 0),
        };
      })
    );

    res.json({
      success: true,
      summaries,
    });
  } catch (error) {
    console.error("Admin table summary error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch table summary.",
    });
  }
}

async function getProviders(req, res) {
  try {
    const [providers] = await db.query(
      `
      SELECT
        p.*,
        u.name,
        u.email,
        u.phone
      FROM providers p
      JOIN users u ON p.user_id = u.user_id
      ORDER BY p.created_at DESC
      `
    );

    res.json({
      success: true,
      count: providers.length,
      providers,
    });
  } catch (error) {
    console.error("Admin providers error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch providers.",
    });
  }
}

module.exports = {
  getDashboard,
  getTableSummary,
  getProviders,
};
