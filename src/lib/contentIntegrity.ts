import {
  BATTLE_MATRIX,
  MASTER_ROUTINES,
  SOS_PROTOCOLS,
} from "@/data/auditedFamilyProtocols";
import {
  CANONICAL_DOMAIN_CATALOG,
  SOS_PROTOCOL_LINKS,
} from "@/data/canonicalRegistry";
import {
  CANINE_CPR_PROTOCOL,
  COUPLE_QUARTERLY_QUESTIONS,
  EMOTIONAL_REGULATION_CHANNELS,
  KIDS_PODCASTS_BILINGUAL,
  KIDS_SONGS_LIST,
  NATURAL_CLEANING_RECIPES,
  PET_TRAVEL_EMERGENCY_KIT,
  SCREEN_ALERT_LIST,
  SCREEN_WHITELIST,
} from "@/data/curatedResources";
import {
  ACADEMY_AREAS,
  ACADEMY_HABIT_TRACKER_ITEMS,
  ACADEMY_MODULES,
  FAMILY_PHILOSOPHY_PRINCIPLES,
} from "@/data/familyAcademy";
import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import {
  PRACTICAL_SKILL_PLANS,
  PURPOSEFUL_PLAY_BANK,
  getPlayMicroTasks,
  getSkillMicroTasks,
} from "@/data/skillPlaybooks";
import {
  ACADEMY_COMPLETION_CRITERIA,
  CARE_RED_FLAGS,
  SOS_OPERATIONAL_DEPTH,
} from "@/data/operationalDepth";

export interface IntegrityIssue {
  code:
    | "DUPLICATE_ID"
    | "ORPHAN_LINK"
    | "MISSING_ACTION"
    | "EMPTY_LINK"
    | "INTERACTION_MODE_MISMATCH";
  scope: string;
  targetId: string;
  message: string;
}

export interface ContentIntegrityReport {
  ok: boolean;
  errors: IntegrityIssue[];
  stats: {
    sosProtocols: number;
    academyModules: number;
    playBankItems: number;
    skillPlans: number;
    passiveDomains: number;
    activeDomains: number;
  };
}

export function findDuplicateIds(
  scope: string,
  ids: string[]
): IntegrityIssue[] {
  const seen = new Set<string>();
  const issues: IntegrityIssue[] = [];
  for (const id of ids) {
    if (!id.trim()) {
      issues.push({
        code: "EMPTY_LINK",
        scope,
        targetId: "(empty)",
        message: `ID vacío detectado en ${scope}.`,
      });
      continue;
    }
    if (seen.has(id)) {
      issues.push({
        code: "DUPLICATE_ID",
        scope,
        targetId: id,
        message: `ID duplicado "${id}" en ${scope}.`,
      });
    }
    seen.add(id);
  }
  return issues;
}

