import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import type {
  AcademyProgressState,
  ChildProfile,
  DevelopmentObservation,
  EmergencyContact,
  FamilyState,
  FavoriteSosScript,
  FlexibleRoutinesState,
  HomeOpsState,
  ManualSection,
  Pet,
  RoutineHabit,
} from "@/types/family";
import { idbDelete, idbGet, idbSet } from "./idb";
import { isSupabaseConfigured } from "./supabase";

const STORAGE_KEY = "nucleo_familiar_state_v4";
const LEGACY_KEYS = [
  "nucleo_familiar_state_v3",
  "nucleo_familiar_state_v2",
  "nucleo_familiar_state_v1",
];

export type PersistenceMode = "supabase" | "local";

export function getPersistenceMode(): PersistenceMode {
  return isSupabaseConfigured ? "supabase" : "local";
}

function mergePets(savedPets?: Partial<Pet>[]): Pet[] {
  if (!savedPets || savedPets.length === 0) return INITIAL_FAMILY_STATE.pets;
  return INITIAL_FAMILY_STATE.pets.map((def) => {
    const existing = savedPets.find((p) => p.id === def.id);
    if (!existing) return def;
    const hasClinical =
      Array.isArray(existing.clinicalTimeline) &&
      existing.clinicalTimeline.length > 0 &&
      Array.isArray(existing.pendingChecks) &&
      existing.pendingChecks.length > 0;
    if (!hasClinical) return def;
    return {
      ...def,
      ...existing,
      activeAlerts: existing.activeAlerts ?? def.activeAlerts,
      clinicalTimeline: existing.clinicalTimeline ?? def.clinicalTimeline,
      pendingChecks: existing.pendingChecks ?? def.pendingChecks,
      coexistenceProtocol: existing.coexistenceProtocol ?? def.coexistenceProtocol,
      healthRecords: existing.healthRecords ?? def.healthRecords,
    };
  });
}

function mergeChildren(savedChildren?: ChildProfile[]): ChildProfile[] {
  if (!savedChildren || savedChildren.length === 0) {
    return INITIAL_FAMILY_STATE.children;
  }
  return INITIAL_FAMILY_STATE.children.map((def) => {
    const existing = savedChildren.find((c) => c.id === def.id);
    if (!existing) return def;
    return {
      ...def,
      ...existing,
      healthProfile: existing.healthProfile ?? def.healthProfile,
    };
  });
}

function mergeManual(savedSections?: ManualSection[]): ManualSection[] {
  if (!savedSections || savedSections.length === 0) {
    return INITIAL_FAMILY_STATE.manualSections;
  }
  return INITIAL_FAMILY_STATE.manualSections.map((def) => {
    const existing = savedSections.find((s) => s.slug === def.slug);
    return existing ?? def;
  });
}

function mergeEmergencyContacts(
  saved?: EmergencyContact[]
): EmergencyContact[] {
  const defaults = INITIAL_FAMILY_STATE.emergencyContacts ?? [];
  if (!Array.isArray(saved) || saved.length === 0) return defaults;
  const savedById = new Map(saved.map((item) => [item.id, item]));
  return defaults.map((def) => {
    const existing = savedById.get(def.id);
    if (!existing) return def;
    return {
      ...def,
      ...existing,
      phone: typeof existing.phone === "string" ? existing.phone : def.phone,
      address:
        typeof existing.address === "string" ? existing.address : def.address,
      name: typeof existing.name === "string" ? existing.name : def.name,
    };
  });
}

