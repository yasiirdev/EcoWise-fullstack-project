// MySQL connection pool shared by all models
import mysql from "mysql2/promise";
import config from "./config.js";

const pool = mysql.createPool({
  ...config.db,
  waitForConnections: true,
  connectionLimit: 10,
  // Return DATETIME columns as JS Date objects in UTC
  timezone: "Z",
  // Return DECIMAL columns (e.g. carbon_kg, SUM/AVG results) as numbers, not strings
  decimalNumbers: true,
});

// "2026-12-17 08:17:57" in UTC, the format MySQL DATETIME columns expect
export function toSqlDateTime(date) {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

export async function checkDatabaseConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
  } finally {
    connection.release();
  }
}

export default pool;
