import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import {
  mergeLocalAndCloudFamilyState,
  normalizeFamilyState,
} from "@/lib/storage";
import type { FamilyState } from "@/types/family";

function collectFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "test") continue;
      out.push(...collectFiles(full));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      out.push(full);
    }
  }
  return out;
}

describe("Persistencia offline-first, migración y resolución de conflictos", () => {
  it("tolera estados parciales o legacy sin campos opcionales y nunca crashea", () => {
    const legacyPartial: Partial<FamilyState> = {
      familyName: "Familia Legacy",
      activeParent: "Viviana",
      // sin homeOps, emergencyContacts, academyProgress, familyPlay ni syncMeta
    };

    const normalized = normalizeFamilyState(legacyPartial);
    expect(normalized.familyName).toBe("Familia Legacy");
    expect(normalized.activeParent).toBe("Viviana");
    expect(normalized.emergencyContacts?.length).toBeGreaterThanOrEqual(3);
    expect(normalized.homeOps?.chores.length).toBeGreaterThan(0);
    expect(normalized.academyProgress?.completedModuleIds).toEqual([]);
    expect(normalized.pets.length).toBe(3);
  });

  it("preserva healthRecords de mascotas y fusiona vacunas PAI nuevas sin sobrescribir aplicadas", () => {
    const partialWithPetRecord: Partial<FamilyState> = {
      pets: [
        {
          ...INITIAL_FAMILY_STATE.pets[0],
          clinicalTimeline: [], // aunque venga vacío, no debe destruir healthRecords ni timeline base
          healthRecords: [
            ...INITIAL_FAMILY_STATE.pets[0].healthRecords,
            {
              id: "custom-mara-weight",
              petId: "pet-mara",
              type: "weight",
              date: "2026-12-30",
              title: "Control peso diciembre",
              value: "25.8 kg",
            },
          ],
        },
      ],
      children: [
        {
          ...INITIAL_FAMILY_STATE.children[0],
          healthProfile: {
            ...INITIAL_FAMILY_STATE.children[0].healthProfile!,
            vaccines: [
              {
                id: "pai-18m-1",
                ageStage: "18 meses",
                name: "DPT 1er refuerzo + Polio VIP refuerzo + Fiebre Amarilla",
                protectsAgainst: "Difteria, tos ferina, tétanos, polio y fiebre amarilla",
                applied: true,
                appliedDate: "2026-08-02",
                notes: "Aplicada en EPS",
              },
            ],
          },
        },
      ],
    };

    const normalized = normalizeFamilyState(partialWithPetRecord);
    const mara = normalized.pets.find((p) => p.id === "pet-mara")!;
    expect(mara.healthRecords.some((r) => r.id === "custom-mara-weight")).toBe(true);
    expect(mara.clinicalTimeline.length).toBeGreaterThan(0);

    const mariana = normalized.children.find((c) => c.id === "child-mariana")!;
    const vac18 = mariana.healthProfile?.vaccines.find((v) => v.id === "pai-18m-1");
    expect(vac18?.applied).toBe(true);
    expect(vac18?.appliedDate).toBe("2026-08-02");
    // También conserva el resto de vacunas del esquema PAI base
    expect(mariana.healthProfile?.vaccines.length).toBeGreaterThanOrEqual(10);
  });

  it("resuelve conflictos local vs. nube sin perder Bitácora, Manual Vivo ni Bienestar Animal", () => {
    const localState: FamilyState = {
      ...INITIAL_FAMILY_STATE,
      activeParent: "Andrés",
      syncMeta: { revision: 5, updatedAt: "2026-12-31T14:00:00.000Z" },
      journalEntries: [
        ...INITIAL_FAMILY_STATE.journalEntries,
        {
          id: "j-local-offline",
          createdAt: "2026-12-31T13:50:00.000Z",
          author: "Andrés",
          context: "Mariana",
          category: "hito_autonomia",
          title: "Registro offline de Andrés",
          description: "Mariana recogió sus bloques sola.",
          parentalCalmLevel: 5,
          tags: ["autonomia"],
        },
      ],
      manualSections: INITIAL_FAMILY_STATE.manualSections.map((s) =>
        s.slug === "tecnologia"
          ? {
              ...s,
              contentMarkdown: "Acuerdo tecnología editado más tarde por Andrés",
              updatedAt: "2026-12-31T13:55:00.000Z",
              updatedBy: "Andrés",
            }
          : s
      ),
      pets: INITIAL_FAMILY_STATE.pets.map((p) =>
        p.id === "pet-mara"
          ? {
              ...p,
              clinicalTimeline: [
                {
                  id: "tl-mara-local-new",
                  petId: "pet-mara",
                  date: "2026-12-31",
                  type: "vet_visit",
                  title: "Valoración neurológica local",
                  summary: "Sin pérdida urinaria, continuar tapetes.",
                },
                ...p.clinicalTimeline,
              ],
            }
          : p
      ),
    };

    const cloudState: FamilyState = {
      ...INITIAL_FAMILY_STATE,
      activeParent: "Viviana",
      syncMeta: { revision: 4, updatedAt: "2026-12-31T13:45:00.000Z" },
      journalEntries: [
        ...INITIAL_FAMILY_STATE.journalEntries,
        {
          id: "j-cloud-vivi",
          createdAt: "2026-12-31T13:40:00.000Z",
          author: "Viviana",
          context: "Pareja/Yo",
          category: "pareja",
          title: "Registro en nube de Viviana",
          description: "Buen cierre semanal sin pantallas.",
          parentalCalmLevel: 4,
          tags: ["pareja"],
        },
      ],
      manualSections: INITIAL_FAMILY_STATE.manualSections.map((s) =>
        s.slug === "disciplina"
          ? {
              ...s,
              contentMarkdown: "Acuerdo disciplina editado más tarde por Viviana",
              updatedAt: "2026-12-31T13:59:00.000Z",
              updatedBy: "Viviana",
            }
          : s
      ),
      pets: INITIAL_FAMILY_STATE.pets.map((p) =>
        p.id === "pet-micaela"
          ? {
              ...p,
              pendingChecks: p.pendingChecks.map((c) =>
                c.id === "pc-mica-3"
                  ? { ...c, completed: true, answerNote: "Creatinina repetida OK" }
                  : c
              ),
            }
          : p
      ),
    };

    const merged = mergeLocalAndCloudFamilyState(localState, cloudState);

    // 1. Ambas entradas de Bitácora coexisten
    expect(merged.journalEntries.some((j) => j.id === "j-local-offline")).toBe(true);
    expect(merged.journalEntries.some((j) => j.id === "j-cloud-vivi")).toBe(true);

    // 2. En Manual Vivo gana el updatedAt más reciente por sección
    const tech = merged.manualSections.find((s) => s.slug === "tecnologia");
    const disc = merged.manualSections.find((s) => s.slug === "disciplina");
    expect(tech?.contentMarkdown).toContain("editado más tarde por Andrés");
    expect(disc?.contentMarkdown).toContain("editado más tarde por Viviana");

    // 3. Bienestar Animal preserva el examen de Mara (local) y el pendiente de Micaela (nube)
    const mara = merged.pets.find((p) => p.id === "pet-mara")!;
    const mica = merged.pets.find((p) => p.id === "pet-micaela")!;
    expect(mara.clinicalTimeline.some((t) => t.id === "tl-mara-local-new")).toBe(true);
    expect(
      mica.pendingChecks.find((c) => c.id === "pc-mica-3")?.answerNote
    ).toBe("Creatinina repetida OK");

    // 4. activeParent local nunca se sobrescribe por el otro dispositivo
    expect(merged.activeParent).toBe("Andrés");
  });

  it("nunca sobrescribe datos locales más recientes ante un estado remoto viejo o fallo de red (null)", () => {
    const newerLocal: FamilyState = {
      ...INITIAL_FAMILY_STATE,
      familyName: "Hogar Actualizado Local",
      syncMeta: { revision: 10, updatedAt: "2026-12-31T15:00:00.000Z" },
    };
    const staleRemote: Partial<FamilyState> = {
      familyName: "Nombre Viejo en Nube",
      syncMeta: { revision: 2, updatedAt: "2026-12-30T10:00:00.000Z" },
    };

    const afterStale = mergeLocalAndCloudFamilyState(newerLocal, staleRemote);
    expect(afterStale.familyName).toBe("Hogar Actualizado Local");

    const afterNull = mergeLocalAndCloudFamilyState(newerLocal, null);
    expect(afterNull.familyName).toBe("Hogar Actualizado Local");
  });

  it("garantiza por contrato estático que nunca se escribe en el esquema mastery", () => {
    const srcFiles = collectFiles(path.resolve(process.cwd(), "src"));
    const apiFiles = collectFiles(path.resolve(process.cwd(), "api"));
    const allFiles = [...srcFiles, ...apiFiles];

    const forbiddenMasteryWrites = [
      /\.schema\(\s*["']mastery["']\s*\)[\s\S]{0,160}\.(insert|update|upsert|delete|rpc)\s*\(/,
      /mastery\.parenting_reading_view[\s\S]{0,80}(insert|update|upsert|delete)/i,
    ];

    let foundReadOnlyMastery = false;
    for (const file of allFiles) {
      const content = fs.readFileSync(file, "utf8");
      if (content.includes('.schema("mastery")')) {
        foundReadOnlyMastery = true;
      }
      for (const rule of forbiddenMasteryWrites) {
        expect(
          rule.test(content),
          `Escritura prohibida en esquema mastery detectada en ${file}`
        ).toBe(false);
      }
    }
    expect(foundReadOnlyMastery).toBe(true);
  });
});
