import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import type {
  AcademyProgressState,
  AdvisorConsultation,
  ChildAllergy,
  ChildGrowthLog,
  ChildHealthProfile,
  ChildProfile,
  ChildVaccine,
  DevelopmentObservation,
  EmergencyContact,
  FamilyState,
  FavoriteSosScript,
  FlexibleRoutinesState,
  HomeOpsState,
  JournalEntry,
  ManualSection,
  Pet,
  PetClinicalTimeline,
  PetHealthLog,
  PetPendingCheck,
  QuarterlyReview,
  RoutineHabit,
  SeniorPainIndicator,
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

function parseTimestampMs(iso?: string): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : 0;
}

function unionById<T extends { id: string }>(
  primary: T[],
  secondary: T[],
  sortBy?: (a: T, b: T) => number
): T[] {
  const map = new Map<string, T>();
  for (const item of secondary) {
    if (item && typeof item.id === "string") map.set(item.id, item);
  }
  for (const item of primary) {
    if (item && typeof item.id === "string") map.set(item.id, item);
  }
  const merged = Array.from(map.values());
  return sortBy ? merged.sort(sortBy) : merged;
}

function mergeVaccines(
  defaults: ChildVaccine[],
  saved?: ChildVaccine[]
): ChildVaccine[] {
  if (!Array.isArray(saved) || saved.length === 0) return defaults;
  const savedById = new Map(
    saved.filter((v) => v && typeof v.id === "string").map((v) => [v.id, v])
  );
  const mergedDefaults = defaults.map((def) => {
    const existing = savedById.get(def.id);
    if (!existing) return def;
    return {
      ...def,
      ...existing,
      applied: Boolean(existing.applied || def.applied),
      appliedDate: existing.appliedDate ?? def.appliedDate,
      notes: existing.notes ?? def.notes,
    };
  });
  const defaultIds = new Set(defaults.map((v) => v.id));
  const custom = saved.filter((v) => v && typeof v.id === "string" && !defaultIds.has(v.id));
  return [...mergedDefaults, ...custom];
}

function mergeChildHealthProfile(
  def?: ChildHealthProfile,
  saved?: Partial<ChildHealthProfile>
): ChildHealthProfile | undefined {
  if (!def && !saved) return undefined;
  if (!def) {
    return {
      allergies: Array.isArray(saved?.allergies) ? saved.allergies : [],
      vaccines: Array.isArray(saved?.vaccines) ? saved.vaccines : [],
      growthLogs: Array.isArray(saved?.growthLogs) ? saved.growthLogs : [],
      bloodType: saved?.bloodType,
      epsOrInsurance: saved?.epsOrInsurance,
      pediatrician: saved?.pediatrician,
      emergencyNotes: saved?.emergencyNotes,
    };
  }
  if (!saved) return def;

  return {
    ...def,
    ...saved,
    vaccines: mergeVaccines(def.vaccines, saved.vaccines),
    growthLogs: unionById<ChildGrowthLog>(
      Array.isArray(saved.growthLogs) ? saved.growthLogs : [],
      def.growthLogs,
      (a, b) => parseTimestampMs(b.date) - parseTimestampMs(a.date)
    ),
    allergies: unionById<ChildAllergy>(
      Array.isArray(saved.allergies) ? saved.allergies : [],
      def.allergies
    ),
  };
}

function mergePendingChecks(
  defaults: PetPendingCheck[],
  saved?: PetPendingCheck[]
): PetPendingCheck[] {
  if (!Array.isArray(saved) || saved.length === 0) return defaults;
  const savedById = new Map(
    saved.filter((c) => c && typeof c.id === "string").map((c) => [c.id, c])
  );
  const mergedDefaults = defaults.map((def) => {
    const existing = savedById.get(def.id);
    if (!existing) return def;
    return {
      ...def,
      ...existing,
      completed: Boolean(existing.completed || def.completed),
      answerNote:
        existing.answerNote?.trim()
          ? existing.answerNote
          : def.answerNote,
    };
  });
  const defaultIds = new Set(defaults.map((c) => c.id));
  const custom = saved.filter((c) => c && typeof c.id === "string" && !defaultIds.has(c.id));
  return [...mergedDefaults, ...custom];
}

