import pool, { toSqlDateTime } from "../config/db.js";

const PUBLIC_COLUMNS = `id, item_name AS itemName, category, quantity,
  carbon_kg AS carbonKg, eco_score AS ecoScore, created_at AS createdAt`;

export async function createScan({
  userId,
  itemName,
  category,
  quantity,
  carbonKg,
  ecoScore,
}) {
  const [result] = await pool.execute(
    `INSERT INTO scans (user_id, item_name, category, quantity, carbon_kg, eco_score, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      userId,
      itemName,
      category,
      quantity,
      carbonKg,
      ecoScore,
      toSqlDateTime(new Date()),
    ],
  );
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_COLUMNS} FROM scans WHERE id = ?`,
    [result.insertId],
  );
  return rows[0];
}

export async function findScansByUser(userId, limit) {
  // pool.query (not execute) because prepared statements reject a numeric LIMIT placeholder
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM scans WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT ?`,
    [userId, limit],
  );
  return rows;
}

export async function findAllScansByUser(userId) {
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_COLUMNS} FROM scans WHERE user_id = ? ORDER BY created_at DESC, id DESC`,
    [userId],
  );
  return rows;
}

// Returns true if a scan was deleted; user_id check stops users deleting other people's scans
export async function deleteScan(userId, scanId) {
  const [result] = await pool.execute(
    "DELETE FROM scans WHERE id = ? AND user_id = ?",
    [scanId, userId],
  );
  return result.affectedRows > 0;
}

// Totals, the last `months` months (oldest first, empty months as 0) and the 5 latest scans
export async function getScanStats(userId, months = 6) {
  const now = new Date();
  const since = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (months - 1), 1),
  );

  const [[totals]] = await pool.execute(
    `SELECT COUNT(*) AS totalScans,
            COALESCE(SUM(carbon_kg), 0) AS totalCarbonKg,
            AVG(eco_score) AS averageScore
     FROM scans WHERE user_id = ?`,
    [userId],
  );

  const [monthRows] = await pool.execute(
    `SELECT DATE_FORMAT(created_at, '%Y-%m') AS month,
            SUM(carbon_kg) AS carbonKg,
            COUNT(*) AS scans
     FROM scans
     WHERE user_id = ? AND created_at >= ?
     GROUP BY month
     ORDER BY month`,
    [userId, toSqlDateTime(since)],
  );

  const byMonth = new Map(monthRows.map((row) => [row.month, row]));
  const monthly = Array.from({ length: months }, (_, index) => {
    const month = new Date(
      Date.UTC(since.getUTCFullYear(), since.getUTCMonth() + index, 1),
    )
      .toISOString()
      .slice(0, 7);
    const row = byMonth.get(month);
    return {
      month,
      carbonKg: row ? Number(row.carbonKg.toFixed(3)) : 0,
      scans: row ? Number(row.scans) : 0,
    };
  });

  return {
    totalScans: Number(totals.totalScans),
    totalCarbonKg: Number(Number(totals.totalCarbonKg).toFixed(3)),
    averageScore:
      totals.averageScore === null ? null : Math.round(totals.averageScore),
    monthly,
    recentScans: await findScansByUser(userId, 5),
  };
}
