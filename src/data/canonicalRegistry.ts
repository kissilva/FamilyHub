import { SOS_PROTOCOLS } from "@/data/auditedFamilyProtocols";
import { ACADEMY_MODULES } from "@/data/familyAcademy";
import { PURPOSEFUL_PLAY_BANK } from "@/data/skillPlaybooks";
import type {
  AcademyModule,
  AcademyResource,
  ManualSectionSlug,
} from "@/types/family";

export type ContentInteractionMode = "passive_reference" | "active_practice";

export interface SosCanonicalLink {
  protocolId: string;
  academyModuleId: string;
  backingResourceId: string;
  manualSectionSlug: ManualSectionSlug;
  relatedPlayIds: string[];
  careRoute?: "/mascotas" | "/salud" | "/rutinas?tab=protocolos";
}

/**
 * Mapa canónico 1:1 para los 17 protocolos SOS sin duplicar contenido.
 * Preserva todos los IDs existentes y el progreso guardado del usuario.
 */
export const SOS_PROTOCOL_LINKS: Record<string, SosCanonicalLink> = {
  "sos-opposition-no": {
    protocolId: "sos-opposition-no",
    academyModuleId: "mod-opposition-no",
    backingResourceId: "res-opp-1",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-auto-lids-containers", "play-auto-sock-color-sort"],
  },
  "sos-hitting-biting": {
    protocolId: "sos-hitting-biting",
    academyModuleId: "mod-tantrums-hitting",
    backingResourceId: "res-tan-1",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-reg-blow-ball"],
  },
  "sos-intense-tantrum": {
    protocolId: "sos-intense-tantrum",
    academyModuleId: "mod-tantrums-hitting",
    backingResourceId: "res-tan-2",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-reg-breathing-plushie"],
  },
  "sos-clear-boundary": {
    protocolId: "sos-clear-boundary",
    academyModuleId: "mod-clear-boundaries-battles",
    backingResourceId: "res-bnd-1",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-auto-tape-rescue"],
  },
  "sos-december-holidays": {
    protocolId: "sos-december-holidays",
    academyModuleId: "mod-outings-holidays",
    backingResourceId: "res-hol-1",
    manualSectionSlug: "familia_extensa",
    relatedPlayIds: ["play-reg-sound-detective"],
    careRoute: "/mascotas",
  },
  "sos-bedtime-overstimulation": {
    protocolId: "sos-bedtime-overstimulation",
    academyModuleId: "mod-sleep-landing",
    backingResourceId: "res-slp-1",
    manualSectionSlug: "alimentacion_sueno",
    relatedPlayIds: ["play-reg-breathing-plushie"],
  },
  "sos-outings-public": {
    protocolId: "sos-outings-public",
    academyModuleId: "mod-outings-holidays",
    backingResourceId: "res-hol-2",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-lang-mystery-bag", "play-fine-clothespins"],
  },
  "sos-hard-transitions": {
    protocolId: "sos-hard-transitions",
    academyModuleId: "mod-outings-holidays",
    backingResourceId: "res-hol-2",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-reg-sound-detective"],
  },
  "sos-food-refusal": {
    protocolId: "sos-food-refusal",
    academyModuleId: "mod-feeding-ellyn-satter",
    backingResourceId: "res-food-1",
    manualSectionSlug: "alimentacion_sueno",
    relatedPlayIds: ["play-fine-spoon-transfer"],
  },
  "sos-videocall": {
    protocolId: "sos-videocall",
    academyModuleId: "mod-language-play-lab",
    backingResourceId: "res-lang-1",
    manualSectionSlug: "tecnologia",
    relatedPlayIds: ["play-lang-mystery-bag", "play-fine-threading"],
  },
  "sos-overstimulation": {
    protocolId: "sos-overstimulation",
    academyModuleId: "mod-outings-holidays",
    backingResourceId: "res-hol-1",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-reg-sound-detective"],
  },
  "sos-car-seat": {
    protocolId: "sos-car-seat",
    academyModuleId: "mod-clear-boundaries-battles",
    backingResourceId: "res-bnd-2",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-lang-echo-cup"],
  },
  "sos-hand-street": {
    protocolId: "sos-hand-street",
    academyModuleId: "mod-clear-boundaries-battles",
    backingResourceId: "res-bnd-1",
    manualSectionSlug: "prevencion_autonomia",
    relatedPlayIds: ["play-auto-tape-rescue"],
  },
  "sos-dog-warning": {
    protocolId: "sos-dog-warning",
    academyModuleId: "mod-pets-coexistence",
    backingResourceId: "res-pet-1",
    manualSectionSlug: "prevencion_autonomia",
    relatedPlayIds: ["play-reg-sound-detective"],
    careRoute: "/mascotas",
  },
  "sos-screen-off": {
    protocolId: "sos-screen-off",
    academyModuleId: "mod-language-play-lab",
    backingResourceId: "res-lang-2",
    manualSectionSlug: "tecnologia",
    relatedPlayIds: ["play-lang-photo-story"],
  },
  "sos-night-waking": {
    protocolId: "sos-night-waking",
    academyModuleId: "mod-sleep-landing",
    backingResourceId: "res-slp-2",
    manualSectionSlug: "alimentacion_sueno",
    relatedPlayIds: ["play-reg-breathing-plushie"],
  },
  "sos-dressing-rush": {
    protocolId: "sos-dressing-rush",
    academyModuleId: "mod-opposition-no",
    backingResourceId: "res-opp-2",
    manualSectionSlug: "disciplina",
    relatedPlayIds: ["play-auto-sock-color-sort"],
  },
};

