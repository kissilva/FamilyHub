import { idbGet, idbSet } from "@/lib/idb";

export type NutritionJsonValue =
  | string
  | number
  | boolean
  | null
  | NutritionJsonValue[]
  | { [key: string]: NutritionJsonValue };

export interface FenixNutritionSummary {
  updatedAt: string;
  trainingDayType: string;
  dailyTargets: {
    calories: number;
    proteinGrams: number;
    fatGrams: number;
    carbsGrams: number;
    fiberGrams: number;
    waterLiters: number;
  };
  plateTemplate: NutritionJsonValue;
  restrictions: NutritionJsonValue;
  todayAdherence: NutritionJsonValue;
  kitchenUrl: string;
}

export type FenixNutritionResponse =
  | { configured: false; data: null }
  | { configured: true; data: FenixNutritionSummary };

interface CachedNutritionSummary {
  summary: FenixNutritionSummary;
  cachedAt: string;
}

const CACHE_KEY = "nucleo_familiar_fenix_nutrition_v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  );
}

function isNutritionJsonValue(
  value: unknown,
  depth = 0
): value is NutritionJsonValue {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean"
  ) {
    return true;
  }
  if (typeof value === "number") return Number.isFinite(value);
  if (depth >= 6) return false;
  if (Array.isArray(value)) {
    return value.length <= 100 && value.every((item) => isNutritionJsonValue(item, depth + 1));
  }
  if (isRecord(value)) {
    return (
      Object.keys(value).length <= 100 &&
      Object.values(value).every((item) =>
        isNutritionJsonValue(item, depth + 1)
      )
    );
  }
  return false;
}

export function parseFenixNutritionSummary(
  value: unknown
): FenixNutritionSummary | null {
  if (!isRecord(value) || !isRecord(value.dailyTargets)) return null;

  const { dailyTargets } = value;
  const targetKeys = [
    "calories",
    "proteinGrams",
    "fatGrams",
    "carbsGrams",
    "fiberGrams",
    "waterLiters",
  ] as const;
  if (
    targetKeys.some(
      (key) =>
        typeof dailyTargets[key] !== "number" ||
        !Number.isFinite(dailyTargets[key]) ||
        dailyTargets[key] < 0
    )
  ) {
    return null;
  }
  if (
    typeof value.updatedAt !== "string" ||
    !Number.isFinite(Date.parse(value.updatedAt)) ||
    typeof value.trainingDayType !== "string" ||
    !value.trainingDayType.trim() ||
    !isNutritionJsonValue(value.plateTemplate) ||
    !isNutritionJsonValue(value.restrictions) ||
    !isNutritionJsonValue(value.todayAdherence) ||
    typeof value.kitchenUrl !== "string"
  ) {
    return null;
  }

  let kitchenUrl: URL;
  try {
    kitchenUrl = new URL(value.kitchenUrl);
  } catch {
    return null;
  }
  if (kitchenUrl.protocol !== "https:" && kitchenUrl.protocol !== "http:") {
    return null;
  }

  return {
    updatedAt: value.updatedAt,
    trainingDayType: value.trainingDayType,
    dailyTargets: {
      calories: dailyTargets.calories as number,
      proteinGrams: dailyTargets.proteinGrams as number,
      fatGrams: dailyTargets.fatGrams as number,
      carbsGrams: dailyTargets.carbsGrams as number,
      fiberGrams: dailyTargets.fiberGrams as number,
      waterLiters: dailyTargets.waterLiters as number,
    },
    plateTemplate: value.plateTemplate,
    restrictions: value.restrictions,
    todayAdherence: value.todayAdherence,
    kitchenUrl: kitchenUrl.toString(),
  };
}

export function parseFenixNutritionResponse(
  value: unknown
): FenixNutritionResponse | null {
  if (!isRecord(value) || typeof value.configured !== "boolean") return null;
  if (!value.configured) {
    return value.data === null ? { configured: false, data: null } : null;
  }
  const data = parseFenixNutritionSummary(value.data);
  return data ? { configured: true, data } : null;
}

export async function loadCachedFenixNutrition(): Promise<CachedNutritionSummary | null> {
  const cached = await idbGet<unknown>(CACHE_KEY);
  if (
    !isRecord(cached) ||
    typeof cached.cachedAt !== "string" ||
    !Number.isFinite(Date.parse(cached.cachedAt))
  ) {
    return null;
  }
  const summary = parseFenixNutritionSummary(cached.summary);
  return summary ? { summary, cachedAt: cached.cachedAt } : null;
}

export async function saveCachedFenixNutrition(
  summary: FenixNutritionSummary
): Promise<void> {
  await idbSet<CachedNutritionSummary>(CACHE_KEY, {
    summary,
    cachedAt: new Date().toISOString(),
  });
}