export function validateFamilyHubContentIntegrity(): ContentIntegrityReport {
  const errors: IntegrityIssue[] = [];

  // 1. Verificar cero IDs duplicados por catálogo
  const idScopes: Array<[string, string[]]> = [
    ["SOS_PROTOCOLS", SOS_PROTOCOLS.map((p) => p.id)],
    ["MASTER_ROUTINES", MASTER_ROUTINES.map((r) => r.id)],
    [
      "BATTLE_MATRIX",
      [...BATTLE_MATRIX.nonNegotiables, ...BATTLE_MATRIX.unnecessaryBattles].map(
        (b) => b.id
      ),
    ],
    ["ACADEMY_AREAS", ACADEMY_AREAS.map((a) => a.id)],
    ["ACADEMY_MODULES", ACADEMY_MODULES.map((m) => m.id)],
    [
      "ACADEMY_MODULES.resources",
      ACADEMY_MODULES.flatMap((m) => m.resources.map((r) => r.id)),
    ],
    [
      "ACADEMY_MODULES.scenarioDrills",
      ACADEMY_MODULES.map((m) => m.scenarioDrill.id),
    ],
    ["FAMILY_PHILOSOPHY_PRINCIPLES", FAMILY_PHILOSOPHY_PRINCIPLES.map((p) => p.id)],
    ["ACADEMY_HABIT_TRACKER_ITEMS", ACADEMY_HABIT_TRACKER_ITEMS.map((h) => h.id)],
    ["PRACTICAL_SKILL_PLANS", PRACTICAL_SKILL_PLANS.map((s) => s.id)],
    ["PURPOSEFUL_PLAY_BANK", PURPOSEFUL_PLAY_BANK.map((p) => p.id)],
    [
      "curatedResources.media",
      [
        ...KIDS_SONGS_LIST.map((s) => s.id),
        ...KIDS_PODCASTS_BILINGUAL.map((p) => p.id),
        ...EMOTIONAL_REGULATION_CHANNELS.map((c) => c.id),
        ...SCREEN_WHITELIST.map((w) => w.id),
        ...SCREEN_ALERT_LIST.map((a) => a.id),
        ...PET_TRAVEL_EMERGENCY_KIT.map((k) => k.id),
        ...COUPLE_QUARTERLY_QUESTIONS.map((q) => q.id),
        ...NATURAL_CLEANING_RECIPES.map((r) => r.id),
      ],
    ],
    ["manualSections", INITIAL_FAMILY_STATE.manualSections.map((m) => m.slug)],
    ["pets", INITIAL_FAMILY_STATE.pets.map((p) => p.id)],
    ["children", INITIAL_FAMILY_STATE.children.map((c) => c.id)],
    [
      "emergencyContacts",
      (INITIAL_FAMILY_STATE.emergencyContacts ?? []).map((e) => e.id),
    ],
    ["CANONICAL_DOMAIN_CATALOG", CANONICAL_DOMAIN_CATALOG.map((d) => d.id)],
  ];

  for (const [scope, ids] of idScopes) {
    errors.push(...findDuplicateIds(scope, ids));
  }

  // Conjuntos canónicos de referencia
  const sosIdSet = new Set(SOS_PROTOCOLS.map((p) => p.id));
  const moduleById = new Map(ACADEMY_MODULES.map((m) => [m.id, m]));
  const playIdSet = new Set(PURPOSEFUL_PLAY_BANK.map((p) => p.id));
  const manualSlugSet = new Set(
    INITIAL_FAMILY_STATE.manualSections.map((m) => m.slug)
  );

  // 2. Validar enlaces canónicos de cada protocolo SOS (cero huérfanos y cero acciones vacías)
  for (const protocol of SOS_PROTOCOLS) {
    if (
      !protocol.immediatePhysicalAction.trim() ||
      !protocol.exactScript.trim() ||
      !protocol.planB.trim() ||
      !protocol.preventionForTomorrow.trim() ||
      !protocol.source.trim()
    ) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "sosProtocols",
        targetId: protocol.id,
        message: `Protocolo SOS "${protocol.id}" tiene campos obligatorios vacíos.`,
      });
    }

    const link = SOS_PROTOCOL_LINKS[protocol.id];
    if (!link) {
      errors.push({
        code: "ORPHAN_LINK",
        scope: "SOS_PROTOCOL_LINKS",
        targetId: protocol.id,
        message: `Protocolo SOS "${protocol.id}" no tiene enlace canónico en SOS_PROTOCOL_LINKS.`,
      });
      continue;
    }

    const mod = moduleById.get(link.academyModuleId);
    if (!mod) {
      errors.push({
        code: "ORPHAN_LINK",
        scope: "SOS_PROTOCOL_LINKS.academyModuleId",
        targetId: `${protocol.id} -> ${link.academyModuleId}`,
        message: `Módulo de Academia "${link.academyModuleId}" no existe.`,
      });
    } else if (!mod.resources.some((r) => r.id === link.backingResourceId)) {
      errors.push({
        code: "ORPHAN_LINK",
        scope: "SOS_PROTOCOL_LINKS.backingResourceId",
        targetId: `${protocol.id} -> ${link.backingResourceId}`,
        message: `Recurso de respaldo "${link.backingResourceId}" no existe en módulo "${mod.id}".`,
      });
    }

    if (!manualSlugSet.has(link.manualSectionSlug)) {
      errors.push({
        code: "ORPHAN_LINK",
        scope: "SOS_PROTOCOL_LINKS.manualSectionSlug",
        targetId: `${protocol.id} -> ${link.manualSectionSlug}`,
        message: `Sección de Manual Vivo "${link.manualSectionSlug}" no existe.`,
      });
    }

    for (const playId of link.relatedPlayIds) {
      if (!playIdSet.has(playId)) {
        errors.push({
          code: "ORPHAN_LINK",
          scope: "SOS_PROTOCOL_LINKS.relatedPlayIds",
          targetId: `${protocol.id} -> ${playId}`,
          message: `Juego relacionado "${playId}" no existe en PURPOSEFUL_PLAY_BANK.`,
        });
      }
    }
  }

  // 3. Validar cada módulo de Academia (cero links huérfanos y acción concreta obligatoria)
  for (const mod of ACADEMY_MODULES) {
    if (mod.linkedSosProtocolIds.length === 0) {
      errors.push({
        code: "EMPTY_LINK",
        scope: "FAMILY_ACADEMY_MODULES.linkedSosProtocolIds",
        targetId: mod.id,
        message: `Módulo "${mod.id}" no enlaza ningún protocolo SOS.`,
      });
    }
    for (const sosId of mod.linkedSosProtocolIds) {
      if (!sosIdSet.has(sosId)) {
        errors.push({
          code: "ORPHAN_LINK",
          scope: "FAMILY_ACADEMY_MODULES.linkedSosProtocolIds",
          targetId: `${mod.id} -> ${sosId}`,
          message: `Protocolo SOS "${sosId}" referenciado en "${mod.id}" no existe.`,
        });
      }
    }
    for (const playId of mod.linkedPlayIds) {
      if (!playIdSet.has(playId)) {
        errors.push({
          code: "ORPHAN_LINK",
          scope: "FAMILY_ACADEMY_MODULES.linkedPlayIds",
          targetId: `${mod.id} -> ${playId}`,
          message: `Juego "${playId}" referenciado en "${mod.id}" no existe.`,
        });
      }
    }
    if (
      !mod.deepGuide.whatIsHappening.trim() ||
      !mod.deepGuide.stepByStepPlaybook.before.trim() ||
      !mod.deepGuide.stepByStepPlaybook.during.trim() ||
      !mod.deepGuide.stepByStepPlaybook.after.trim() ||
      !mod.scenarioDrill.sosScriptToSave.trim()
    ) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "FAMILY_ACADEMY_MODULES",
        targetId: mod.id,
        message: `Módulo "${mod.id}" carece de guía paso a paso o guion accionable.`,
      });
    }
    const recommendedCount = mod.scenarioDrill.options.filter(
      (o) => o.isRecommended
    ).length;
    if (mod.scenarioDrill.options.length < 3 || recommendedCount !== 1) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "FAMILY_ACADEMY_MODULES.scenarioDrill",
        targetId: mod.scenarioDrill.id,
        message: `Simulador "${mod.scenarioDrill.id}" debe tener >=3 opciones y exactamente 1 recomendada.`,
      });
    }
    for (const res of mod.resources) {
      if (!res.activeTask.trim()) {
        errors.push({
          code: "MISSING_ACTION",
          scope: "FAMILY_ACADEMY_MODULES.resources",
          targetId: res.id,
          message: `Recurso "${res.id}" no define activeTask.`,
        });
      }
    }
  }

  // 4. Validar separación estricta entre consulta pasiva y práctica activa
  for (const domain of CANONICAL_DOMAIN_CATALOG) {
    if (!domain.route.trim()) {
      errors.push({
        code: "EMPTY_LINK",
        scope: "CANONICAL_DOMAIN_CATALOG",
        targetId: domain.id,
        message: `Dominio "${domain.id}" tiene ruta vacía.`,
      });
    }
    if (
      domain.interactionMode === "passive_reference" &&
      domain.progressStateKey !== null
    ) {
      errors.push({
        code: "INTERACTION_MODE_MISMATCH",
        scope: "CANONICAL_DOMAIN_CATALOG",
        targetId: domain.id,
        message: `Dominio pasivo "${domain.id}" no debe tener progressStateKey.`,
      });
    }
    if (
      domain.interactionMode === "active_practice" &&
      !domain.progressStateKey
    ) {
      errors.push({
        code: "INTERACTION_MODE_MISMATCH",
        scope: "CANONICAL_DOMAIN_CATALOG",
        targetId: domain.id,
        message: `Dominio de práctica activa "${domain.id}" debe declarar progressStateKey.`,
      });
    }
  }

  // 5. Validar profundidad operativa real (sin relleno ni solo resúmenes)
  for (const protocol of SOS_PROTOCOLS) {
    const depth = SOS_OPERATIONAL_DEPTH[protocol.id];
    if (
      !depth ||
      !depth.whatNotToSayOrDo.trim() ||
      !depth.regulationStep.trim() ||
      !depth.reparativeClosing.trim()
    ) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "SOS_OPERATIONAL_DEPTH",
        targetId: protocol.id,
        message: `Protocolo SOS "${protocol.id}" carece de qué NO decir/hacer, regulación o cierre reparador.`,
      });
    }
  }

  for (const mod of ACADEMY_MODULES) {
    const criteria = ACADEMY_COMPLETION_CRITERIA[mod.id];
    if (!criteria || criteria.length < 3 || criteria.some((c) => !c.trim())) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "ACADEMY_COMPLETION_CRITERIA",
        targetId: mod.id,
        message: `Módulo "${mod.id}" debe definir al menos 3 criterios verificables.`,
      });
    }
  }

  for (const play of PURPOSEFUL_PLAY_BANK) {
    if (getPlayMicroTasks(play).some((t) => !t.trim())) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "PURPOSEFUL_PLAY_BANK.microTasks",
        targetId: play.id,
        message: `Juego "${play.id}" carece de micro-tareas accionables.`,
      });
    }
  }

  for (const skill of PRACTICAL_SKILL_PLANS) {
    if (getSkillMicroTasks(skill).some((t) => !t.trim())) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "PRACTICAL_SKILL_PLANS.microTasks",
        targetId: skill.id,
        message: `Plan "${skill.id}" carece de micro-tareas accionables.`,
      });
    }
  }

  for (const requiredGroup of ["pediatric", "mara", "arya", "micaela"] as const) {
    const found = CARE_RED_FLAGS.find((g) => g.id === requiredGroup);
    if (!found || found.signals.length < 3) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "CARE_RED_FLAGS",
        targetId: requiredGroup,
        message: `Faltan señales de alerta roja verificables para "${requiredGroup}".`,
      });
    }
  }

  for (const child of INITIAL_FAMILY_STATE.children) {
    if ((child.healthProfile?.vaccines.length ?? 0) < 10) {
      errors.push({
        code: "MISSING_ACTION",
        scope: "children.healthProfile.vaccines",
        targetId: child.id,
        message: `Esquema PAI incompleto (<10 hitos) para "${child.id}".`,
      });
    }
  }

  // 6. Validar que los pasos de emergencia veterinaria no estén vacíos
  if (CANINE_CPR_PROTOCOL.length === 0) {
    errors.push({
      code: "MISSING_ACTION",
      scope: "CANINE_CPR_PROTOCOL",
      targetId: "vet-emergency",
      message: "Protocolo de urgencia veterinaria vacío.",
    });
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      sosProtocols: SOS_PROTOCOLS.length,
      academyModules: ACADEMY_MODULES.length,
      playBankItems: PURPOSEFUL_PLAY_BANK.length,
      skillPlans: PRACTICAL_SKILL_PLANS.length,
      passiveDomains: CANONICAL_DOMAIN_CATALOG.filter(
        (d) => d.interactionMode === "passive_reference"
      ).length,
      activeDomains: CANONICAL_DOMAIN_CATALOG.filter(
        (d) => d.interactionMode === "active_practice"
      ).length,
    },
  };
}
