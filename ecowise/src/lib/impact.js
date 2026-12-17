// Display helpers for scan data

// Commonly cited average: one mature tree absorbs about 21 kg of CO2 per year
export const TREE_KG_CO2_PER_YEAR = 21;

export function formatKg(kg) {
  return Number(kg).toLocaleString(undefined, {
    maximumFractionDigits: kg < 1 ? 3 : 1,
  });
}

export function treesPerYear(kg) {
  return Math.round((kg / TREE_KG_CO2_PER_YEAR) * 10) / 10;
}

// "2026-12" -> "Dec"
export function monthLabel(month) {
  return new Date(`${month}-01T00:00:00Z`).toLocaleString(undefined, {
    month: "short",
    timeZone: "UTC",
  });
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function scoreTone(score) {
  if (score >= 70) return "text-green-600";
  if (score >= 40) return "text-amber-600";
  return "text-red-600";
}

export function ecoLevel(totalScans) {
  if (totalScans >= 50) return "Eco Champion";
  if (totalScans >= 10) return "Eco Advocate";
  if (totalScans >= 1) return "Eco Explorer";
  return "New Member";
}
