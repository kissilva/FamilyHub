import { describe, expect, it } from "vitest";
import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import {
  buildCompassionateRecovery,
  buildDeviceContinuityPlan,
  detectJournalRecommendations,
} from "@/lib/continuityEngine";
import type { FamilyState } from "@/types/family";

describe("Continuidad iPhone/Mac, patrones de Bitácora y recuperación sin culpa", () => {
  it("genera bloques de 5, 10 y 15 minutos en iPhone priorizando SOS 1-Tap y guarda estudio para Mac", () => {
    const plan = buildDeviceContinuityPlan(INITIAL_FAMILY_STATE, "iphone");
    expect(plan.currentDevice).toBe("iphone");
    expect(plan.otherDeviceLabel).toBe("Mac");
    expect(plan.continueNow.map((b) => b.durationMin)).toEqual([5, 10, 15]);
    expect(plan.continueNow[0].route).toBe("/rutinas?tab=protocolos");
    expect(plan.savedForOtherDevice.length).toBeGreaterThanOrEqual(2);
    expect(plan.savedForOtherDevice.every((b) => b.deviceTarget === "mac")).toBe(
      true
    );
  });

  it("genera bloques de 5, 10 y 15 minutos en Mac priorizando Bitácora, Academia y Revisión y guarda acción para iPhone", () => {
    const plan = buildDeviceContinuityPlan(INITIAL_FAMILY_STATE, "mac");
    expect(plan.currentDevice).toBe("mac");
    expect(plan.otherDeviceLabel).toBe("iPhone");
    expect(plan.continueNow.map((b) => b.durationMin)).toEqual([5, 10, 15]);
    expect(plan.continueNow[1].route).toBe("/academia");
    expect(
      plan.savedForOtherDevice.every((b) => b.deviceTarget === "iphone")
    ).toBe(true);
  });

  it("conecta patrones reales de Bitácora con el protocolo SOS y módulo de Academia correspondiente", () => {
    const recs = detectJournalRecommendations(INITIAL_FAMILY_STATE.journalEntries);
    expect(recs.length).toBeGreaterThanOrEqual(2);
    expect(recs.some((r) => r.sosProtocolId === "sos-screen-off")).toBe(true);
    expect(recs.some((r) => r.academyModuleId === "mod-tantrums-hitting")).toBe(
      true
    );
  });

  it("recupera revisiones incompletas e inactividad de varios días sin rachas punitivas ni culpa", () => {
    const pausedState: FamilyState = {
      ...INITIAL_FAMILY_STATE,
      journalEntries: [
        {
          ...INITIAL_FAMILY_STATE.journalEntries[0],
          createdAt: "2026-12-20T10:00:00.000Z",
        },
      ],
    };

    const recovery = buildCompassionateRecovery(
      pausedState,
      new Date("2026-12-31T10:00:00.000Z")
    );

    expect(recovery.hasPendingWork).toBe(true);
    expect(recovery.daysSinceLastJournal).toBe(11);
    expect(recovery.gentleMessage).toMatch(/cero culpa|rachas rotas/i);
    expect(recovery.incompleteReview?.remainingCount).toBeGreaterThan(0);
    expect(recovery.nextAcademyModule?.route).toBe("/academia");
  });
});
