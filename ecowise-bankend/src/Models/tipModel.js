import pool from "../config/db.js";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function reasonFor(category) {
  if (category === "General") return "Weekly carbon tip";
  if (category === "Other") return "Based on your recent purchases";
  return `Based on your ${category.toLowerCase()} scans`;
}

// Picks `count` tips for a user:
// 1. one tip for each category the user scanned, highest total carbon first
// 2. General tips to fill the remaining slots
// The choice inside each category changes once a week, so tips stay the same all week.
export async function getTipsForUser(userId, count = 3) {
  const [categoryRows] = await pool.execute(
    `SELECT category FROM scans WHERE user_id = ?
     GROUP BY category ORDER BY SUM(carbon_kg) DESC`,
    [userId],
  );
  const [tipRows] = await pool.query("SELECT id, category, title, body FROM tips ORDER BY id");

  const tipsByCategory = new Map();
  for (const tip of tipRows) {
    if (!tipsByCategory.has(tip.category)) tipsByCategory.set(tip.category, []);
    tipsByCategory.get(tip.category).push(tip);
  }

  const week = Math.floor(Date.now() / WEEK_MS);
  const picked = [];
  const addTip = (tip) => picked.push({ ...tip, reason: reasonFor(tip.category) });

  for (const { category } of categoryRows) {
    if (picked.length >= count) break;
    const tips = tipsByCategory.get(category);
    if (tips) addTip(tips[week % tips.length]);
  }

  const general = tipsByCategory.get("General") ?? [];
  for (let i = 0; picked.length < count && i < general.length; i++) {
    addTip(general[(week + i) % general.length]);
  }

  return picked;
}
