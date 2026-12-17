// Hardcoded estimate factors for learning (Later you can connect real database or Climatiq API)

// kg CO2e per single item
export const EMISSION_FACTORS = {
  "plastic bottle": { carbonKg: 0.082, category: "Packaging" },
  "mobile phone": { carbonKg: 70.0, category: "Electronics" },
  "paper bag": { carbonKg: 0.012, category: "Packaging" },
  laptop: { carbonKg: 300.0, category: "Electronics" },
};

// Used when an item is not in EMISSION_FACTORS
export const DEFAULT_FACTOR = { carbonKg: 0.5, category: "Other" };

// 0-100, higher is better. Log scale so both grams and hundreds of kg get a meaningful score:
// 12 g -> 84, 82 g -> 71, 500 g -> 60, 70 kg -> 27, 300 kg -> 18
export function ecoScoreFor(carbonKgPerItem) {
  const grams = Math.max(carbonKgPerItem * 1000, 1);
  const score = Math.round(100 - 15 * Math.log10(grams));
  return Math.min(100, Math.max(0, score));
}

export function calculateFootprint(itemName, quantity = 1) {
  const key = itemName.toLowerCase().trim();
  const factor = EMISSION_FACTORS[key];
  const { carbonKg, category } = factor ?? DEFAULT_FACTOR;

  return {
    carbonKg: Number((carbonKg * quantity).toFixed(3)),
    category,
    // Score describes the product itself, so it does not depend on quantity
    ecoScore: ecoScoreFor(carbonKg),
    matched: Boolean(factor),
  };
}
