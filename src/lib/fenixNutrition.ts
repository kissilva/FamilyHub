import { idbGet, idbSet } from "./idb";
import {
  parseFenixNutritionSummary,
  type FenixNutritionSummary,
} from "./fenixNutritionContract";

export {
  parseFenixNutritionSummary,
  parseFenixNutritionResponse,
  type FenixNutritionSummary,
  type FenixNutritionResponse,
  type NutritionJsonValue,
} from "./fenixNutritionContract";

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
