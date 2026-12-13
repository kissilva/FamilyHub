import { ChildProfile, PetProfile } from "@/types/family";
import { getPregnancyWeekInfo, PregnancyWeekInfo } from "@/data/pregnancyWeeks";

export interface ExactAgeInfo {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalDays: number;
  formattedShort: string;
  formattedFull: string;
  stageLabel: string;
  monthlyFocus: string[];
}

export interface PregnancyCountdownInfo {
  mode: "countdown" | "postpartum";
  daysRemaining: number;
  gestationalWeeks: number;
  gestationalDays: number;
  progressPercent: number;
  trimester: 1 | 2 | 3;
  formattedStatus: string;
  stageLabel: string;
  monthlyFocus: string[];
  weekInfo?: PregnancyWeekInfo;
  postpartumAge?: ExactAgeInfo;
}

function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function calculateExactAge(birthDateIso: string, referenceDate = new Date()): ExactAgeInfo {
  const birth = parseISODate(birthDateIso);
  const now = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const diffMs = now.getTime() - birth.getTime();
  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  years = Math.max(0, years);
  months = Math.max(0, months);
  days = Math.max(0, days);

  const totalMonths = years * 12 + months;

  let formattedShort = "";
  if (years === 0 && months === 0) {
    formattedShort = `${days} ${days === 1 ? "día" : "días"}`;
  } else if (years === 0) {
    formattedShort = `${months}m ${days}d`;
  } else {
    formattedShort = `${years}a ${months}m ${days}d`;
  }

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "año" : "años"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mes" : "meses"}`);
  if (days > 0 || parts.length === 0) parts.push(`${days} ${days === 1 ? "día" : "días"}`);
  const formattedFull = parts.join(", ");

  const { stageLabel, monthlyFocus } = getChildStageGuidance(totalMonths);

  return {
    years,
    months,
    days,
    totalMonths,
    totalDays,
    formattedShort,
    formattedFull,
    stageLabel,
    monthlyFocus,
  };
}

export function getChildStageGuidance(totalMonths: number): {
  stageLabel: string;
  monthlyFocus: string[];
} {
  if (totalMonths < 3) {
    return {
      stageLabel: "Cuarto trimestre / Recién nacido (0–3m)",
      monthlyFocus: [
        "Sueño seguro (boca arriba, superficie firme, sin objetos sueltos — AAP).",
        "Respuesta sensible al llanto para construir apego seguro y regulación.",
        "Proteger el descanso de Viviana y Andrés por turnos definidos.",
      ],
    };
  }
  if (totalMonths < 12) {
    return {
      stageLabel: "Lactante explorador (3–12m)",
      monthlyFocus: [
        "Juego libre en el suelo y exploración motora segura.",
        "Alimentación complementaria perceptiva desde los 6m (OMS).",
        "Cero pantallas recreativas (<18m, AAP/OMS).",
      ],
    };
  }
  if (totalMonths < 18) {
    return {
      stageLabel: "Primeros pasos y autonomía inicial (12–18m)",
      monthlyFocus: [
        "Entorno preparado ('sí' seguro) para explorar sin decir 'no' todo el día.",
        "Nombrar emociones simples y modelar calma frente a la frustración.",
        "Supervisión activa 100% en interacciones con Mara, Arya y Micaela.",
      ],
    };
  }
  if (totalMonths < 24) {
    return {
      stageLabel: "Explosión del lenguaje y autoafirmación (18–24m)",
      monthlyFocus: [
        "Ofrecer 2 opciones acotadas para fomentar autonomía sin lucha de poder.",
        "Co-regulación ante rabietas: cerebro prefrontal aún en desarrollo temprano.",
        "Nombrar partes del cuerpo con nombres anatómicos reales y respetar el 'no' corporal.",
      ],
    };
  }
  if (totalMonths < 36) {
    return {
      stageLabel: "Primera infancia — Autonomía y límites claros (2–3 años)",
      monthlyFocus: [
        "Rutinas visuales predecibles y anticipación de transiciones (5 min antes).",
        "Consecuencias lógicas inmediatas y reparación después de recuperar la calma.",
        "Preparación gradual y realista para el vínculo con su hermano/a menor.",
      ],
    };
  }
  return {
    stageLabel: "Preescolar — Empatía y juego simbólico (3+ años)",
    monthlyFocus: [
      "Practicar resolución de conflictos con guiones cortos y validación emocional.",
      "Acuerdos claros de pantallas (máx. 1h/día de contenido de alta calidad con acompañamiento — AAP).",
      "Autonomía en hábitos diarios (vestirse, recoger, cuidado respetuoso de mascotas).",
    ],
  };
}

