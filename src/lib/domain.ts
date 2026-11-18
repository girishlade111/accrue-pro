export type LandUnit =
  | "sqft"
  | "sqm"
  | "guntha"
  | "acre"
  | "hectare"
  | "bigha"
  | "biswa"
  | "kattha";

export type IndianState =
  | "Maharashtra"
  | "Uttar Pradesh"
  | "Bihar"
  | "Rajasthan";

// Base square feet per unit, with regional state variations for traditional units
const STANDARD_SQFT: Record<"sqft" | "sqm" | "guntha" | "acre" | "hectare", number> = {
  sqft: 1,
  sqm: 10.7639104167,
  guntha: 1089,
  acre: 43560,
  hectare: 107639.104167,
};

const STATE_REGIONAL_SQFT: Record<IndianState, Record<"bigha" | "biswa" | "kattha", number>> = {
  Maharashtra: {
    bigha: 17424, // 16 Gunthas
    biswa: 1350,
    kattha: 1361.25,
  },
  "Uttar Pradesh": {
    bigha: 27000, // Pucca Bigha standard
    biswa: 1350, // 1/20 Bigha
    kattha: 1350,
  },
  Bihar: {
    bigha: 27220,
    biswa: 1361,
    kattha: 1361,
  },
  Rajasthan: {
    bigha: 27225, // 165ft x 165ft
    biswa: 1361.25,
    kattha: 1361.25,
  },
};

export function getUnitSqFt(unit: LandUnit, state: IndianState): number {
  if (unit in STANDARD_SQFT) {
    return STANDARD_SQFT[unit as keyof typeof STANDARD_SQFT];
  }
  return STATE_REGIONAL_SQFT[state][unit as "bigha" | "biswa" | "kattha"];
}

export function convertLandArea(
  value: number,
  fromUnit: LandUnit,
  toUnit: LandUnit,
  state: IndianState = "Maharashtra"
): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  const sqFt = value * getUnitSqFt(fromUnit, state);
  const converted = sqFt / getUnitSqFt(toUnit, state);
  return Number(converted.toFixed(4));
}

export function calculatePlanPrice(baseMonthly: number, yearly: boolean): number {
  if (baseMonthly <= 0) return 0;
  return yearly ? Math.round(baseMonthly * 0.8) : baseMonthly;
}

export interface SearchableItem {
  title?: string;
  name?: string;
  description?: string;
  summary?: string;
  category: string;
  tags?: string[];
}

export function filterCatalogItems<T extends SearchableItem>(
  items: T[],
  query: string,
  category: string
): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory =
      !normalizedCategory ||
      normalizedCategory === "all" ||
      item.category.toLowerCase() === normalizedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      item.title ?? "",
      item.name ?? "",
      item.description ?? "",
      item.summary ?? "",
      item.category,
      ...(item.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
}

export function computeCountdown(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  const expired = diff === 0;
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    expired,
  };
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}