function mergeSeniorPainChecklist(
  defaults?: SeniorPainIndicator[],
  saved?: SeniorPainIndicator[]
): SeniorPainIndicator[] | undefined {
  if (!defaults && !saved) return undefined;
  const base = defaults ?? [];
  if (!Array.isArray(saved) || saved.length === 0) return base;
  const savedById = new Map(
    saved.filter((s) => s && typeof s.id === "string").map((s) => [s.id, s])
  );
  return base.map((def) => {
    const existing = savedById.get(def.id);
    return existing ? { ...def, checked: Boolean(existing.checked) } : def;
  });
}

function mergePets(savedPets?: Partial<Pet>[]): Pet[] {
  if (!Array.isArray(savedPets) || savedPets.length === 0) {
    return INITIAL_FAMILY_STATE.pets;
  }
  return INITIAL_FAMILY_STATE.pets.map((def) => {
    const existing = savedPets.find((p) => p && p.id === def.id);
    if (!existing) return def;
    return {
      ...def,
      ...existing,
      activeAlerts:
        Array.isArray(existing.activeAlerts) && existing.activeAlerts.length > 0
          ? existing.activeAlerts
          : def.activeAlerts,
      clinicalTimeline: unionById<PetClinicalTimeline>(
        Array.isArray(existing.clinicalTimeline) ? existing.clinicalTimeline : [],
        def.clinicalTimeline,
        (a, b) => parseTimestampMs(b.date) - parseTimestampMs(a.date)
      ),
      pendingChecks: mergePendingChecks(def.pendingChecks, existing.pendingChecks),
      coexistenceProtocol: existing.coexistenceProtocol ?? def.coexistenceProtocol,
      healthRecords: unionById<PetHealthLog>(
        Array.isArray(existing.healthRecords) ? existing.healthRecords : [],
        def.healthRecords,
        (a, b) => parseTimestampMs(b.date) - parseTimestampMs(a.date)
      ),
      seniorPainChecklist: mergeSeniorPainChecklist(
        def.seniorPainChecklist,
        existing.seniorPainChecklist
      ),
    };
  });
}

function mergeChildren(savedChildren?: Partial<ChildProfile>[]): ChildProfile[] {
  if (!Array.isArray(savedChildren) || savedChildren.length === 0) {
    return INITIAL_FAMILY_STATE.children;
  }
  return INITIAL_FAMILY_STATE.children.map((def) => {
    const existing = savedChildren.find((c) => c && c.id === def.id);
    if (!existing) return def;
    return {
      ...def,
      ...existing,
      healthProfile: mergeChildHealthProfile(
        def.healthProfile,
        existing.healthProfile
      ),
    };
  });
}

function mergeManual(savedSections?: ManualSection[]): ManualSection[] {
  if (!Array.isArray(savedSections) || savedSections.length === 0) {
    return INITIAL_FAMILY_STATE.manualSections;
  }
  return INITIAL_FAMILY_STATE.manualSections.map((def) => {
    const existing = savedSections.find((s) => s && s.slug === def.slug);
    return existing ?? def;
  });
}

