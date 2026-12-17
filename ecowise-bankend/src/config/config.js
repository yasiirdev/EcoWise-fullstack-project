// Environment setup: loads .env once and exposes typed settings to the rest of the app
import "dotenv/config";

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name} (see .env.example)`,
    );
  }
  return value;
}

const dbHost = process.env.DB_HOST || "127.0.0.1";
const isLocalDb = ["127.0.0.1", "localhost", "::1"].includes(dbHost);

const config = {
  port: Number(process.env.PORT) || 8080,
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  db: {
    host: dbHost,
    port: Number(process.env.DB_PORT) || 3306,
    user: required("DB_USER"),
    password: process.env.DB_PASSWORD || "",
    database: required("DB_NAME"),
    // MySQL 8.4 logins need the server's RSA key. Fetching it without TLS is only
    // risky across a network, so allow it just for a database on this computer.
    allowPublicKeyRetrieval: isLocalDb,
  },
  jwt: {
    secret: required("JWT_SECRET"),
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
};

export default config;
