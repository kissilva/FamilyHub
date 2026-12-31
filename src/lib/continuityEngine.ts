import { SOS_PROTOCOLS } from "@/data/auditedFamilyProtocols";
import { ACADEMY_MODULES } from "@/data/familyAcademy";
import { PURPOSEFUL_PLAY_BANK } from "@/data/skillPlaybooks";
import type { DeviceTarget, FamilyState, JournalEntry } from "@/types/family";

export type DurationBucket = 5 | 10 | 15;

export interface ContinuityBlock {
  id: string;
  durationMin: DurationBucket;
  title: string;
  subtitle: string;
  route: string;
  deviceTarget: DeviceTarget;
  tag: string;
}

export interface DeviceContinuityPlan {
  currentDevice: "iphone" | "mac";
  otherDeviceLabel: "Mac" | "iPhone";
  continueNow: [ContinuityBlock, ContinuityBlock, ContinuityBlock];
  savedForOtherDevice: ContinuityBlock[];
}

export interface JournalPatternRecommendation {
  id: string;
  patternLabel: string;
  evidenceSummary: string;
  sosProtocolId: string;
  sosTitle: string;
  academyModuleId: string;
  academyTitle: string;
  routeSos: string;
  routeAcademy: string;
}

export interface CompassionateRecoveryState {
  hasPendingWork: boolean;
  daysSinceLastJournal: number | null;
  gentleMessage: string;
  incompleteReview?: {
    quarterLabel: string;
    remainingCount: number;
    totalCount: number;
    route: string;
  };
  nextAcademyModule?: {
    id: string;
    title: string;
    estimatedMinutes: number;
    route: string;
  };
}

export function buildDeviceContinuityPlan(
  state: FamilyState,
  currentDevice: "iphone" | "mac"
): DeviceContinuityPlan {
  const completedModules = new Set(
    state.academyProgress?.completedModuleIds ?? []
  );
  const nextModule =
    ACADEMY_MODULES.find((m) => !completedModules.has(m.id)) ??
    ACADEMY_MODULES[0];

  const playChecks = state.familyPlay.skillPlaybookChecks ?? {};
  const nextPlay =
    PURPOSEFUL_PLAY_BANK.find((p) => !playChecks[p.id]) ??
    PURPOSEFUL_PLAY_BANK[0];

  const latestReview = state.quarterlyReviews[0];
  const pendingReviewCount = latestReview
    ? latestReview.items.filter((i) => !i.completed).length
    : 0;

  const iphoneBlocks: [ContinuityBlock, ContinuityBlock, ContinuityBlock] = [
    {
      id: "cont-iphone-5",
      durationMin: 5,
      title: "SOS 15s y Matriz de Batallas",
      subtitle: "Guiones rápidos 1-Tap para crisis y transiciones hoy.",
      route: "/rutinas?tab=protocolos",
      deviceTarget: "iphone",
      tag: "Acción 1-Tap",
    },
    {
      id: "cont-iphone-10",
      durationMin: 10,
      title: nextPlay.title,
      subtitle: `Juego sin pantallas (${nextPlay.durationMin} min) · ${nextPlay.skillDeveloped}.`,
      route: "/plan?tab=habilidades",
      deviceTarget: "iphone",
      tag: "Juego hoy",
    },
    {
      id: "cont-iphone-15",
      durationMin: 15,
      title: "Bitácora rápida y Ruta Hijos",
      subtitle: "Registra 1 evento del día o escucha canciones/podcasts en movimiento.",
      route: "/bitacora",
      deviceTarget: "iphone",
      tag: "En movimiento",
    },
  ];

  const macBlocks: [ContinuityBlock, ContinuityBlock, ContinuityBlock] = [
    {
      id: "cont-mac-5",
      durationMin: 5,
      title: "Analizar patrones de Bitácora",
      subtitle: `${state.journalEntries.length} registro(s) listos para detectar detonantes y avances.`,
      route: "/bitacora",
      deviceTarget: "mac",
      tag: "Reflexión",
    },
    {
      id: "cont-mac-10",
      durationMin: 10,
      title: `Estudio: ${nextModule.title}`,
      subtitle: `Guía profunda 24–36m + simulador interactivo (${nextModule.estimatedMinutes} min).`,
      route: "/academia",
      deviceTarget: "mac",
      tag: "Academia",
    },
    {
      id: "cont-mac-15",
      durationMin: 15,
      title:
        pendingReviewCount > 0
          ? `Retomar Revisión ${latestReview?.quarterLabel ?? "Trimestral"}`
          : "Manual Vivo y Planeación del Hogar",
      subtitle:
        pendingReviewCount > 0
          ? `${pendingReviewCount} punto(s) abiertos para revisar en pareja sin prisa.`
          : "Ajusta acuerdos familiares, compras y agenda compartida.",
      route: pendingReviewCount > 0 ? "/revision" : "/hogar",
      deviceTarget: "mac",
      tag: "Planeación",
    },
  ];

  if (currentDevice === "iphone") {
    return {
      currentDevice: "iphone",
      otherDeviceLabel: "Mac",
      continueNow: iphoneBlocks,
      savedForOtherDevice: [macBlocks[1], macBlocks[2]],
    };
  }

  return {
    currentDevice: "mac",
    otherDeviceLabel: "iPhone",
    continueNow: macBlocks,
    savedForOtherDevice: [iphoneBlocks[0], iphoneBlocks[1]],
  };
}

function findSosTitle(id: string): string {
  return SOS_PROTOCOLS.find((p) => p.id === id)?.title ?? id;
}

function findModuleTitle(id: string): string {
  return ACADEMY_MODULES.find((m) => m.id === id)?.title ?? id;
}

