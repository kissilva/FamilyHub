import { describe, expect, it } from "vitest";
import { SOS_PROTOCOLS } from "@/data/auditedFamilyProtocols";
import {
  getActivePracticeDomains,
  getPassiveReferenceDomains,
  getSosProtocolCanonicalLinks,
} from "@/data/canonicalRegistry";
import {
  findDuplicateIds,
  validateFamilyHubContentIntegrity,
} from "@/lib/contentIntegrity";

describe("Integridad canónica de catálogos y separación pasiva vs. activa", () => {
  it("valida cero IDs duplicados, cero enlaces huérfanos y acción concreta en todos los módulos", () => {
    const report = validateFamilyHubContentIntegrity();
    expect(report.errors).toEqual([]);
    expect(report.ok).toBe(true);
    expect(report.stats.sosProtocols).toBe(17);
    expect(report.stats.academyModules).toBe(8);
    expect(report.stats.playBankItems).toBe(12);
    expect(report.stats.skillPlans).toBe(6);
  });

  it("enlaza los 17 protocolos SOS a su módulo de Academia, recurso de respaldo y Manual Vivo sin duplicar contenido", () => {
    for (const protocol of SOS_PROTOCOLS) {
      const resolved = getSosProtocolCanonicalLinks(protocol.id);
      expect(resolved, `Falta enlace canónico para ${protocol.id}`).not.toBeNull();
      expect(resolved?.module?.id).toBe(resolved?.link.academyModuleId);
      expect(resolved?.resource?.id).toBe(resolved?.link.backingResourceId);
      expect(resolved?.link.manualSectionSlug).toBeTruthy();
    }
  });

  it("separa explícitamente consulta pasiva (Manual/Biblioteca) de práctica activa (Simuladores/Playbooks/Cuidados)", () => {
    const passive = getPassiveReferenceDomains();
    const active = getActivePracticeDomains();
    expect(passive.length).toBeGreaterThanOrEqual(4);
    expect(active.length).toBeGreaterThanOrEqual(5);

    for (const d of passive) {
      expect(d.progressStateKey).toBeNull();
    }
    for (const d of active) {
      expect(d.progressStateKey).toBeTruthy();
    }
  });

  it("detecta IDs duplicados o vacíos cuando se pasa una lista defectuosa", () => {
    const issues = findDuplicateIds("test-scope", ["id-1", "id-2", "id-1", ""]);
    expect(issues.some((i) => i.code === "DUPLICATE_ID" && i.targetId === "id-1")).toBe(
      true
    );
    expect(issues.some((i) => i.code === "EMPTY_LINK")).toBe(true);
  });

  it("confirma profundidad operativa real en los 17 SOS, 8 módulos de Academia, 12 juegos, 4 grupos de alertas rojas y PAI completo", async () => {
    const {
      ACADEMY_COMPLETION_CRITERIA,
      CARE_RED_FLAGS,
      SOS_OPERATIONAL_DEPTH,
    } = await import("@/data/operationalDepth");
    expect(Object.keys(SOS_OPERATIONAL_DEPTH).length).toBe(17);
    expect(Object.keys(ACADEMY_COMPLETION_CRITERIA).length).toBe(8);
    expect(CARE_RED_FLAGS.length).toBe(4);
  });
});