function mergeAcademyProgress(
  saved?: Partial<AcademyProgressState>
): AcademyProgressState {
  const defaults = INITIAL_FAMILY_STATE.academyProgress ?? {
    completedModuleIds: [],
    completedDrillIds: [],
    favoriteSosScripts: [],
    habitTrackerDates: {},
  };
  if (!saved) return defaults;

  const habitTrackerDates: Record<string, string[]> = {};
  for (const [habitId, dates] of Object.entries(saved.habitTrackerDates ?? {})) {
    if (Array.isArray(dates)) {
      habitTrackerDates[habitId] = dates.filter(
        (d): d is string => typeof d === "string"
      );
    }
  }

  const favoriteSosScripts: FavoriteSosScript[] = Array.isArray(
    saved.favoriteSosScripts
  )
    ? saved.favoriteSosScripts.filter(
        (item): item is FavoriteSosScript =>
          Boolean(item) &&
          typeof item.id === "string" &&
          typeof item.script === "string"
      )
    : [];

  return {
    completedModuleIds: Array.isArray(saved.completedModuleIds)
      ? saved.completedModuleIds.filter((id): id is string => typeof id === "string")
      : [],
    completedDrillIds: Array.isArray(saved.completedDrillIds)
      ? saved.completedDrillIds.filter((id): id is string => typeof id === "string")
      : [],
    favoriteSosScripts,
    habitTrackerDates,
  };
}

function mergeHomeOps(saved?: Partial<HomeOpsState>): HomeOpsState {
  const defaults = INITIAL_FAMILY_STATE.homeOps!;
  if (!saved) return defaults;
  const kitChecks: Record<string, boolean> = {};
  for (const [key, val] of Object.entries(saved.petTravelKitChecks ?? {})) {
    if (typeof val === "boolean") kitChecks[key] = val;
  }
  return {
    chores:
      Array.isArray(saved.chores) && saved.chores.length > 0
        ? saved.chores
        : defaults.chores,
    sharedEvents: Array.isArray(saved.sharedEvents)
      ? saved.sharedEvents
      : defaults.sharedEvents,
    shoppingList: Array.isArray(saved.shoppingList)
      ? saved.shoppingList
      : defaults.shoppingList,
    petTravelKitChecks: kitChecks,
  };
}

function mergeHabits(
  defaults: RoutineHabit[],
  saved?: RoutineHabit[],
  resetCompleted = false
): RoutineHabit[] {
  const savedById = new Map(
    (Array.isArray(saved) ? saved : []).map((habit) => [habit.id, habit])
  );
  const mergedDefaults = defaults.map((def) => {
    const existing = savedById.get(def.id);
    return {
      ...def,
      completed: resetCompleted ? false : Boolean(existing?.completed),
    };
  });
  const defaultIds = new Set(defaults.map((def) => def.id));
  const customHabits = (Array.isArray(saved) ? saved : [])
    .filter((habit) => habit && !defaultIds.has(habit.id))
    .map((habit) => ({
      ...habit,
      completed: resetCompleted ? false : Boolean(habit.completed),
    }));
  return [...mergedDefaults, ...customHabits];
}

function mergeRoutines(
  savedRoutines: Partial<FlexibleRoutinesState> | undefined,
  todayIso: string
): FlexibleRoutinesState {
  const defaults = INITIAL_FAMILY_STATE.routines;
  const resetDaily = savedRoutines?.lastDailyResetDate !== todayIso;
  return {
    ...defaults,
    ...savedRoutines,
    lastDailyResetDate: todayIso,
    lastWeeklyResetDate:
      savedRoutines?.lastWeeklyResetDate ?? defaults.lastWeeklyResetDate,
    dailyHabits: mergeHabits(
      defaults.dailyHabits,
      savedRoutines?.dailyHabits,
      resetDaily
    ),
    weeklyHabits: mergeHabits(
      defaults.weeklyHabits,
      savedRoutines?.weeklyHabits,
      false
    ),
    weeklyReflectionFeelings:
      typeof savedRoutines?.weeklyReflectionFeelings === "string"
        ? savedRoutines.weeklyReflectionFeelings
        : defaults.weeklyReflectionFeelings,
    weeklyReflectionNeeds:
      typeof savedRoutines?.weeklyReflectionNeeds === "string"
        ? savedRoutines.weeklyReflectionNeeds
        : defaults.weeklyReflectionNeeds,
  };
}

