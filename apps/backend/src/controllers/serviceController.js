const { db } = require("../config/db");

async function getCategoryId(category) {
  if (!category) {
    return null;
  }

  const [categories] = await db.query(
    "SELECT category_id FROM categories WHERE name = ? LIMIT 1",
    [category]
  );

  return categories[0]?.category_id || null;
}

async function getServices(req, res) {
  try {
    const { search, category } = req.query;
    let sql = `
      SELECT
        s.service_id,
        s.title,
        s.category_id,
        COALESCE(c.name, s.category) AS category,
        c.name AS category_name,
        s.description,
        s.price,
        s.duration_minutes,
        s.image_url,
        s.is_active,
        p.provider_id,
        p.company_name,
        u.name AS provider_user_name,
        p.average_rating,
        p.total_reviews
      FROM services s
      LEFT JOIN categories c ON s.category_id = c.category_id
      LEFT JOIN providers p ON s.provider_id = p.provider_id
      LEFT JOIN users u ON p.user_id = u.user_id
      WHERE s.is_active = TRUE
    `;
    const params = [];

    if (search) {
      sql += " AND (s.title LIKE ? OR s.description LIKE ? OR s.category LIKE ?)";
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (category) {
      sql += " AND s.category = ?";
      params.push(category);
    }

    sql += " ORDER BY s.created_at DESC";
    const [services] = await db.query(sql, params);

    res.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.error("Get services error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch services.",
    });
  }
}

async function getServiceById(req, res) {
  try {
    const { id } = req.params;
    const [services] = await db.query(
      `
      SELECT
        s.*,
        c.name AS category_name,
        p.company_name,
        u.name AS provider_user_name,
        p.description AS provider_description,
        p.service_area,
        p.experience_years,
        p.average_rating,
        p.total_reviews
      FROM services s
      LEFT JOIN categories c ON s.category_id = c.category_id
      LEFT JOIN providers p ON s.provider_id = p.provider_id
      LEFT JOIN users u ON p.user_id = u.user_id
      WHERE s.service_id = ?
      `,
      [id]
    );

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    res.json({
      success: true,
      service: services[0],
    });
  } catch (error) {
    console.error("Get service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch service.",
    });
  }
}

async function createService(req, res) {
  try {
    const {
      title,
      category,
      description,
      price,
      duration_minutes,
      provider_id,
      image_url,
    } = req.body;

    if (!title || !category || !price) {
      return res.status(400).json({
        success: false,
        message: "Title, category and price are required.",
      });
    }

    const categoryId = await getCategoryId(category);
    const [result] = await db.query(
      `
      INSERT INTO services
      (title, category_id, category, description, price, duration_minutes, provider_id, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        title,
        categoryId,
        category,
        description || null,
        price,
        duration_minutes || 60,
        provider_id || null,
        image_url || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Service created successfully.",
      service_id: result.insertId,
    });
  } catch (error) {
    console.error("Create service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create service.",
    });
  }
}

async function updateService(req, res) {
  try {
    const { id } = req.params;
    const {
      title,
      category,
      description,
      price,
      duration_minutes,
      provider_id,
      image_url,
      is_active,
    } = req.body;

    const [existing] = await db.query(
      "SELECT service_id FROM services WHERE service_id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    const categoryId = await getCategoryId(category);
    await db.query(
      `
      UPDATE services
      SET
        title = ?,
        category_id = ?,
        category = ?,
        description = ?,
        price = ?,
        duration_minutes = ?,
        provider_id = ?,
        image_url = ?,
        is_active = ?
      WHERE service_id = ?
      `,
      [
        title,
        categoryId,
        category,
        description || null,
        price,
        duration_minutes || 60,
        provider_id || null,
        image_url || null,
        is_active === false ? false : true,
        id,
      ]
    );

    res.json({
      success: true,
      message: "Service updated successfully.",
    });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update service.",
    });
  }
}

async function deleteService(req, res) {
  try {
    const { id } = req.params;
    const [result] = await db.query(
      "UPDATE services SET is_active = FALSE WHERE service_id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    res.json({
      success: true,
      message: "Service deleted successfully.",
    });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete service.",
    });
  }
}

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
