import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, location, created_at AS createdAt";

export async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_COLUMNS}, password_hash AS passwordHash FROM users WHERE email = ?`,
    [email],
  );
  return rows[0] ?? null;
}

export async function findUserById(id) {
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ?`,
    [id],
  );
  return rows[0] ?? null;
}

export async function createUser({ name, email, passwordHash }) {
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash],
  );
  return findUserById(result.insertId);
}

export async function updateUser(id, { name, location }) {
  await pool.execute("UPDATE users SET name = ?, location = ? WHERE id = ?", [
    name,
    location,
    id,
  ]);
  return findUserById(id);
}

// Strips the password hash before a user object is sent to the client
export function toPublicUser(user) {
  if (!user) return null;
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
}
