import express from "express";
import bcrypt from "bcryptjs";
import {
  createUser,
  findUserByEmail,
  findUserById,
  toPublicUser,
  updateUser,
} from "../Models/userModel.js";
import { requireAuth, signToken } from "../middleware/auth.js";

const auth = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_LOCATION_LENGTH = 120;

function normaliseEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

// POST /api/auth/register  { name, email, password }
auth.post("/api/auth/register", async (req, res, next) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email = normaliseEmail(req.body.email);
    const { password } = req.body;

    if (name.length < 2 || name.length > 100) {
      return res
        .status(400)
        .json({ error: "Name must be between 2 and 100 characters" });
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 255) {
      return res
        .status(400)
        .json({ error: "Please enter a valid email address" });
    }
    if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
      return res
        .status(400)
        .json({
          error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
        });
    }

    if (await findUserByEmail(email)) {
      return res
        .status(409)
        .json({ error: "An account with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await createUser({ name, email, passwordHash });

    res.status(201).json({ token: signToken(user.id), user });
  } catch (error) {
    // Two simultaneous sign-ups with the same email
    if (error.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ error: "An account with this email already exists" });
    }
    next(error);
  }
});

// POST /api/auth/login  { email, password }
auth.post("/api/auth/login", async (req, res, next) => {
  try {
    const email = normaliseEmail(req.body.email);
    const { password } = req.body;

    if (!email || typeof password !== "string" || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await findUserByEmail(email);
    const passwordMatches =
      user && (await bcrypt.compare(password, user.passwordHash));

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    res.json({ token: signToken(user.id), user: toPublicUser(user) });
  } catch (error) {
    next(error);
  }
});

// GET /api/auth/me  (Authorization: Bearer <token>)
auth.get("/api/auth/me", requireAuth, async (req, res, next) => {
  try {
    const user = await findUserById(req.userId);
    if (!user) {
      return res.status(401).json({ error: "Account no longer exists" });
    }
    res.json({ user });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/auth/me  { name, location }  (location may be empty to clear it)
auth.patch("/api/auth/me", requireAuth, async (req, res, next) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const rawLocation = req.body.location ?? "";

    if (name.length < 2 || name.length > 100) {
      return res
        .status(400)
        .json({ error: "Name must be between 2 and 100 characters" });
    }
    if (
      typeof rawLocation !== "string" ||
      rawLocation.trim().length > MAX_LOCATION_LENGTH
    ) {
      return res
        .status(400)
        .json({
          error: `Location must be at most ${MAX_LOCATION_LENGTH} characters`,
        });
    }

    const user = await updateUser(req.userId, {
      name,
      location: rawLocation.trim() || null,
    });
    if (!user) {
      return res.status(401).json({ error: "Account no longer exists" });
    }
    res.json({ user });
  } catch (error) {
    next(error);
  }
});

export default auth;
