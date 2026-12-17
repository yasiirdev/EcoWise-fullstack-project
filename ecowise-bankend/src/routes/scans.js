import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { calculateFootprint } from "../Models/hardcoded.js";
import {
  createScan,
  deleteScan,
  findAllScansByUser,
  findScansByUser,
  getScanStats,
} from "../Models/scanModel.js";
import { toCsv } from "../utils/csv.js";

const scans = express.Router();

const MAX_ITEM_NAME_LENGTH = 120;
const MAX_QUANTITY = 10000;

// POST /api/scans  { itemName, quantity }  -> calculates and saves a scan for the logged-in user
scans.post("/api/scans", requireAuth, async (req, res, next) => {
  try {
    const itemName =
      typeof req.body.itemName === "string" ? req.body.itemName.trim() : "";
    const quantity = req.body.quantity ?? 1;

    if (!itemName || itemName.length > MAX_ITEM_NAME_LENGTH) {
      return res
        .status(400)
        .json({
          error: `Item name is required (max ${MAX_ITEM_NAME_LENGTH} characters)`,
        });
    }
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_QUANTITY
    ) {
      return res
        .status(400)
        .json({
          error: `Quantity must be a whole number between 1 and ${MAX_QUANTITY}`,
        });
    }

    const { carbonKg, category, ecoScore, matched } = calculateFootprint(
      itemName,
      quantity,
    );
    const scan = await createScan({
      userId: req.userId,
      itemName,
      category,
      quantity,
      carbonKg,
      ecoScore,
    });

    res.status(201).json({ scan: { ...scan, matched } });
  } catch (error) {
    next(error);
  }
});

// GET /api/scans?limit=50  -> newest first
scans.get("/api/scans", requireAuth, async (req, res, next) => {
  try {
    const requested = Number.parseInt(req.query.limit, 10);
    const limit = Number.isNaN(requested)
      ? 50
      : Math.min(Math.max(requested, 1), 200);
    res.json({ scans: await findScansByUser(req.userId, limit) });
  } catch (error) {
    next(error);
  }
});

// GET /api/scans/stats  -> totals, monthly footprint, recent scans (for Dashboard and Profile)
scans.get("/api/scans/stats", requireAuth, async (req, res, next) => {
  try {
    res.json({ stats: await getScanStats(req.userId) });
  } catch (error) {
    next(error);
  }
});

// GET /api/scans/export  -> all of the user's scans as a CSV download
scans.get("/api/scans/export", requireAuth, async (req, res, next) => {
  try {
    const rows = await findAllScansByUser(req.userId);
    const csv = toCsv(
      [
        "Date (UTC)",
        "Product",
        "Category",
        "Quantity",
        "Carbon (kg CO2e)",
        "Eco-score",
      ],
      rows.map((scan) => [
        scan.createdAt.toISOString().slice(0, 19).replace("T", " "),
        scan.itemName,
        scan.category,
        scan.quantity,
        scan.carbonKg,
        scan.ecoScore,
      ]),
    );
    const today = new Date().toISOString().slice(0, 10);

    res
      .type("text/csv; charset=utf-8")
      .attachment(`ecowise-history-${today}.csv`)
      .send(csv);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/scans/:id  -> 204, or 404 if the scan doesn't exist or isn't yours
scans.delete("/api/scans/:id", requireAuth, async (req, res, next) => {
  try {
    const scanId = Number(req.params.id);
    if (!Number.isInteger(scanId) || scanId < 1) {
      return res.status(400).json({ error: "Invalid scan id" });
    }

    if (!(await deleteScan(req.userId, scanId))) {
      return res.status(404).json({ error: "Scan not found" });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default scans;