export function normalizeFamilyState(parsed?: Partial<FamilyState> | null): FamilyState {
  if (!parsed) return INITIAL_FAMILY_STATE;
  const todayIso = new Date().toISOString().slice(0, 10);
  const savedFamilyPlay = parsed.familyPlay;
  const sameFamilyPlayDay = savedFamilyPlay?.lastDailyResetDate === todayIso;
  const savedObservations = savedFamilyPlay?.developmentObservations ?? {};
  const developmentObservations: Record<string, DevelopmentObservation> = {};
  const skillPlaybookChecks: Record<string, boolean> = {};
  for (const [itemId, observation] of Object.entries(savedObservations)) {
    if (
      observation &&
      ["not_tried", "practicing", "observed"].includes(observation.status) &&
      typeof observation.notes === "string"
    ) {
      developmentObservations[itemId] = {
        status: observation.status,
        notes: observation.notes,
      };
    }
  }
  for (const [itemId, checked] of Object.entries(
    savedFamilyPlay?.skillPlaybookChecks ?? {}
  )) {
    if (typeof checked === "boolean") {
      skillPlaybookChecks[itemId] = checked;
    }
  }
  const routinesWithReset = mergeRoutines(parsed.routines, todayIso);

  return {
    ...INITIAL_FAMILY_STATE,
    ...parsed,
    children: mergeChildren(parsed.children),
    pets: mergePets(parsed.pets),
    manualSections: mergeManual(parsed.manualSections),
    quarterlyReviews: parsed.quarterlyReviews?.length
      ? parsed.quarterlyReviews
      : INITIAL_FAMILY_STATE.quarterlyReviews,
    journalEntries: parsed.journalEntries ?? INITIAL_FAMILY_STATE.journalEntries,
    advisorHistory: parsed.advisorHistory ?? [],
    routines: routinesWithReset,
    marianaStimulation:
      parsed.marianaStimulation ?? INITIAL_FAMILY_STATE.marianaStimulation,
    familyPlay: {
      ...INITIAL_FAMILY_STATE.familyPlay,
      ...savedFamilyPlay,
      lastDailyResetDate: todayIso,
      animalMovementDone: sameFamilyPlayDay
        ? savedFamilyPlay.animalMovementDone
        : false,
      complementaryGameDone: sameFamilyPlayDay
        ? savedFamilyPlay.complementaryGameDone
        : false,
      completedRoutineAnchorIds: sameFamilyPlayDay
        ? (savedFamilyPlay.completedRoutineAnchorIds ?? []).filter(
            (id): id is string => typeof id === "string"
          )
        : [],
      developmentObservations,
        skillPlaybookChecks,
    },
    libraryItems: parsed.libraryItems?.length
      ? parsed.libraryItems
      : INITIAL_FAMILY_STATE.libraryItems,
    petTraining: parsed.petTraining ?? INITIAL_FAMILY_STATE.petTraining,
    emergencyContacts: mergeEmergencyContacts(parsed.emergencyContacts),
    homeOps: mergeHomeOps(parsed.homeOps),
    academyProgress: mergeAcademyProgress(parsed.academyProgress),
  };
}

export async function loadOfflineFamilyState(): Promise<FamilyState> {
  const fromIdb = await idbGet<Partial<FamilyState>>(STORAGE_KEY);
  if (fromIdb) return normalizeFamilyState(fromIdb);

  if (typeof window !== "undefined") {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ??
        LEGACY_KEYS.map((k) => window.localStorage.getItem(k)).find(Boolean);
      if (raw) {
        const normalized = normalizeFamilyState(
          JSON.parse(raw) as Partial<FamilyState>
        );
        await idbSet(STORAGE_KEY, normalized);
        return normalized;
      }
    } catch {
      // ignore malformed storage
    }
  }
  return INITIAL_FAMILY_STATE;
}

export async function saveOfflineFamilyState(state: FamilyState): Promise<void> {
  await idbSet(STORAGE_KEY, state);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota
    }
  }
}

export async function resetOfflineFamilyState(): Promise<FamilyState> {
  await idbDelete(STORAGE_KEY);
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    for (const k of LEGACY_KEYS) window.localStorage.removeItem(k);
  }
  return INITIAL_FAMILY_STATE;
}
