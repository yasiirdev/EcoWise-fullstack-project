import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { getTipsForUser } from "../Models/tipModel.js";

const tips = express.Router();

// GET /api/tips  -> 3 tips personalised from the user's scans, rotating weekly
tips.get("/api/tips", requireAuth, async (req, res, next) => {
  try {
    res.json({ tips: await getTipsForUser(req.userId) });
  } catch (error) {
    next(error);
  }
});

export default tips;