function mergeEmergencyContacts(
  saved?: EmergencyContact[]
): EmergencyContact[] {
  const defaults = INITIAL_FAMILY_STATE.emergencyContacts ?? [];
  if (!Array.isArray(saved) || saved.length === 0) return defaults;
  const savedById = new Map(
    saved.filter((item) => item && typeof item.id === "string").map((item) => [item.id, item])
  );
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
    (Array.isArray(saved) ? saved : [])
      .filter((h) => h && typeof h.id === "string")
      .map((habit) => [habit.id, habit])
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
    .filter((habit) => habit && typeof habit.id === "string" && !defaultIds.has(habit.id))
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

export function normalizeFamilyState(
  parsed?: Partial<FamilyState> | null
): FamilyState {
  if (!parsed || typeof parsed !== "object") return INITIAL_FAMILY_STATE;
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

  const validSyncMeta =
    parsed.syncMeta &&
    typeof parsed.syncMeta.revision === "number" &&
    Number.isFinite(parsed.syncMeta.revision) &&
    typeof parsed.syncMeta.updatedAt === "string"
      ? {
          revision: Math.max(0, Math.round(parsed.syncMeta.revision)),
          updatedAt: parsed.syncMeta.updatedAt,
        }
      : undefined;

  return {
    ...INITIAL_FAMILY_STATE,
    ...parsed,
    children: mergeChildren(parsed.children),
    pets: mergePets(parsed.pets),
    manualSections: mergeManual(parsed.manualSections),
    quarterlyReviews:
      Array.isArray(parsed.quarterlyReviews) && parsed.quarterlyReviews.length > 0
        ? parsed.quarterlyReviews
        : INITIAL_FAMILY_STATE.quarterlyReviews,
    journalEntries: Array.isArray(parsed.journalEntries)
      ? parsed.journalEntries
      : INITIAL_FAMILY_STATE.journalEntries,
    advisorHistory: Array.isArray(parsed.advisorHistory)
      ? parsed.advisorHistory
      : [],
    routines: routinesWithReset,
    marianaStimulation:
      parsed.marianaStimulation ?? INITIAL_FAMILY_STATE.marianaStimulation,
    familyPlay: {
      ...INITIAL_FAMILY_STATE.familyPlay,
      ...savedFamilyPlay,
      lastDailyResetDate: todayIso,
      animalMovementDone: sameFamilyPlayDay
        ? Boolean(savedFamilyPlay?.animalMovementDone)
        : false,
      complementaryGameDone: sameFamilyPlayDay
        ? Boolean(savedFamilyPlay?.complementaryGameDone)
        : false,
      completedRoutineAnchorIds: sameFamilyPlayDay
        ? (savedFamilyPlay?.completedRoutineAnchorIds ?? []).filter(
            (id): id is string => typeof id === "string"
          )
        : [],
      developmentObservations,
      skillPlaybookChecks,
    },
    libraryItems:
      Array.isArray(parsed.libraryItems) && parsed.libraryItems.length > 0
        ? parsed.libraryItems
        : INITIAL_FAMILY_STATE.libraryItems,
    petTraining: parsed.petTraining ?? INITIAL_FAMILY_STATE.petTraining,
    emergencyContacts: mergeEmergencyContacts(parsed.emergencyContacts),
    homeOps: mergeHomeOps(parsed.homeOps),
    academyProgress: mergeAcademyProgress(parsed.academyProgress),
    syncMeta: validSyncMeta,
  };
}

/**
 * Resolución no destructiva de conflictos entre estado local y remoto (Supabase).
 * - Preserva siempre registros históricos de Bitácora, Historial IA y Bienestar Animal (unión por ID).
 * - En Manual Vivo y Revisión Trimestral elige por entidad la versión con updatedAt más reciente.
 * - Si los datos locales tienen syncMeta más reciente que la nube, los campos operativos locales prevalecen.
 */
export function mergeLocalAndCloudFamilyState(
  localRaw: FamilyState,
  remoteRaw?: Partial<FamilyState> | null
): FamilyState {
  const local = normalizeFamilyState(localRaw);
  if (!remoteRaw || typeof remoteRaw !== "object") return local;
  const remote = normalizeFamilyState(remoteRaw);

  const localTs = parseTimestampMs(local.syncMeta?.updatedAt);
  const remoteTs = parseTimestampMs(remote.syncMeta?.updatedAt);
  const localIsNewer = localTs > remoteTs;

  const newerBase = localIsNewer ? local : remote;
  const olderBase = localIsNewer ? remote : local;

  // 1. Bitácora Familiar: unión no destructiva por id (más reciente primero)
  const journalEntries = unionById<JournalEntry>(
    newerBase.journalEntries,
    olderBase.journalEntries,
    (a, b) => parseTimestampMs(b.createdAt) - parseTimestampMs(a.createdAt)
  );

  // 2. Historial del Asesor IA: unión no destructiva por id
  const advisorHistory = unionById<AdvisorConsultation>(
    newerBase.advisorHistory,
    olderBase.advisorHistory,
    (a, b) => parseTimestampMs(b.createdAt) - parseTimestampMs(a.createdAt)
  );

  // 3. Manual Vivo: por sección (slug), gana el updatedAt más reciente
  const manualSections = INITIAL_FAMILY_STATE.manualSections.map((def) => {
    const locSec = local.manualSections.find((s) => s.slug === def.slug);
    const remSec = remote.manualSections.find((s) => s.slug === def.slug);
    if (!locSec && !remSec) return def;
    if (!locSec) return remSec!;
    if (!remSec) return locSec;
    const locSecTs = parseTimestampMs(locSec.updatedAt);
    const remSecTs = parseTimestampMs(remSec.updatedAt);
    if (locSecTs === remSecTs) return localIsNewer ? locSec : remSec;
    return locSecTs > remSecTs ? locSec : remSec;
  });

  // 4. Revisión Trimestral: unión por id, conservando la versión más reciente
  const reviewMap = new Map<string, QuarterlyReview>();
  for (const rev of olderBase.quarterlyReviews) {
    reviewMap.set(rev.id, rev);
  }
  for (const rev of newerBase.quarterlyReviews) {
    const prev = reviewMap.get(rev.id);
    if (!prev || parseTimestampMs(rev.updatedAt) >= parseTimestampMs(prev.updatedAt)) {
      reviewMap.set(rev.id, rev);
    }
  }
  const quarterlyReviews = Array.from(reviewMap.values()).sort(
    (a, b) => parseTimestampMs(b.updatedAt) - parseTimestampMs(a.updatedAt)
  );

  // 5. Bienestar Animal: unión no destructiva de timeline, registros y pendientes
  const pets: Pet[] = INITIAL_FAMILY_STATE.pets.map((def) => {
    const locPet = local.pets.find((p) => p.id === def.id) ?? def;
    const remPet = remote.pets.find((p) => p.id === def.id) ?? def;
    const basePet = localIsNewer ? locPet : remPet;
    const otherPet = localIsNewer ? remPet : locPet;

    return {
      ...basePet,
      clinicalTimeline: unionById<PetClinicalTimeline>(
        basePet.clinicalTimeline,
        otherPet.clinicalTimeline,
        (a, b) => parseTimestampMs(b.date) - parseTimestampMs(a.date)
      ),
      healthRecords: unionById<PetHealthLog>(
        basePet.healthRecords,
        otherPet.healthRecords,
        (a, b) => parseTimestampMs(b.date) - parseTimestampMs(a.date)
      ),
      pendingChecks: mergePendingChecks(
        otherPet.pendingChecks,
        basePet.pendingChecks
      ),
    };
  });

  // 6. Hijos / Salud PAI: unión no destructiva de vacunas, crecimiento y alergias
  const children: ChildProfile[] = INITIAL_FAMILY_STATE.children.map((def) => {
    const locChild = local.children.find((c) => c.id === def.id) ?? def;
    const remChild = remote.children.find((c) => c.id === def.id) ?? def;
    const baseChild = localIsNewer ? locChild : remChild;
    const otherChild = localIsNewer ? remChild : locChild;
    return {
      ...baseChild,
      healthProfile: mergeChildHealthProfile(
        otherChild.healthProfile,
        baseChild.healthProfile
      ),
    };
  });

  // 7. Academia: unión aditiva de progreso y favoritos SOS
  const locAc = local.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
  const remAc = remote.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
  const habitIds = new Set([
    ...Object.keys(locAc.habitTrackerDates),
    ...Object.keys(remAc.habitTrackerDates),
  ]);
  const mergedHabitDates: Record<string, string[]> = {};
  for (const hId of habitIds) {
    mergedHabitDates[hId] = Array.from(
      new Set([
        ...(locAc.habitTrackerDates[hId] ?? []),
        ...(remAc.habitTrackerDates[hId] ?? []),
      ])
    ).sort();
  }

  const academyProgress: AcademyProgressState = {
    completedModuleIds: Array.from(
      new Set([...locAc.completedModuleIds, ...remAc.completedModuleIds])
    ),
    completedDrillIds: Array.from(
      new Set([...locAc.completedDrillIds, ...remAc.completedDrillIds])
    ),
    favoriteSosScripts: unionById<FavoriteSosScript>(
      locAc.favoriteSosScripts,
      remAc.favoriteSosScripts
    ),
    habitTrackerDates: mergedHabitDates,
  };

  const maxRevision = Math.max(
    local.syncMeta?.revision ?? 0,
    remote.syncMeta?.revision ?? 0
  );
  const latestIso =
    localTs >= remoteTs
      ? local.syncMeta?.updatedAt ?? new Date().toISOString()
      : remote.syncMeta?.updatedAt ?? new Date().toISOString();

  return {
    ...newerBase,
    activeParent: local.activeParent,
    children,
    pets,
    journalEntries,
    advisorHistory,
    manualSections,
    quarterlyReviews,
    academyProgress,
    syncMeta: {
      revision: maxRevision,
      updatedAt: latestIso,
    },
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
