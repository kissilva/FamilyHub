import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { calculateExactAge, calculateSecondBabyStatus } from "../lib/age";
import { normalizeFamilyState } from "../lib/storage";
import { INITIAL_FAMILY_STATE } from "../data/initialData";
import {
  BATTLE_MATRIX,
  MASTER_ROUTINES,
  SOS_PROTOCOLS,
} from "../data/auditedFamilyProtocols";
import {
  PRACTICAL_SKILL_PLANS,
  PURPOSEFUL_PLAY_BANK,
} from "../data/skillPlaybooks";
import {
  BABY_BOOKS_LIST,
  CANINE_CPR_PROTOCOL,
  COUPLE_QUARTERLY_QUESTIONS,
  EMOTIONAL_REGULATION_CHANNELS,
  KIDS_PODCASTS_BILINGUAL,
  KIDS_SONGS_LIST,
  PET_TRAVEL_EMERGENCY_KIT,
  SCREEN_ALERT_LIST,
  SCREEN_WHITELIST,
} from "../data/curatedResources";
import {
  ACADEMY_AREAS,
  ACADEMY_HABIT_TRACKER_ITEMS,
  ACADEMY_MODULES,
  FAMILY_PHILOSOPHY_PRINCIPLES,
} from "../data/familyAcademy";
import App from "../App";