export function detectJournalRecommendations(
  entries: JournalEntry[]
): JournalPatternRecommendation[] {
  if (!entries.length) return [];
  const recommendations: JournalPatternRecommendation[] = [];

  const screenEvents = entries.filter(
    (e) =>
      Boolean(e.screenTimeCheck) ||
      e.tags.some((t) => /celular|pantalla/i.test(t))
  );
  if (screenEvents.length > 0) {
    recommendations.push({
      id: "rec-pattern-screens",
      patternLabel: `Celular / pantallas detectado en ${screenEvents.length} registro(s)`,
      evidenceSummary:
        "Reforzar canasta de celulares y transiciones con juego sin pantallas.",
      sosProtocolId: "sos-screen-off",
      sosTitle: findSosTitle("sos-screen-off"),
      academyModuleId: "mod-language-play-lab",
      academyTitle: findModuleTitle("mod-language-play-lab"),
      routeSos: "/rutinas?tab=protocolos",
      routeAcademy: "/academia",
    });
  }

  const tantrumOrTransitionEvents = entries.filter(
    (e) =>
      e.category === "rabieta_regulacion" ||
      e.tags.some((t) => /transicion|rabieta|golpe/i.test(t))
  );
  if (tantrumOrTransitionEvents.length > 0) {
    recommendations.push({
      id: "rec-pattern-regulation",
      patternLabel: `Regulación y transiciones en ${tantrumOrTransitionEvents.length} registro(s)`,
      evidenceSummary:
        "Anticipar 2 min antes y practicar co-regulación sin sermones en pico emocional.",
      sosProtocolId: "sos-hard-transitions",
      sosTitle: findSosTitle("sos-hard-transitions"),
      academyModuleId: "mod-tantrums-hitting",
      academyTitle: findModuleTitle("mod-tantrums-hitting"),
      routeSos: "/rutinas?tab=protocolos",
      routeAcademy: "/academia",
    });
  }

  const familyEvents = entries.filter(
    (e) =>
      e.category === "conflicto_familiar" || e.context === "Familia Extensa"
  );
  if (familyEvents.length > 0) {
    recommendations.push({
      id: "rec-pattern-extended",
      patternLabel: `Límites con familia extensa en ${familyEvents.length} registro(s)`,
      evidenceSummary:
        "Usar guion breve en frente unido y rincón de descompresión de 5 minutos.",
      sosProtocolId: "sos-december-holidays",
      sosTitle: findSosTitle("sos-december-holidays"),
      academyModuleId: "mod-outings-holidays",
      academyTitle: findModuleTitle("mod-outings-holidays"),
      routeSos: "/rutinas?tab=protocolos",
      routeAcademy: "/academia",
    });
  }

  const petEvents = entries.filter(
    (e) => e.category === "bienestar_animal" || e.context === "Mascotas"
  );
  if (petEvents.length > 0 && recommendations.length < 3) {
    recommendations.push({
      id: "rec-pattern-pets",
      patternLabel: `Convivencia con mascotas en ${petEvents.length} registro(s)`,
      evidenceSummary:
        "Proteger cama santuario de Mara y reforzar señales de calma con Arya/Micaela.",
      sosProtocolId: "sos-dog-warning",
      sosTitle: findSosTitle("sos-dog-warning"),
      academyModuleId: "mod-pets-coexistence",
      academyTitle: findModuleTitle("mod-pets-coexistence"),
      routeSos: "/rutinas?tab=protocolos",
      routeAcademy: "/academia",
    });
  }

  return recommendations.slice(0, 3);
}

export function buildCompassionateRecovery(
  state: FamilyState,
  now: Date = new Date()
): CompassionateRecoveryState {
  const latestReview = state.quarterlyReviews[0];
  const remainingReviewItems = latestReview
    ? latestReview.items.filter((i) => !i.completed).length
    : 0;

  const completedModules = new Set(
    state.academyProgress?.completedModuleIds ?? []
  );
  const nextMod = ACADEMY_MODULES.find((m) => !completedModules.has(m.id));

  const latestJournalMs = state.journalEntries.reduce((max, entry) => {
    const ms = Date.parse(entry.createdAt);
    return Number.isFinite(ms) && ms > max ? ms : max;
  }, 0);

  const daysSinceLastJournal =
    latestJournalMs > 0
      ? Math.max(0, Math.floor((now.getTime() - latestJournalMs) / 86_400_000))
      : null;

  let gentleMessage =
    "Retoma a tu ritmo desde el último punto guardado; cada paso cuenta y nunca pierdes tu avance.";
  if (daysSinceLastJournal !== null && daysSinceLastJournal >= 3) {
    gentleMessage = `Llevan ${daysSinceLastJournal} días en pausa — cero culpa ni rachas rotas. Un bloque de 5 minutos hoy es suficiente para reconectar.`;
  } else if (remainingReviewItems > 0) {
    gentleMessage = `Tu Revisión ${latestReview?.quarterLabel ?? "Trimestral"} te espera exactamente donde la dejaste, sin penalizaciones.`;
  }

  return {
    hasPendingWork: remainingReviewItems > 0 || Boolean(nextMod),
    daysSinceLastJournal,
    gentleMessage,
    incompleteReview:
      latestReview && remainingReviewItems > 0
        ? {
            quarterLabel: latestReview.quarterLabel,
            remainingCount: remainingReviewItems,
            totalCount: latestReview.items.length,
            route: "/revision",
          }
        : undefined,
    nextAcademyModule: nextMod
      ? {
          id: nextMod.id,
          title: nextMod.title,
          estimatedMinutes: nextMod.estimatedMinutes,
          route: "/academia",
        }
      : undefined,
  };
}
