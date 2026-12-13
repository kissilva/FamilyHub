import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import { ChildProfile, FamilyState, ManualSection, Pet } from "@/types/family";
import { isSupabaseConfigured } from "./supabase";

const STORAGE_KEY = "nucleo_familiar_state_v3";
const PREV_STORAGE_KEY = "nucleo_familiar_state_v2";
const LEGACY_STORAGE_KEY = "nucleo_familiar_state_v1";

export type PersistenceMode = "supabase" | "local";

export function getPersistenceMode(): PersistenceMode {
  return isSupabaseConfigured ? "supabase" : "local";
}

function mergePetsWithClinicalDefaults(savedPets?: Partial<Pet>[]): Pet[] {
  if (!savedPets || savedPets.length === 0) {
    return INITIAL_FAMILY_STATE.pets;
  }

  return INITIAL_FAMILY_STATE.pets.map((defaultPet) => {
    const existing = savedPets.find((p) => p.id === defaultPet.id);
    if (!existing) return defaultPet;

    const hasNewClinicalSchema =
      Array.isArray(existing.clinicalTimeline) &&
      existing.clinicalTimeline.length > 0 &&
      Array.isArray(existing.pendingChecks) &&
      existing.pendingChecks.length > 0 &&
      Array.isArray(existing.activeAlerts) &&
      existing.activeAlerts.length > 0;

    if (!hasNewClinicalSchema) {
      return {
        ...defaultPet,
        seniorPainChecklist: existing.seniorPainChecklist ?? defaultPet.seniorPainChecklist,
      };
    }

    return {
      ...defaultPet,
      ...existing,
      activeAlerts: existing.activeAlerts ?? defaultPet.activeAlerts,
      clinicalTimeline: existing.clinicalTimeline ?? defaultPet.clinicalTimeline,
      pendingChecks: existing.pendingChecks ?? defaultPet.pendingChecks,
      coexistenceProtocol: existing.coexistenceProtocol ?? defaultPet.coexistenceProtocol,
      healthRecords: existing.healthRecords ?? defaultPet.healthRecords,
    };
  });
}

function mergeManualSections(savedSections?: ManualSection[]): ManualSection[] {
  if (!savedSections || savedSections.length === 0) {
    return INITIAL_FAMILY_STATE.manualSections;
  }
  return INITIAL_FAMILY_STATE.manualSections.map((defaultSection) => {
    const existing = savedSections.find((s) => s.slug === defaultSection.slug);
    return existing ?? defaultSection;
  });
}

function mergeChildrenWithHealthDefaults(
  savedChildren?: ChildProfile[]
): ChildProfile[] {
  if (!savedChildren || savedChildren.length === 0) {
    return INITIAL_FAMILY_STATE.children;
  }
  return INITIAL_FAMILY_STATE.children.map((defaultChild) => {
    const existing = savedChildren.find((c) => c.id === defaultChild.id);
    if (!existing) return defaultChild;
    return {
      ...defaultChild,
      ...existing,
      healthProfile: existing.healthProfile ?? defaultChild.healthProfile,
    };
  });
}

export function loadLocalFamilyState(): FamilyState {
  if (typeof window === "undefined") {
    return INITIAL_FAMILY_STATE;
  }
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(PREV_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return INITIAL_FAMILY_STATE;
    const parsed = JSON.parse(raw) as Partial<FamilyState>;
    const todayIso = new Date().toISOString().slice(0, 10);
    const savedRoutines = parsed.routines ?? INITIAL_FAMILY_STATE.routines;
    const routinesWithAutoReset =
      savedRoutines.lastDailyResetDate !== todayIso
        ? {
            ...savedRoutines,
            lastDailyResetDate: todayIso,
            dailyHabits: savedRoutines.dailyHabits.map((h) => ({
              ...h,
              completed: false,
            })),
          }
        : savedRoutines;

    return {
      ...INITIAL_FAMILY_STATE,
      ...parsed,
      children: mergeChildrenWithHealthDefaults(parsed.children),
      pets: mergePetsWithClinicalDefaults(parsed.pets),
      manualSections: mergeManualSections(parsed.manualSections),
      quarterlyReviews: parsed.quarterlyReviews?.length
        ? parsed.quarterlyReviews
        : INITIAL_FAMILY_STATE.quarterlyReviews,
      journalEntries: parsed.journalEntries ?? INITIAL_FAMILY_STATE.journalEntries,
      advisorHistory: parsed.advisorHistory ?? [],
      routines: routinesWithAutoReset,
      marianaStimulation:
        parsed.marianaStimulation ?? INITIAL_FAMILY_STATE.marianaStimulation,
      libraryItems: parsed.libraryItems?.length
        ? parsed.libraryItems
        : INITIAL_FAMILY_STATE.libraryItems,
      petTraining: parsed.petTraining ?? INITIAL_FAMILY_STATE.petTraining,
    };
  } catch {
    return INITIAL_FAMILY_STATE;
  }
}

export function saveLocalFamilyState(state: FamilyState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in private browsing
  }
}

export function exportFamilyStateJson(state: FamilyState): string {
  return JSON.stringify(state, null, 2);
}

export function resetLocalFamilyState(): FamilyState {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  }
  return INITIAL_FAMILY_STATE;
}