export interface CanonicalDomainDescriptor {
  id: string;
  label: string;
  route: string;
  interactionMode: ContentInteractionMode;
  canonicalSource: string;
  /** Clave de progreso en FamilyState para práctica activa; null para consulta pasiva */
  progressStateKey: string | null;
}

/**
 * Separación explícita entre consulta pasiva (Manual Vivo / biblioteca / referencia)
 * y práctica activa completada (simuladores / protocolos / playbooks / checks clínicos).
 */
export const CANONICAL_DOMAIN_CATALOG: CanonicalDomainDescriptor[] = [
  {
    id: "domain-manual-vivo",
    label: "Manual Vivo de Acuerdos Familiares",
    route: "/manual",
    interactionMode: "passive_reference",
    canonicalSource: "src/data/initialData.ts#manualSections",
    progressStateKey: null,
  },
  {
    id: "domain-library-federated",
    label: "Biblioteca Familiar (Mastery Hub solo lectura)",
    route: "/plan?tab=biblioteca",
    interactionMode: "passive_reference",
    canonicalSource: "mastery.parenting_reading_view",
    progressStateKey: null,
  },
  {
    id: "domain-ruta-hijos-reference",
    label: "Ruta Hijos (Libros, Canciones, Podcasts y Medios)",
    route: "/plan?tab=ruta_hijos",
    interactionMode: "passive_reference",
    canonicalSource: "src/data/curatedResources.ts",
    progressStateKey: null,
  },
  {
    id: "domain-battle-matrix",
    label: "Matriz de Batallas (Regla de 3 segundos)",
    route: "/rutinas?tab=protocolos",
    interactionMode: "passive_reference",
    canonicalSource: "src/data/auditedFamilyProtocols.ts#BATTLE_MATRIX",
    progressStateKey: null,
  },
  {
    id: "domain-sos-practice",
    label: "Protocolos SOS 15s y Favoritos Aplicados",
    route: "/rutinas?tab=protocolos",
    interactionMode: "active_practice",
    canonicalSource: "src/data/auditedFamilyProtocols.ts#sosProtocols",
    progressStateKey: "academyProgress.favoriteSosScripts",
  },
  {
    id: "domain-academy-drills",
    label: "Academia 24–36m y Simuladores de Crisis",
    route: "/academia",
    interactionMode: "active_practice",
    canonicalSource: "src/data/familyAcademy.ts",
    progressStateKey: "academyProgress.completedDrillIds",
  },
  {
    id: "domain-skill-playbooks",
    label: "Habilidades y Laboratorio de Juego sin Pantallas",
    route: "/plan?tab=habilidades",
    interactionMode: "active_practice",
    canonicalSource: "src/data/skillPlaybooks.ts",
    progressStateKey: "familyPlay.skillPlaybookChecks",
  },
  {
    id: "domain-cuidados-pets",
    label: "Bienestar Animal (Pendientes Clínicos y Urgencias)",
    route: "/mascotas",
    interactionMode: "active_practice",
    canonicalSource: "src/data/initialData.ts#pets",
    progressStateKey: "pets[].pendingChecks",
  },
  {
    id: "domain-cuidados-pai",
    label: "Salud Pediátrica PAI Colombia y Crecimiento",
    route: "/salud",
    interactionMode: "active_practice",
    canonicalSource: "src/data/initialData.ts#children",
    progressStateKey: "children[].healthProfile.vaccines",
  },
];

export interface ResolvedSosLinks {
  link: SosCanonicalLink;
  module: AcademyModule | undefined;
  resource: AcademyResource | undefined;
}

export function getSosProtocolCanonicalLinks(
  protocolId: string
): ResolvedSosLinks | null {
  const link = SOS_PROTOCOL_LINKS[protocolId];
  if (!link) return null;
  const module = ACADEMY_MODULES.find((m) => m.id === link.academyModuleId);
  const resource = module?.resources.find(
    (r) => r.id === link.backingResourceId
  );
  return { link, module, resource };
}

export function getPassiveReferenceDomains(): CanonicalDomainDescriptor[] {
  return CANONICAL_DOMAIN_CATALOG.filter(
    (d) => d.interactionMode === "passive_reference"
  );
}

export function getActivePracticeDomains(): CanonicalDomainDescriptor[] {
  return CANONICAL_DOMAIN_CATALOG.filter(
    (d) => d.interactionMode === "active_practice"
  );
}

export function getAllCanonicalPlayIds(): Set<string> {
  return new Set(PURPOSEFUL_PLAY_BANK.map((p) => p.id));
}

export function getAllCanonicalSosIds(): Set<string> {
  return new Set(SOS_PROTOCOLS.map((p) => p.id));
}