export function calculateSecondBabyStatus(
  child: ChildProfile,
  referenceDate = new Date()
): PregnancyCountdownInfo {
  if (child.status === "born" && child.birthDate) {
    const postpartumAge = calculateExactAge(child.birthDate, referenceDate);
    return {
      mode: "postpartum",
      daysRemaining: 0,
      gestationalWeeks: 40,
      gestationalDays: 0,
      progressPercent: 100,
      trimester: 3,
      formattedStatus: postpartumAge.formattedFull,
      stageLabel: postpartumAge.stageLabel,
      monthlyFocus: postpartumAge.monthlyFocus,
      postpartumAge,
    };
  }

  const dueIso = child.dueDate || "2027-04-15";
  const due = parseISODate(dueIso);
  const now = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const diffDays = Math.round((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    const postpartumAge = calculateExactAge(dueIso, referenceDate);
    return {
      mode: "postpartum",
      daysRemaining: 0,
      gestationalWeeks: 40,
      gestationalDays: 0,
      progressPercent: 100,
      trimester: 3,
      formattedStatus: `Llegó la FPP (${postpartumAge.formattedShort})`,
      stageLabel: "Transición a posparto — actualiza fecha real de nacimiento",
      monthlyFocus: [
        "Registrar fecha real de nacimiento para activar seguimiento exacto.",
        "Priorizar descanso, lactancia/alimentación y red de apoyo con límites claros.",
        "Mantener ritual exclusivo de 15 min diarios con Mariana.",
      ],
      weekInfo: getPregnancyWeekInfo(40),
      postpartumAge,
    };
  }

  // Embarazo estándar = 280 días (40 semanas)
  const elapsedDays = Math.max(0, Math.min(280, 280 - diffDays));
  const gestationalWeeks = Math.floor(elapsedDays / 7);
  const gestationalDays = elapsedDays % 7;
  const progressPercent = Math.max(2, Math.min(100, Math.round((elapsedDays / 280) * 100)));
  const trimester: 1 | 2 | 3 =
    gestationalWeeks < 14 ? 1 : gestationalWeeks < 28 ? 2 : 3;

  const focusByTrimester: Record<1 | 2 | 3, string[]> = {
    1: [
      "Cuidar energía y descanso de Viviana; redistribuir cargas domésticas con Andrés.",
      "Controles prenatales y suplementación según indicación médica.",
      "Mantener estabilidad de rutinas de Mariana sin sobrecargar de cambios.",
    ],
    2: [
      "Introducir cuentos sobre llegada del bebé sin prometer que 'siempre jugarán juntos'.",
      "Acondicionar zonas seguras para Mara, Arya y Micaela antes de cambios de muebles.",
      "Revisar acuerdos de visitas posparto con familia extensa.",
    ],
    3: [
      "Simular sonidos/rutinas del bebé para desensibilizar gradualmente a Mara, Arya y Micaela.",
      "Definir plan de cuidado de Mariana durante el parto y logística de comidas posparto.",
      "Revisar señales de parto y tener lista la red de apoyo acordada.",
    ],
  };

  return {
    mode: "countdown",
    daysRemaining: diffDays,
    gestationalWeeks,
    gestationalDays,
    progressPercent,
    trimester,
    formattedStatus: `Faltan ${diffDays} días · Sem ${gestationalWeeks}+${gestationalDays}`,
    stageLabel: `Gestación — Trimestre ${trimester}`,
    monthlyFocus: focusByTrimester[trimester],
    weekInfo: getPregnancyWeekInfo(gestationalWeeks),
  };
}

export function calculatePetExactAge(
  birthDateIso: string,
  referenceDate = new Date()
): { years: number; months: number; formatted: string } {
  const birth = parseISODate(birthDateIso);
  const now = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  if (now.getDate() < birth.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  years = Math.max(0, years);
  months = Math.max(0, months);

  const formatted =
    months > 0 ? `${years}a ${months}m` : `${years} ${years === 1 ? "año" : "años"}`;
  return { years, months, formatted };
}

export function getPetMonthlyFocus(pet: PetProfile): string {
  const highPriority = pet.activeAlerts?.find((a) => a.priority === "high");
  if (highPriority) {
    return `${highPriority.title}: ${highPriority.summary}`;
  }
  if (pet.isSenior) {
    return "Monitorear movilidad posterior, dolor articular y signos hepáticos; ofrecer tapetes antideslizantes y descanso intocable.";
  }
  if (pet.species === "cat") {
    return "Vigilar soporte renal preventivo (hidratación/control de creatinina) y movilidad tras cirugía de ligamentos en pata trasera derecha.";
  }
  return "Trabajar regulación emocional frente a miedo/guardia, paseos sin tirones y seguimiento dermatológico preventivo.";
}