describe("Cálculos evolutivos y estado inicial", () => {
  it("calcula la edad exacta de Mariana (2025-01-29)", () => {
    const result = calculateExactAge("2025-01-29", new Date("2026-12-13T12:00:00Z"));
    expect(result.years).toBe(1);
    expect(result.months).toBe(10);
    expect(result.totalMonths).toBe(22);
    expect(result.formattedFull).toContain("1 año");
  });

  it("calcula semana gestacional y tamaño fetal para Segundo Bebé", () => {
    const secondBaby = {
      ...INITIAL_FAMILY_STATE.children[1],
      status: "expecting" as const,
      dueDate: "2027-04-15",
    };
    const status = calculateSecondBabyStatus(
      secondBaby,
      new Date("2026-12-13T12:00:00Z")
    );
    expect(status.mode).toBe("countdown");
    expect(status.gestationalWeeks).toBeGreaterThanOrEqual(20);
    expect(status.gestationalWeeks).toBeLessThanOrEqual(25);
    expect(status.trimester).toBe(2);
    expect(status.weekInfo).toBeDefined();
    expect(status.weekInfo?.sizeComparison).toBeTruthy();
  });

  it("preserva los 16 pendientes clínicos de mascotas y reinicia rutinas diarias al cambiar de día", () => {
    const outdatedState = {
      ...INITIAL_FAMILY_STATE,
      routines: {
        ...INITIAL_FAMILY_STATE.routines,
        lastDailyResetDate: "2020-01-01",
        dailyHabits: INITIAL_FAMILY_STATE.routines.dailyHabits.map((h) => ({
          ...h,
          completed: true,
        })),
      },
    };

    const normalized = normalizeFamilyState(outdatedState);
    const pendingCount = normalized.pets.reduce(
      (sum, pet) => sum + (pet.pendingChecks?.length ?? 0),
      0
    );
    expect(pendingCount).toBe(16);
    expect(
      normalized.routines.dailyHabits.every((h) => h.completed === false)
    ).toBe(true);
  });

  it("reinicia checks diarios familiares y conserva observaciones de desarrollo", () => {
    const normalized = normalizeFamilyState({
      ...INITIAL_FAMILY_STATE,
      familyPlay: {
        ...INITIAL_FAMILY_STATE.familyPlay,
        lastDailyResetDate: "2020-01-01",
        animalMovementDone: true,
        complementaryGameDone: true,
        completedRoutineAnchorIds: ["routine-wake"],
        developmentObservations: {
          runs: { status: "observed", notes: "Lo notamos jugando." },
        },
        skillPlaybookChecks: { "play-lang-mystery-bag": true },
      },
    });

    expect(normalized.familyPlay.animalMovementDone).toBe(false);
    expect(normalized.familyPlay.complementaryGameDone).toBe(false);
    expect(normalized.familyPlay.completedRoutineAnchorIds).toEqual([]);
    expect(normalized.familyPlay.developmentObservations.runs).toEqual({
      status: "observed",
      notes: "Lo notamos jugando.",
    });
    expect(normalized.familyPlay.skillPlaybookChecks).toEqual({
      "play-lang-mystery-bag": true,
    });
  });

  it("migra estados previos sin el módulo familiar nuevo", () => {
    const legacyState = {
      ...INITIAL_FAMILY_STATE,
      familyPlay: undefined,
    };

    expect(normalizeFamilyState(legacyState).familyPlay).toMatchObject({
      animalMovementDone: false,
      complementaryGameDone: false,
      completedRoutineAnchorIds: [],
      developmentObservations: {},
      skillPlaybookChecks: {},
    });
  });

  it("descarta checks de playbooks malformados y conserva los válidos", () => {
    const normalized = normalizeFamilyState({
      ...INITIAL_FAMILY_STATE,
      familyPlay: {
        ...INITIAL_FAMILY_STATE.familyPlay,
        skillPlaybookChecks: {
          "skill-hand-street": true,
          "skill-car-seat": "yes",
        } as unknown as Record<string, boolean>,
      },
    });

    expect(normalized.familyPlay.skillPlaybookChecks).toEqual({
      "skill-hand-street": true,
    });
  });

  it("siempre restaura rutinas base ante un estado guardado vacío y conserva catálogos offline", () => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const normalized = normalizeFamilyState({
      ...INITIAL_FAMILY_STATE,
      routines: {
        lastDailyResetDate: todayIso,
        lastWeeklyResetDate: todayIso,
        dailyHabits: [
          {
            id: INITIAL_FAMILY_STATE.routines.dailyHabits[0].id,
            frequency: "daily",
            title: INITIAL_FAMILY_STATE.routines.dailyHabits[0].title,
            category: INITIAL_FAMILY_STATE.routines.dailyHabits[0].category,
            completed: true,
          },
        ],
        weeklyHabits: [],
        weeklyReflectionFeelings: "",
        weeklyReflectionNeeds: "",
      },
    });

    expect(normalized.routines.dailyHabits.length).toBe(
      INITIAL_FAMILY_STATE.routines.dailyHabits.length
    );
    expect(normalized.routines.dailyHabits[0].completed).toBe(true);
    expect(normalized.routines.weeklyHabits.length).toBe(
      INITIAL_FAMILY_STATE.routines.weeklyHabits.length
    );
    expect(MASTER_ROUTINES.length).toBeGreaterThan(0);
    expect(SOS_PROTOCOLS.length).toBe(17);
    expect(
      SOS_PROTOCOLS.every(
        (p) =>
          Boolean(p.immediatePhysicalAction) &&
          Boolean(p.exactScript) &&
          Boolean(p.planB) &&
          Boolean(p.preventionForTomorrow) &&
          Boolean(p.source)
      )
    ).toBe(true);
    expect(BATTLE_MATRIX.nonNegotiables.length).toBe(5);
    expect(BATTLE_MATRIX.unnecessaryBattles.length).toBe(5);
    expect(normalized.emergencyContacts?.length).toBe(3);
    expect(PRACTICAL_SKILL_PLANS.length).toBe(6);
    expect(PURPOSEFUL_PLAY_BANK.length).toBe(12);
    expect(BABY_BOOKS_LIST.length).toBe(6);
    expect(KIDS_SONGS_LIST.length).toBe(4);
    expect(KIDS_PODCASTS_BILINGUAL.length).toBe(5);
    expect(EMOTIONAL_REGULATION_CHANNELS.length).toBe(4);
    expect(SCREEN_WHITELIST.length).toBe(5);
    expect(SCREEN_ALERT_LIST.length).toBe(3);
    expect(CANINE_CPR_PROTOCOL.length).toBe(4);
    expect(PET_TRAVEL_EMERGENCY_KIT.length).toBe(10);
    expect(COUPLE_QUARTERLY_QUESTIONS.length).toBe(7);
    expect(normalized.homeOps?.chores.length).toBeGreaterThan(0);
    expect(normalized.homeOps?.shoppingList.length).toBeGreaterThan(0);
    expect(ACADEMY_AREAS.length).toBe(6);
    expect(ACADEMY_MODULES.length).toBe(8);
    expect(
      ACADEMY_MODULES.every(
        (m) =>
          Boolean(m.deepGuide.whatIsHappening) &&
          Boolean(m.deepGuide.source) &&
          m.resources.length > 0 &&
          m.scenarioDrill.options.length === 3 &&
          m.scenarioDrill.options.filter((o) => o.isRecommended).length === 1
      )
    ).toBe(true);
    expect(FAMILY_PHILOSOPHY_PRINCIPLES.length).toBe(5);
    expect(ACADEMY_HABIT_TRACKER_ITEMS.length).toBe(5);
    expect(normalized.academyProgress?.completedModuleIds).toEqual([]);
  });
});

describe("App PWA Núcleo Familiar", () => {
  it("renderiza el dashboard familiar con Mariana, Segundo Bebé y las 3 mascotas", () => {
    render(<App />);
    expect(screen.getAllByText(/Núcleo Familiar/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Mariana/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Mara/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Arya/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Micaela/i).length).toBeGreaterThan(0);
  });
});
