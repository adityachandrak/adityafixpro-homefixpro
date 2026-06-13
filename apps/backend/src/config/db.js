const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "homefixpro",
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  multipleStatements: false,
});

async function testDbConnection() {
  const connection = await db.getConnection();
  try {
    const [rows] = await connection.query("SELECT 1 + 1 AS result");
    console.log("✅ MySQL connected successfully:", rows[0].result);
  } catch (error) {
    console.error("❌ MySQL connection failed:", error.message);
    process.exit(1);
  } finally {
    connection.release();
  }
}

module.exports = {
  db,
  testDbConnection,
};
