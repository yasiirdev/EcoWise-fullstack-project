import express from "express";
import { EMISSION_FACTORS, calculateFootprint } from "../Models/hardcoded.js";

const demo = express.Router();

// Items with a known emission factor (others use a default estimate)
demo.get("/api/items", (req, res) => {
  res.json({ items: Object.keys(EMISSION_FACTORS) });
});

// get request
demo.get("/api/calculate", (req, res) => {
  res.json({ message: "yes this is a get on calculate endpoint" });
});

// post request
demo.post("/api/calculate", (req, res) => {
  const { itemName, quantity = 1 } = req.body;

  if (typeof itemName !== "string" || !itemName.trim()) {
    return res.status(400).json({ error: "Item name is required" });
  }

  if (
    typeof quantity !== "number" ||
    !Number.isFinite(quantity) ||
    quantity <= 0
  ) {
    return res
      .status(400)
      .json({ error: "Quantity must be a positive number" });
  }

  const { carbonKg } = calculateFootprint(itemName, quantity);

  const result = {
    item: itemName,
    quantity,
    carbonKg,
    createdAt: new Date(),
  };

  res.json({
    success: true,
    data: result,
  });
});

export default demo;
