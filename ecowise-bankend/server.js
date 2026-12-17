import express from "express";
import cors from "cors";
import config from "./src/config/config.js";
import { checkDatabaseConnection } from "./src/config/db.js";
import demoRouter from "./src/routes/substain.js";
import authRouter from "./src/routes/auth.js";
import scansRouter from "./src/routes/scans.js";
import tipsRouter from "./src/routes/tips.js";
const app = express();
const PORT = config.port;

app.use(cors({ origin: config.clientUrl }));
app.use(express.json());
//app.use(express.urlencoded);

app.use(demoRouter);
app.use(authRouter);
app.use(scansRouter);
app.use(tipsRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "this endpoint is not available",
  });
});

// Return JSON (not Express's default HTML page) for errors such as malformed JSON bodies
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  console.error(err);

  // Database is down or misconfigured
  if (
    err.code === "ECONNREFUSED" ||
    err.code === "ER_ACCESS_DENIED_ERROR" ||
    err.code === "ER_BAD_DB_ERROR"
  ) {
    return res
      .status(503)
      .json({ error: "Database is unavailable, please try again later" });
  }

  res.status(err.status || 500).json({ error: "Internal server error" });
});

app.listen(PORT, async () => {
  console.log(`server is running on http://localhost:${PORT}`);

  try {
    await checkDatabaseConnection();
    console.log(`connected to MySQL database "${config.db.database}"`);
  } catch (error) {
    console.error(
      `could not connect to MySQL (${error.code || error.message}). ` +
        "Check that MySQL is running, your .env values are correct, and you ran `pnpm db:init`.",
    );
  }
});
