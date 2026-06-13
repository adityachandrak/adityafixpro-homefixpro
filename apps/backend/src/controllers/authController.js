const bcrypt = require("bcryptjs");
const http = require("http");
const { validationResult } = require("express-validator");
const { db } = require("../config/db");
const generateToken = require("../utils/generateToken");

const OTP_SERVICE_URL = process.env.OTP_SERVICE_URL || "http://localhost:4001";

const defaultServiceConfig = {
  "AC Repair": {
    title: "AC Repair & Maintenance",
    price: 1250,
    duration: 90,
  },
  Cleaning: {
    title: "Home Cleaning",
    price: 1000,
    duration: 120,
  },
  Electrician: {
    title: "Electrical Wiring",
    price: 1500,
    duration: 90,
  },
  Plumbing: {
    title: "Plumbing Service",
    price: 900,
    duration: 60,
  },
  Painting: {
    title: "Painting Service",
    price: 2100,
    duration: 240,
  },
};

function parseSkillCategories(skillCategory) {
  return String(skillCategory || "")
    .split(",")
    .map((category) => category.trim())
    .filter(Boolean);
}

async function createProviderServices(providerId, providerName, companyName, skillCategory) {
  const categories = parseSkillCategories(skillCategory);

  for (const category of categories) {
    const defaults = defaultServiceConfig[category] || {
      title: category,
      price: 1000,
      duration: 60,
    };
    const [existingServices] = await db.query(
      "SELECT service_id FROM services WHERE provider_id = ? AND category = ? LIMIT 1",
      [providerId, category]
    );

    if (existingServices.length > 0) {
      continue;
    }

    const [categoryRows] = await db.query(
      "SELECT category_id FROM categories WHERE name = ? LIMIT 1",
      [category]
    );
    const categoryId = categoryRows[0]?.category_id || null;

    await db.query(
      `
      INSERT INTO services
      (title, category_id, category, description, price, duration_minutes, provider_id, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        defaults.title,
        categoryId,
        category,
        `${companyName || providerName} offers ${category} services.`,
        defaults.price,
        defaults.duration,
        providerId,
        "",
      ]
    );
  }
}

async function signup(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array()[0];
      return res.status(400).json({
        success: false,
        message: firstError?.msg || "Validation failed.",
        errors: errors.array(),
      });
    }

    const {
      name,
      email,
      phone,
      password,
      role,
      company_name,
      skill_category,
      experience_years,
      service_area,
    } = req.body;

    const allowedRoles = ["customer", "provider"];
    const userRole = allowedRoles.includes(role) ? role : "customer";
    const otpStatus = await getOtpStatus(email);

    if (!otpStatus.verified) {
      return res.status(400).json({
        success: false,
        message: "Please verify OTP before signup.",
      });
    }

    const [existingUsers] = await db.query(
      "SELECT user_id FROM users WHERE email = ?",
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("Attempting INSERT into users table:", { name, email, role: userRole, status: "active" });

    const [result] = await db.query(
      `INSERT INTO users (name, email, phone, password, role, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, phone || null, hashedPassword, userRole, "active"]
    );

    console.log("INSERT result:", { affectedRows: result.affectedRows, insertId: result.insertId });

    const userId = result.insertId;

    if (userRole === "provider") {
      const [providerResult] = await db.query(
        `INSERT INTO providers
        (user_id, company_name, skill_category, experience_years, service_area)
        VALUES (?, ?, ?, ?, ?)`,
        [
          userId,
          company_name || null,
          skill_category || null,
          Number(experience_years) || 0,
          service_area || null,
        ]
      );

      await createProviderServices(
        providerResult.insertId,
        name,
        company_name,
        skill_category
      );
    }

    const user = {
      user_id: userId,
      name,
      email,
      phone: phone || null,
      role: userRole,
    };
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "Signup completed successfully.",
      token,
      user,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({
      success: false,
      message: "Signup failed.",
    });
  }
}

async function login(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array()[0];
      return res.status(400).json({
        success: false,
        message: firstError?.msg || "Validation failed.",
        errors: errors.array(),
      });
    }

    const { email, password } = req.body;
    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Account is not active.",
      });
    }

    const safeUser = {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };
    const token = generateToken(safeUser);

    res.json({
      success: true,
      message: "Login successful.",
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Login failed.",
    });
  }
}

async function profile(req, res) {
  res.json({
    success: true,
    user: req.user,
  });
}

function callOtpService(path, body) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, OTP_SERVICE_URL);
    const request = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          try {
            const jsonData = JSON.parse(data || "{}");
            if (res.statusCode >= 200 && res.statusCode < 300) {
              resolve(jsonData);
            } else {
              reject({ statusCode: res.statusCode, data: jsonData });
            }
          } catch (err) {
            reject({ statusCode: res.statusCode, error: err.message, data: data });
          }
        });
      }
    );

    request.on("error", (error) => {
      reject({ statusCode: 503, error: error.message });
    });

    request.write(JSON.stringify(body || {}));
    request.end();
  });
}

function getOtpStatus(email) {
  return new Promise((resolve, reject) => {
    const url = new URL("/api/otp/status", OTP_SERVICE_URL);
    url.searchParams.set("email", email);

    const request = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: `${url.pathname}${url.search}`,
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          try {
            const jsonData = JSON.parse(data || "{}");
            if (res.statusCode >= 200 && res.statusCode < 300) {
              resolve(jsonData);
            } else {
              reject({ statusCode: res.statusCode, data: jsonData });
            }
          } catch (err) {
            reject({ statusCode: res.statusCode, error: err.message, data });
          }
        });
      }
    );

    request.on("error", (error) => {
      reject({ statusCode: 503, error: error.message });
    });

    request.end();
  });
}

async function verifyEmail(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array()[0];
      return res.status(400).json({
        success: false,
        message: firstError?.msg || "Validation failed.",
        errors: errors.array(),
      });
    }

    const { email, code, purpose = "signup" } = req.body;

    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const user = users[0];
    if (user.status === "active") {
      return res.status(400).json({
        success: false,
        message: "Account is already active.",
      });
    }

    await callOtpService(`/api/otp/verify`, { email, otp: code, purpose });

    await db.query("UPDATE users SET status = ? WHERE user_id = ?", ["active", user.user_id]);

    const safeUser = {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };
    const token = generateToken(safeUser);

    res.json({
      success: true,
      message: "Email verified and account activated.",
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error("Verify email error:", error);
    if (error?.statusCode) {
      return res.status(error.statusCode || 400).json({
        success: false,
        message: error.data?.message || error.error || "OTP verification failed.",
      });
    }
    res.status(500).json({
      success: false,
      message: "OTP verification failed.",
    });
  }
}

module.exports = {
  signup,
  login,
  profile,
  verifyEmail,
};
