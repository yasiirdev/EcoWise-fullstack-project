// Creates the database (if missing) and applies schema.sql, then seed.sql.
// Usage: pnpm db:init
import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";
import config from "../config/config.js";

const { database, ...connectionOptions } = config.db;

async function init() {
  const connection = await mysql.createConnection({
    ...connectionOptions,
    multipleStatements: true,
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
    await connection.query(`USE \`${database}\``);

    for (const file of ["schema.sql", "seed.sql"]) {
      const sql = await readFile(new URL(`./${file}`, import.meta.url), "utf8");
      await connection.query(sql);
    }

    console.log(`Database "${database}" is ready.`);
  } finally {
    await connection.end();
  }
}

init().catch((error) => {
  console.error("Database initialisation failed:", error.message);
  process.exit(1);
});
