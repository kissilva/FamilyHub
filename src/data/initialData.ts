import { FamilyState } from "@/types/family";
import {
  INITIAL_FAMILY_LIBRARY,
  INITIAL_FLEXIBLE_ROUTINES,
  INITIAL_MARIANA_STIMULATION,
  INITIAL_PET_TRAINING,
} from "./notionContent";
import { INITIAL_HOME_OPS_STATE } from "./curatedResources";

export const INITIAL_FAMILY_STATE: FamilyState = {
  familyName: "Núcleo Familiar",
  parents: ["Andrés", "Viviana"],
  activeParent: "Andrés",
  children: [
    {
      id: "child-mariana",
      name: "Mariana",
      nickname: "Mari",
      birthDate: "2025-01-29",
      status: "born",
      avatarEmoji: "🌻",
      notes: "Curiosa, en plena etapa de lenguaje, autonomía y exploración motora.",
      healthProfile: {
        bloodType: "Por confirmar",
        epsOrInsurance: "EPS / Prepagada (completar)",
        pediatrician: "Pediatra de cabecera (completar)",
        emergencyNotes: "Sin alergias graves documentadas aún. Actualizar con carné físico.",
        allergies: [],
        vaccines: [
          {
            id: "pai-rn-bcg",
            ageStage: "Recién nacido",
            name: "BCG + Hepatitis B (dosis RN)",
            protectsAgainst: "Tuberculosis meníngea y Hepatitis B",
            applied: true,
            appliedDate: "2025-01-29",
          },
          {
            id: "pai-2m",
            ageStage: "2 meses",
            name: "Pentavalente 1ª + Polio VIP 1ª + Rotavirus 1ª + Neumococo 1ª",
            protectsAgainst: "Difteria, tétanos, tos ferina, Hib, Hep B, polio, rotavirus, neumococo",
            applied: true,
          },
          {
            id: "pai-4m",
            ageStage: "4 meses",
            name: "Pentavalente 2ª + Polio VIP 2ª + Rotavirus 2ª + Neumococo 2ª",
            protectsAgainst: "Esquema primario 4 meses PAI Colombia",
            applied: true,
          },
          {
            id: "pai-6m",
            ageStage: "6 meses",
            name: "Pentavalente 3ª + Polio VIP 3ª + Influenza estacional 1ª",
            protectsAgainst: "Esquema primario 6 meses + influenza",
            applied: true,
          },
          {
            id: "pai-7m",
            ageStage: "7 meses",
            name: "Influenza estacional 2ª dosis",
            protectsAgainst: "Influenza estacional",
            applied: true,
          },
          {
            id: "pai-12m",
            ageStage: "12 meses",
            name: "Triple Viral (SRP) 1ª + Varicela 1ª + Neumococo refuerzo + Hepatitis A",
            protectsAgainst: "Sarampión, rubéola, paperas, varicela, neumococo, hepatitis A",
            applied: true,
          },
          {
            id: "pai-18m-1",
            ageStage: "18 meses",
            name: "DPT 1er refuerzo + Polio VIP refuerzo + Fiebre Amarilla",
            protectsAgainst: "Difteria, tos ferina, tétanos, polio y fiebre amarilla",
            applied: false,
            notes: "Confirmar fecha exacta en carné físico PAI.",
          },
          {
            id: "pai-18m-2",
            ageStage: "18 meses",
            name: "Triple Viral (SRP) refuerzo (esquema actualizado PAI Colombia)",
            protectsAgainst: "Sarampión, rubéola y paperas",
            applied: false,
          },
          {
            id: "pai-24m",
            ageStage: "Anual (2 años)",
            name: "Influenza estacional anual",
            protectsAgainst: "Influenza estacional",
            applied: false,
          },
          {
            id: "pai-5a",
            ageStage: "5 años",
            name: "DPT 2º refuerzo + Polio refuerzo + Varicela refuerzo",
            protectsAgainst: "Refuerzos escolares PAI Colombia",
            applied: false,
          },
        ],
        growthLogs: [
          {
            id: "gr-mariana-1",
            date: "2026-07-29",
            ageLabel: "18 meses",
            notes: "Registro inicial de ejemplo — actualiza con los datos reales del último control pediátrico (peso, talla y perímetro cefálico).",
          },
        ],
      },
    },
    {
      id: "child-segundo-bebe",
      name: "Segundo Bebé",
      nickname: "Bebé en camino",
      dueDate: "2027-04-15",
      status: "expecting",
      avatarEmoji: "🌙",
      notes: "Fecha probable de parto configurable desde el tablero. Cambiar a 'Ya nació' al llegar.",
      healthProfile: {
        bloodType: "Por definir al nacer",
        epsOrInsurance: "EPS / Prepagada",
        pediatrician: "Pediatra de cabecera",
        allergies: [],
        vaccines: [
          {
            id: "pai-b2-rn",
            ageStage: "Recién nacido",
            name: "BCG + Hepatitis B (dosis RN)",
            protectsAgainst: "Tuberculosis meníngea y Hepatitis B",
            applied: false,
            notes: "Confirmar esquema vigente en carné físico PAI Colombia.",
          },
          {
            id: "pai-b2-2m",
            ageStage: "2 meses",
            name: "Pentavalente 1ª + Polio VIP 1ª + Rotavirus 1ª + Neumococo 1ª",
            protectsAgainst: "Esquema primario 2 meses PAI Colombia",
            applied: false,
          },
          {
            id: "pai-b2-4m",
            ageStage: "4 meses",
            name: "Pentavalente 2ª + Polio VIP 2ª + Rotavirus 2ª + Neumococo 2ª",
            protectsAgainst: "Esquema primario 4 meses PAI Colombia",
            applied: false,
          },
          {
            id: "pai-b2-6m",
            ageStage: "6 meses",
            name: "Pentavalente 3ª + Polio VIP 3ª + Influenza estacional 1ª",
            protectsAgainst: "Esquema primario 6 meses + influenza",
            applied: false,
          },
          {
            id: "pai-b2-7m",
            ageStage: "7 meses",
            name: "Influenza estacional 2ª dosis",
            protectsAgainst: "Influenza estacional",
            applied: false,
          },
          {
            id: "pai-b2-12m",
            ageStage: "12 meses",
            name: "Triple Viral (SRP) 1ª + Varicela 1ª + Neumococo refuerzo + Hepatitis A",
            protectsAgainst: "Sarampión, rubéola, paperas, varicela, neumococo, hepatitis A",
            applied: false,
          },
          {
            id: "pai-b2-18m-1",
            ageStage: "18 meses",
            name: "DPT 1er refuerzo + Polio VIP refuerzo + Fiebre Amarilla",
            protectsAgainst: "Difteria, tos ferina, tétanos, polio y fiebre amarilla",
            applied: false,
          },
          {
            id: "pai-b2-18m-2",
            ageStage: "18 meses",
            name: "Triple Viral (SRP) refuerzo (confirmar carné PAI)",
            protectsAgainst: "Sarampión, rubéola y paperas",
            applied: false,
          },
          {
            id: "pai-b2-24m",
            ageStage: "Anual (2 años)",
            name: "Influenza estacional anual",
            protectsAgainst: "Influenza estacional",
            applied: false,
          },
          {
            id: "pai-b2-5a",
            ageStage: "5 años",
            name: "DPT 2º refuerzo + Polio refuerzo + Varicela refuerzo",
            protectsAgainst: "Refuerzos escolares PAI Colombia",
            applied: false,
          },
        ],
        growthLogs: [],
      },
    },
  ],
  pets: [
    {
      id: "pet-mara",
      name: "Mara",
      species: "dog",
      sex: "Hembra",
      sterilized: "si",
      birthDate: "2012-09-01",
      approximateAgeYears: 14,
      birthYearEstimate: 2012,
      isSenior: true,
      weightKg: 26,
      weightDisplay: "26 kg (histórico 29 kg en 2024)",
      breedOrType: "Canina · Hembra · Esterilizada (Senior)",
      temperament:
        "Dulce, tranquila y noble. Requiere descansos sin interrupciones, superficies con agarre y cuidado suave por su edad y condición osteoarticular/neurológica.",
      childSafetyNotes:
        "Prioridad máxima: zona de descanso 100% intocable para Mariana, tapetes antideslizantes en recorridos y cero presión sobre caderas, lomo o cola.",
      activeAlerts: [
        {
          id: "mara-alert-neuro",
          category: "Neurológico / Movilidad posterior",
          title: "Valoración neurológica/ortopédica pronta (Dic 2026)",
          priority: "high",
          dateLabel: "Dic 2026 · Prioridad Alta",
          summary:
            "Posible lesión antigua sacrococcígea/cola, deslizamientos en patas traseras, caderas que ceden ocasionalmente, cola baja con movimiento limitado y deterioro leve en control fecal por urgencia (micción normal).",
          actionRequired:
            "Agendar valoración neurológica/ortopédica pronta, instalar tapetes antideslizantes y vigilar signos de urgencia (pérdida de control urinario, imposibilidad de levantarse o dolor agudo en cola/lomo).",
          urgentBanner: true,
        },
        {
          id: "mara-alert-hepatic",
          category: "Hepático crónico",
          title: "Nódulos hepáticos, adrenal izq. aumentada y albúmina baja",
          priority: "high",
          dateLabel: "Seguimiento 2019–2026",
          summary:
            "Múltiples nódulos intraparenquimatosos (0,6–2,4 cm en eco ago 2024), glándula adrenal izquierda aumentada (3,82 cm), enzimas hepáticas elevadas persistentes (ALT bajó de 669 U/L en feb 2024 a 385,2 UI/L en jun 2026; FA bajó de 640,98 UI/L a 152,6 UI/L) y albúmina baja (19,3 g/L en jun 2026).",
          actionRequired:
            "Confirmar protocolo hepatoprotector vigente, control de albúmina y nueva ecografía de seguimiento.",
        },
        {
          id: "mara-alert-osteo",
          category: "Osteoarticular",
          title: "Artrosis bilateral coxofemoral (más marcada en derecha)",
          priority: "medium",
          dateLabel: "Rx Jun 2025",
          summary:
            "Ligera artrosis bilateral coxofemoral (más marcada en cadera derecha) documentada en radiografía de junio de 2025.",
          actionRequired:
            "Mantener peso controlado (26 kg), evitar saltos/escaleras y revisar manejo analgésico/condroprotector.",
        },
        {
          id: "mara-alert-oral",
          category: "Oncológico / Oral",
          title: "Masa oral reseccionada con borde comprometido",
          priority: "medium",
          dateLabel: "Ene 2025",
          summary:
            "Fibroma odontogénico periférico con metaplasia ósea (4×2,8×2,5 cm) reseccionado en enero 2025 con borde comprometido.",
          actionRequired:
            "Inspeccionar encía/cavidad oral periódicamente y confirmar seguimiento odontológico/oncológico por riesgo de recurrencia local.",
        },
      ],
      clinicalTimeline: [
        {
          id: "tl-mara-8",
          petId: "pet-mara",
          date: "2026-06-16",
          type: "lab",
          title: "Perfil bioquímico hepático y proteínas",
          summary:
            "Descenso parcial de enzimas hepáticas respecto a 2024, pero con hipoalbuminemia y proteínas plasmáticas bajas.",
          keyMetrics: [
            "ALT 385,2 UI/L",
            "FA 152,6 UI/L",
            "Albúmina baja 19,3 g/L",
            "Proteínas plasmáticas 51,5 g/L",
          ],
        },
        {
          id: "tl-mara-7",
          petId: "pet-mara",
          date: "2025-06-12",
          type: "imaging",
          title: "Rx cadera y columna lumbosacra",
          summary:
            "Ligera artrosis coxofemoral bilateral, más marcada en articulación derecha.",
          keyMetrics: ["Artrosis coxofemoral bilateral (D > I)"],
          weightAtDate: "26 kg",
        },
        {
          id: "tl-mara-6",
          petId: "pet-mara",
          date: "2025-01-16",
          type: "histopathology",
          title: "Histopatología masa oral (4×2,8×2,5 cm)",
          summary:
            "Fibroma odontogénico periférico con metaplasia ósea. Reporte indica borde comprometido (vigilar recurrencia).",
          keyMetrics: ["4×2,8×2,5 cm", "Borde comprometido"],
        },
        {
          id: "tl-mara-5",
          petId: "pet-mara",
          date: "2024-08-31",
          type: "imaging",
          title: "Ecografía abdominal completa",
          summary:
            "Múltiples nódulos hepáticos intraparenquimatosos (0,6–2,4 cm), glándula adrenal izquierda aumentada (3,82 cm), sedimento biliar y vesical leve.",
          keyMetrics: [
            "Nódulos hepáticos 0,6–2,4 cm",
            "Adrenal izq. 3,82 cm",
            "Sedimento biliar y vesical leve",
          ],
          weightAtDate: "29 kg",
        },
        {
          id: "tl-mara-4",
          petId: "pet-mara",
          date: "2024-04-13",
          type: "lab",
          title: "Laboratorio de control hepático",
          summary:
            "Elevación marcada de fosfatasa alcalina y ALT persistente alta, con globulinas elevadas.",
          keyMetrics: [
            "ALT 643 U/L",
            "FA 640,98 UI/L",
            "Globulinas 53,48 g/L",
          ],
        },
        {
          id: "tl-mara-3",
          petId: "pet-mara",
          date: "2024-02-05",
          type: "lab",
          title: "Laboratorio bioquímico y electroforesis/proteínas",
          summary: "Pico de ALT (669 U/L), FA elevada e hipergamaglobulinemia.",
          keyMetrics: [
            "ALT 669 U/L",
            "FA 302,44 UI/L",
            "Hipergamaglobulinemia",
          ],
        },
        {
          id: "tl-mara-2",
          petId: "pet-mara",
          date: "2023-03-31",
          type: "imaging",
          title: "Ecografía abdominal",
          summary:
            "Cambios sugestivos de colangiohepatitis/hepatitis crónica, sin presencia de nódulos en esa fecha.",
          keyMetrics: ["Colangiohepatitis/hepatitis crónica", "Sin nódulos"],
        },
        {
          id: "tl-mara-1",
          petId: "pet-mara",
          date: "2019-08-03",
          type: "lab",
          title: "Laboratorio basal de referencia",
          summary:
            "Elevación temprana de ALT con creatinina y albúmina en rango conservado.",
          keyMetrics: [
            "ALT 568 U/L",
            "Creatinina 125,4 µmol/L",
            "Albúmina 38 g/L",
          ],
        },
      ],
      pendingChecks: [
        {
          id: "pc-mara-1",
          petId: "pet-mara",
          prompt: "Tratamiento hepático actual y medicamentos.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mara-2",
          petId: "pet-mara",
          prompt: "Última ecografía abdominal y evolución de los nódulos.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mara-3",
          petId: "pet-mara",
          prompt: "Confirmar si se realizó biopsia o citología hepática.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mara-4",
          petId: "pet-mara",
          prompt: "Seguimiento de la masa oral (borde comprometido).",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mara-5",
          petId: "pet-mara",
          prompt: "Tratamiento actual para la artrosis.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mara-6",
          petId: "pet-mara",
          prompt: "Fecha exacta de inicio de los problemas de cola y patas posteriores.",
          completed: false,
          answerNote: "",
        },
      ],
      coexistenceProtocol: {
        summary:
          "Proteger su movilidad posterior, articulaciones y umbral de tolerancia al dolor frente a Mariana y la llegada del Segundo Bebé.",
        points: [
          {
            title: "Pasillos y zonas sin resbalones",
            detail:
              "Colocar tapetes antideslizantes en los recorridos habituales de Mara para evitar deslizamientos de patas traseras y caídas.",
          },
          {
            title: "Cama santuario 100% intocable",
            detail:
              "Mariana nunca se acerca a Mara mientras duerme o está acostada; el dolor en cadera, lomo o cola reduce la tolerancia táctil.",
          },
          {
            title: "Contacto cero en zona posterior y boca",
            detail:
              "Enseñar a Mariana a saludar con un beso al aire o caricia muy breve en el pecho/hombro solo si Mara se acerca voluntariamente y con adulto a 30 cm.",
          },
          {
            title: "Salidas frecuentes sin apuro",
            detail:
              "Ofrecer salidas cortas más frecuentes por la urgencia fecal leve, sin regaños si ocurre algún accidente en casa.",
          },
        ],
      },
      healthRecords: [
        {
          id: "rec-mara-1",
          petId: "pet-mara",
          type: "weight",
          date: "2025-06-12",
          title: "Peso en control radiográfico (baja saludable desde 29 kg)",
          value: "26 kg",
          notes: "En agosto 2024 pesaba 29 kg. Mantener peso estable para proteger caderas.",
        },
      ],
      seniorPainChecklist: [
        {
          id: "pain-1",
          label: "Deslizamientos de patas traseras o caderas que ceden",
          description: "Patas posteriores se abren en pisos lisos o pierde estabilidad al girar.",
          checked: true,
          severity: "high",
        },
        {
          id: "pain-2",
          label: "Cola baja con movimiento limitado o sensibilidad sacrococcígea",
          description: "Evita levantar la cola o se molesta al tocar base de la cola/lomo.",
          checked: true,
          severity: "high",
        },
        {
          id: "pain-3",
          label: "Deterioro leve en control fecal por urgencia (micción normal)",
          description: "Necesita salir de inmediato o deja heces con poca anticipación.",
          checked: true,
          severity: "high",
        },
        {
          id: "pain-4",
          label: "Rigidez al levantarse tras dormir o dificultad con escaleras",
          description: "Signo compatible con artrosis coxofemoral bilateral (D > I).",
          checked: false,
          severity: "medium",
        },
        {
          id: "pain-5",
          label: "Menor tolerancia al contacto, jadeo en reposo o cambios de apetito",
          description: "Vigilar también cavidad oral (borde comprometido) y confort digestivo.",
          checked: false,
          severity: "high",
        },
      ],
    },
    {
      id: "pet-arya",
      name: "Arya",
      species: "dog",
      sex: "Hembra",
      sterilized: "pendiente_confirmar",
      birthDate: "2021-07-01",
      approximateAgeYears: 5,
      birthYearEstimate: 2021,
      isSenior: false,
      weightKg: 13.5,
      weightDisplay: "12–15 kg",
      breedOrType: "Canina · Hembra · Adulta",
      temperament:
        "Sensible a estímulos externos; presenta miedo, comportamiento de protección/guardia y tendencia a tirar de la correa en paseos.",
      childSafetyNotes:
        "Gestionar detonantes de miedo y protección antes de que escale. Desensibilizar progresivamente a sonidos, coche y rutinas del Segundo Bebé con refuerzo positivo.",
      activeAlerts: [
        {
          id: "arya-alert-behavior",
          category: "Conductual / Etología",
          title: "Miedo, protección/guardia y tirones de correa",
          priority: "high",
          dateLabel: "Foco activo",
          summary:
            "Presenta miedo, comportamiento de protección/guardia y tendencia a tirar de la correa en paseos. Clave trabajar regulación emocional, manejo de estímulos y desensibilización segura frente a Mariana y el Segundo Bebé.",
          actionRequired:
            "Usar arnés antitirón cómodo + paseos olfativos en horarios de baja estimulación, nunca castigar señales de miedo/guardia y anticipar preparación para el bebé.",
        },
        {
          id: "arya-alert-derm",
          category: "Dermatológico",
          title: "Antecedente de dermatofitosis y alopecia traumática (Ene 2025)",
          priority: "medium",
          dateLabel: "Ene 2025",
          summary:
            "Tricograma y raspado del 2025-01-07 compatible con dermatofitosis (esporas endotrix leves, KOH positivo) y alopecia traumática por prurito (40% puntas fracturadas). Importante confirmar resolución completa por convivencia con Mariana (zoonosis).",
          actionRequired:
            "Documentar tratamiento dermatológico recibido y confirmar alta clínica / ausencia de lesiones o rascado.",
        },
      ],
      clinicalTimeline: [
        {
          id: "tl-arya-2",
          petId: "pet-arya",
          date: "2025-01-07",
          type: "exam",
          title: "Tricograma y raspado cutáneo",
          summary:
            "Compatible con dermatofitosis (esporas endotrix leves, KOH positivo) y alopecia traumática por prurito (40% puntas fracturadas).",
          keyMetrics: [
            "Dermatofitosis (KOH positivo)",
            "Esporas endotrix leves",
            "40% puntas fracturadas",
          ],
        },
        {
          id: "tl-arya-1",
          petId: "pet-arya",
          date: "2025-01-07",
          type: "lab",
          title: "Perfil bioquímico general",
          summary:
            "Bilirrubina total levemente elevada; función hepática y renal dentro de parámetros normales.",
          keyMetrics: [
            "Bilirrubina total 5,59 µmol/L (leve ↑)",
            "ALT 36 U/L (normal)",
            "Creatinina 122,3 µmol/L (normal)",
          ],
        },
      ],
      pendingChecks: [
        {
          id: "pc-arya-1",
          petId: "pet-arya",
          prompt: "Confirmar resolución de dermatofitosis.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-arya-2",
          petId: "pet-arya",
          prompt: "Tratamiento dermatológico recibido.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-arya-3",
          petId: "pet-arya",
          prompt: "Confirmar estado de esterilización.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-arya-4",
          petId: "pet-arya",
          prompt: "Evolución de miedo y comportamiento de protección.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-arya-5",
          petId: "pet-arya",
          prompt: "Otros antecedentes médicos.",
          completed: false,
          answerNote: "",
        },
      ],
      coexistenceProtocol: {
        summary:
          "Reducir hipervigilancia, proteger recursos y trabajar desensibilización gradual frente a Mariana y el Segundo Bebé.",
        points: [
          {
            title: "Gestión de estímulos y guardia",
            detail:
              "Evitar acceso libre a ventanas/puertas que disparen ladrido de alerta y usar barreras visuales o ruido blanco cuando lleguen visitas.",
          },
          {
            title: "Paseos reguladores sin tirones",
            detail:
              "Usar arnés en Y con enganche frontal/correa de 2–3 m en zonas tranquilas para fomentar olfateo (baja cortisol) antes de practicar paseos con coche de bebé.",
          },
          {
            title: "Cero competencia por recursos",
            detail:
              "Comida, juguetes mordedores y premios de Arya siempre separados físicamente de Mariana para prevenir protección de recursos.",
          },
          {
            title: "Desensibilización al Segundo Bebé",
            detail:
              "Asociar sonidos de llanto suave, cuna y pañales con premios de alto valor y calma, sin forzar acercamientos si muestra señales de miedo.",
          },
        ],
      },
      healthRecords: [
        {
          id: "rec-arya-1",
          petId: "pet-arya",
          type: "weight",
          date: "2025-01-07",
          title: "Rango de peso registrado",
          value: "12–15 kg",
          notes: "Confirmar peso exacto en próxima consulta.",
        },
      ],
    },
    {
      id: "pet-micaela",
      name: "Micaela",
      species: "cat",
      sex: "Hembra",
      sterilized: "pendiente_confirmar",
      birthDate: "2020-07-01",
      approximateAgeYears: 6,
      birthYearEstimate: 2020,
      isSenior: false,
      weightKg: 4.3,
      weightDisplay: "Peso por confirmar en control",
      breedOrType: "Felina · Mestiza · Hembra",
      temperament:
        "Observadora e independiente; necesita control de su territorio, rutas de escape accesibles y ambiente tranquilo.",
      childSafetyNotes:
        "Asegurar rutas verticales con escalones intermedios (protegiendo su pata trasera derecha operada) y arenero/agua fuera del alcance de Mariana.",
      activeAlerts: [
        {
          id: "mica-alert-renal",
          category: "Renal y Hematológico",
          title: "Creatinina elevada, leucopenia/neutropenia e hiperproteinemia (Ene 2025)",
          priority: "high",
          dateLabel: "Lab Ene 2025",
          summary:
            "Lab 2025-01-07 mostró creatinina elevada (195,9 µmol/L / 2,22 mg/dL vs ref 0,61–1,97), ALT leve (85 U/L), leucopenia (4,0 × 10⁹/L), neutropenia (1,96 × 10⁹/L) e hiperproteinemia (82 g/L). En feb 2024 ya tenía leucopenia (5,23) con creatinina normal (107,39 µmol/L).",
          actionRequired:
            "Priorizar control de repetición de creatinina, urianálisis con densidad urinaria, UPC/SDMA o eco renal y revisar dieta húmeda / hidratación.",
        },
        {
          id: "mica-alert-ortho",
          category: "Ortopédico",
          title: "Antecedente de cirugía de ligamentos (pata trasera derecha)",
          priority: "medium",
          dateLabel: "Seguimiento continuo",
          summary:
            "Antecedente de cirugía de ligamentos en pata trasera derecha. Vigilar saltos, estabilidad al aterrizar y señales sutiles de dolor felino.",
          actionRequired:
            "Facilitar accesos escalonados a alturas seguras (sin saltos bruscos de gran impacto) y documentar fecha/detalle de la cirugía.",
        },
      ],
      clinicalTimeline: [
        {
          id: "tl-mica-3",
          petId: "pet-micaela",
          date: "2025-01-07",
          type: "lab",
          title: "Laboratorio renal, hepático y hemograma",
          summary:
            "Aumento significativo de creatinina respecto a 2024, ALT levemente alta, leucopenia con neutropenia e hiperproteinemia.",
          keyMetrics: [
            "Creatinina 195,9 µmol/L (2,22 mg/dL ↑)",
            "ALT 85 U/L (leve ↑)",
            "Leucocitos 4,0 × 10⁹/L ↓",
            "Neutrófilos 1,96 × 10⁹/L ↓",
            "Proteínas 82 g/L ↑",
          ],
        },
        {
          id: "tl-mica-2",
          petId: "pet-micaela",
          date: "2024-02-05",
          type: "lab",
          title: "Hemograma y química previa",
          summary:
            "Leucopenia leve ya presente, pero con función renal (creatinina) dentro de rango normal.",
          keyMetrics: [
            "Leucocitos 5,23 × 10⁹/L ↓",
            "Creatinina 107,39 µmol/L (normal)",
          ],
        },
        {
          id: "tl-mica-1",
          petId: "pet-micaela",
          date: "2023-01-01",
          type: "surgery",
          title: "Antecedente: Cirugía de ligamentos (pata trasera derecha)",
          summary:
            "Fecha exacta y detalle quirúrgico pendientes por documentar en checklist clínico. Vigilar saltos, estabilidad y signos de dolor.",
          keyMetrics: ["Pata trasera derecha", "Fecha exacta pendiente"],
        },
      ],
      pendingChecks: [
        {
          id: "pc-mica-1",
          petId: "pet-micaela",
          prompt: "Detalle y fecha exacta de cirugía de ligamentos en pata trasera derecha.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mica-2",
          petId: "pet-micaela",
          prompt: "Estado actual de movilidad y saltos.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mica-3",
          petId: "pet-micaela",
          prompt: "Repetición de creatinina posterior a enero de 2025.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mica-4",
          petId: "pet-micaela",
          prompt: "Urianálisis, densidad urinaria, UPC, SDMA o ecografía renal.",
          completed: false,
          answerNote: "",
        },
        {
          id: "pc-mica-5",
          petId: "pet-micaela",
          prompt: "Alimentación actual (clave para soporte renal preventivo).",
          completed: false,
          answerNote: "",
        },
      ],
      coexistenceProtocol: {
        summary:
          "Garantizar escape vertical amigable con sus articulaciones, hidratación constante y cero estrés territorial con los niños.",
        points: [
          {
            title: "Rutas verticales escalonadas (protección ortopédica)",
            detail:
              "Instalar repisas, bancos o rascadores con niveles intermedios para que Micaela escape de Mariana sin hacer saltos de alto impacto sobre su pata trasera derecha.",
          },
          {
            title: "Arenero y puntos de agua libres de niños",
            detail:
              "Mantener arenero tras barrera/puerta con paso felino y múltiples fuentes de agua fresca (clave para soporte renal preventivo).",
          },
          {
            title: "Interacción iniciada por Micaela",
            detail:
              "Nunca perseguirla ni cargarla a la fuerza. Enseñar a Mariana a observarla tranquila y respetar si mueve la cola o se retira.",
          },
          {
            title: "Preparación de cuartos del Segundo Bebé",
            detail:
              "Permitirle explorar muebles del bebé con calma y establecer desde antes si la cuna es zona restringida usando barreras suaves, sin sustos.",
          },
        ],
      },
      healthRecords: [
        {
          id: "rec-mica-1",
          petId: "pet-micaela",
          type: "vet_visit",
          date: "2025-01-07",
          title: "Control de laboratorio (renal y hematológico)",
          value: "Creatinina 2,22 mg/dL",
          notes: "Pendiente repetir creatinina y urianálisis completo.",
        },
      ],
    },
  ],
  journalEntries: [
    {
      id: "j-1",
      createdAt: "2026-12-06T18:40:00.000Z",
      author: "Andrés",
      context: "Mariana",
      category: "rabieta_regulacion",
      title: "Frustración al terminar el juego en el parque",
      description:
        "Mariana se tiró al suelo cuando dijimos que era hora de volver. Le di aviso 5 min antes, me agaché a su altura y ofrecí elegir entre caminar de la mano o ir en brazos. Tardó 4 minutos en regularse.",
      parentalCalmLevel: 4,
      screenTimeCheck: false,
      tags: ["transiciones", "co-regulacion", "opciones"],
    },
    {
      id: "j-2",
      createdAt: "2026-12-05T20:15:00.000Z",
      author: "Viviana",
      context: "Pareja/Yo",
      category: "autoevaluacion_parental",
      title: "Uso de celular durante la cena",
      description:
        "Me sorprendí revisando mensajes del trabajo mientras Mariana intentaba mostrarme su cuchara. Lo guardé en otra habitación y la cena fluyó mucho mejor.",
      parentalCalmLevel: 3,
      screenTimeCheck: true,
      tags: ["celular", "presencia", "autocuidado"],
    },
    {
      id: "j-3",
      createdAt: "2026-12-03T11:20:00.000Z",
      author: "Ambos",
      context: "Mascotas",
      category: "bienestar_animal",
      title: "Mariana respetó el descanso de Mara",
      description:
        "Recordamos el guion 'Mara está descansando, la saludamos con la mano de lejos'. Mariana sopló un beso y siguió jugando con sus bloques.",
      parentalCalmLevel: 5,
      screenTimeCheck: false,
      tags: ["mara", "convivencia-segura", "hito"],
    },
    {
      id: "j-4",
      createdAt: "2026-11-29T16:10:00.000Z",
      author: "Andrés",
      context: "Familia Extensa",
      category: "conflicto_familiar",
      title: "Comentario sobre darle dulces y celular en reunión",
      description:
        "Un familiar insistió en darle un dulce y ponerle videos para que 'se quedara quieta'. Usamos el guion acordado con calma sin discutir; funcionó bien aunque me generó tensión interna.",
      parentalCalmLevel: 3,
      screenTimeCheck: false,
      tags: ["limites", "familia-extensa", "pantallas"],
    },
  ],
  manualSections: [
    {
      id: "manual-philosophy",
      slug: "filosofia_valores",
      title: "Filosofía, Valores y Finanzas",
      subtitle: "Crianza humanista, respetuosa, firme, flexible y orientada a la autonomía (Andrés y Viviana).",
      updatedAt: "2026-12-09T10:00:00.000Z",
      updatedBy: "Ambos",
      contentMarkdown: `### Norte de nuestra familia
No buscamos hijos obedientes por miedo ni perfectos: buscamos personas con criterio propio que ante un problema piensen *"puedo hablar con mis papás; me van a escuchar y ayudar a encontrar una solución"*.

### Las 5 distinciones clave
- **Seguridad y confianza** sin caer en **sobreprotección** (evitar transmitir miedos heredados; no hacer por Mariana lo que ya puede intentar sola; exploración acompañada + autonomía progresiva con riesgos razonables).
- **Respeto por los demás** sin caer en **obediencia ciega**.
- **Independencia** sin caer en **abandono emocional**.
- **Disciplina y responsabilidad** sin caer en **autoritarismo**.
- **Espontaneidad y autenticidad** sin caer en **ausencia de límites**.

### Reeducación parental (Regla 100% dispuestos)
- No exigimos a nuestros hijos hábitos o habilidades que nosotros no estemos dispuestos a trabajar (celular, manejo de la frustración, alimentación real, finanzas claras y **conducción calmada sin responder a conductores agresivos**).
- **Educación y espiritualidad:** valores humanistas, libertad para que ellos decidan sobre religión al crecer, y combinación de formación académica sólida + desarrollo integral (sin medir su valor por las notas).

### Hábitos de pareja y conversaciones saludables
- **Cuidar la pareja:** 10 minutos diarios de conexión sin celular ni logística doméstica, check-in semanal de 15 min los domingos y una cita quincenal para no convertirnos solo en "socios de tareas".
- **Cuándo y cómo conversar temas difíciles:** Nunca en medio del agotamiento nocturno, con prisa ni delante de Mariana o terceros. Pactamos un momento tranquilo, hablamos en primera persona (*"yo necesito / me sentí..."*) y cerramos con un acuerdo concreto.

### Educación financiera y criterio frente al consumismo
- Tener dinero es un recurso, no determina el valor de una persona ni exige aparentar una vida que no se lleva.
- Enseñar progresivamente a diferenciar **necesidad, deseo, presión social y decisión inteligente**.`,
    },
    {
      id: "manual-tech",
      slug: "tecnologia",
      title: "Política Tecnológica (Niños y Adultos)",
      subtitle: "Evolutiva según madurez (OMS/AAP): reglas para niños y adultos por igual.",
      updatedAt: "2026-12-09T10:00:00.000Z",
      updatedBy: "Ambos",
      contentMarkdown: `### Política evolutiva por madurez (no solo por edad)
- **Menores de 2 años:** 0 pantallas recreativas (OMS 2019); la AAP admite únicamente videollamadas breves en vivo con familia cercana acompañados de un adulto.
- **De 2 a 4/5 años (cuando se decida introducir):** Máximo 1 hora al día y *cuanto menos mejor* (OMS 2019 / AAP), siempre contenido lento/educativo co-visualizado con un adulto.
- **Zonas libres de pantallas:** Comedor, habitaciones, 1 hora antes de dormir y nunca como regulador emocional.

### Distinguir los 4 usos de la tecnología
1. **Consumo:** videos, redes sociales, entretenimiento y videojuegos (el que más límites requiere).
2. **Creación:** dibujar, programar, editar, producir música o proyectos.
3. **Aprendizaje:** investigar, leer, practicar y resolver problemas.
4. **Comunicación:** mantener vínculos reales con familia y amigos.

### Reglas para Andrés y Viviana (Coherencia)
- **Canasta de celulares:** De 18:00 a 20:30 (cena y rutina nocturna), celulares en silencio fuera de la mesa.
- **Regla de transparencia:** Si debemos responder algo urgente, lo decimos en voz alta: *"Mamá/Papá necesita 2 minutos para responder un mensaje del trabajo y ya vuelvo contigo"*.`,
    },
    {
      id: "manual-food-sleep",
      slug: "alimentacion_sueno",
      title: "Alimentación y Sueño",
      subtitle: "Hábitos saludables reales sin horario militar ni culpa (Ellyn Satter / OMS).",
      updatedAt: "2026-12-09T10:00:00.000Z",
      updatedBy: "Viviana",
      contentMarkdown: `### Alimentación Saludable sin Fanatismo
- **Ambiente y preferencias saludables:** Agua como bebida habitual, exposición frecuente a frutas y verduras, y menor dependencia de gaseosas, embutidos y ultraprocesados.
- **División de responsabilidades:** Nosotros decidimos qué se ofrece, cuándo y dónde; Mariana decide si come y cuánto. Sin sobornos (*"si comes brócoli te doy postre"*) ni pantallas.
- **Flexibilidad sin culpa:** En celebraciones, viajes o salidas ocasionales disfrutamos sin demonizar alimentos ni sentir que saltarse una rutina es un fracaso.

### Higiene del Sueño, Habitación Compartida y Transición al Propio Cuarto
- Rutina predecible y flexible (20–30 min): baño tibio -> pijama -> cuento -> luz cálida -> canción.
- **Habitación compartida y dormir juntos:** Con el Segundo Bebé (recién nacido), priorizamos sueño seguro AAP (cuna/moisés firme y despejada en nuestra habitación al menos 6 meses; sin colecho en la misma cama con hermanos mayores ni mascotas).
- **Transición a su propio cuarto:** Cuando decidamos pasar a Mariana a su habitación/cama, lo haremos de forma gradual, con presencia tranquila y **al menos 2–3 meses antes del parto** (o bien después) para que nunca se sienta desplazada por el bebé.
- **Descanso parental:** Ninguno acumula más de 2 noches seguidas sin relevo pactado.`,
    },
    {
      id: "manual-discipline",
      slug: "disciplina",
      title: "Disciplina: Calma + Consecuencia Lógica + Reparación",
      subtitle: "Firmeza con empatía y «libertad con conciencia del contexto».",
      updatedAt: "2026-12-09T10:00:00.000Z",
      updatedBy: "Andrés",
      contentMarkdown: `### Las 7 Reglas Familiares Base
- Todos podemos equivocarnos y aprender reparando.
- Todos merecemos ser escuchados.
- Se puede sentir todo; no se puede hacer todo (las emociones no son malas, solo necesitan canal).
- No hay gritos ni castigos físicos.
- Todos somos responsables del orden y la limpieza.
- Decimos la verdad aunque dé miedo.
- La empatía es más importante que tener razón.

### Principio Base
- **Todas las emociones son válidas, pero no todas las conductas son aceptables** (pueden enojarse sin golpear; disentir sin faltar al respeto).
- **Cero castigo físico, miedo, vergüenza, humillación o retiro de afecto** (evidencia AAP/UNICEF).

### Libertad con conciencia del contexto (Lugares silenciosos)
- Correr y jugar es sano, pero una biblioteca, hospital, restaurante o sala de espera tiene normas de convivencia.
- No exigimos rigidez adulta durante 3 horas: **anticipamos sus necesidades**, explicamos el porqué de la norma, ofrecemos alternativas tranquilas y pausas de movimiento.

### Protocolo en 3 pasos
1. **Calma y límite físico seguro:** *"No te dejo pegar. Estoy aquí contigo hasta que pase la rabia."*
2. **Consecuencia lógica relacionada:** Si lanza un juguete, el juguete descansa un rato; no se quita el cuento de la noche.
3. **Reparación (y nuestra propia reparación):** Si un adulto pierde la calma y grita, repara explícitamente: *"Perdón por haber gritado. Me sentí abrumado, pero es mi responsabilidad mantener la calma."*`,
    },
    {
      id: "manual-body",
      slug: "prevencion_autonomia",
      title: "Prevención, Intimidad y Autonomía Corporal",
      subtitle: "Protección sin miedo ni vergüenza (OMS / OPS / UNICEF · Contexto Colombia).",
      updatedAt: "2026-12-09T10:00:00.000Z",
      updatedBy: "Ambos",
      contentMarkdown: `### Reglas de Protección Diaria
- **Responsabilidad adulta:** La responsabilidad de prevenir el abuso es **siempre de los adultos**, nunca recae en el niño.
- **Nombres anatómicos reales:** Usar siempre pene, vulva, pecho, nalgas (sin apodos confusos).
- **Consentimiento cotidiano:** Derecho a decir *no* incluso a personas conocidas o familiares; nunca obligar besos o abrazos.
- **Sorpresas vs. Secretos:** Las sorpresas son temporales y alegres (ej. un regalo); **nunca** se guardan secretos sobre el cuerpo, toques inseguros/confusos o cosas que incomodan. Identificar siempre adultos de confianza.

### Baño compartido, desnudez y privacidad
- Abordar desde el **desarrollo y la privacidad, nunca desde la vergüenza**.
- No hay una edad rígida universal: guiar la transición al baño independiente y privacidad corporal según la autonomía, comprensión de intimidad, comodidad de Mariana y señales de que pide espacio (modelando también privacidad corporal de los adultos).`,
    },
    {
      id: "manual-extended",
      slug: "familia_extensa",
      title: "Límites con Familia Extensa (Guiones Preguardados)",
      subtitle: "Andrés y Viviana son la autoridad principal; el cariño nunca es obligación ni moneda de cambio.",
      updatedAt: "2026-12-09T10:00:00.000Z",
      updatedBy: "Ambos",
      contentMarkdown: `### Regla de Oro de Equipo
- **Frente unido:** Los padres decidimos la crianza y los familiares acompañan sin pasar por encima de los límites acordados. No nos desautorizamos delante de familiares ni de Mariana.
- Cada uno lidera las conversaciones sensibles con su propia familia de origen, sin discutir delante de los niños.

### Normas para Adultos Cercanos y Cuidadores
- No se grita, no se castiga, no se ridiculizan emociones ni se usan amenazas.
- No se obligan muestras físicas de afecto (besos o abrazos).
- Se respetan rutinas familiares, límites de pantallas y alimentación consciente.
- **Situaciones comunes:** si corrigen sin permiso -> intervenir con calma; regalos no acordados -> agradecer y redirigir; comentarios machistas -> reencuadrar; comparaciones -> reafirmar la individualidad.

### Guiones Preguardados (Copiar y usar)
- **Sobre besos o abrazos forzados:** *"Gracias por quererla tanto. En casa le estamos enseñando que ella decide cómo saludar; hoy prefiere chocar la mano."*
- **Sobre amenazas («si no haces caso, te dejo»):** *"Preferimos no usar amenazas de abandono porque le generan miedo innecesario; nosotros nos encargamos de acompañarla con calma."*
- **Sobre comentarios del cuerpo o apariencia:** *"En casa evitamos opinar sobre el cuerpo de los demás para cuidar su autoestima; mejor celebremos lo curiosa o amable que está hoy."*
- **Sobre premios/regalos para comprar afecto u obediencia:** *"Agradecemos el detalle, pero queremos que el cariño no dependa de regalos ni premios; si quiere dar un abrazo, que sea libre."*
- **Sobre dulces o pantallas:** *"Agradecemos el detalle, pero acordamos mantenerla sin azúcar/pantallas por ahora. Trajimos su fruta/cuento favorito."*
- **Sobre visitas posparto (Segundo Bebé):** *"Estamos muy felices y les avisaremos cuando estemos listos para visitas cortas de 30 minutos. Lo que más nos sirve ahora es comida lista en la puerta."*`,
    },
  ],
  quarterlyReviews: [
    {
      id: "rev-2026-q4",
      quarterLabel: "2026 Q4",
      createdAt: "2026-12-01T09:00:00.000Z",
      updatedAt: "2026-12-06T12:00:00.000Z",
      nextQuarterAgreements:
        "1) Mantener canasta de celulares en cenas 6/7 días. 2) Revisión veterinaria geriátrica de Mara en enero. 3) Una cita de pareja sin logística doméstica cada 15 días.",
      items: [
        {
          id: "qr-h1",
          pillar: "hijos",
          prompt: "¿Cómo evoluciona el lenguaje, autonomía motora y sueño de Mariana?",
          completed: true,
          score: 4,
          note: "Gran avance en palabras nuevas; mejorar anticipación en transiciones.",
        },
        {
          id: "qr-h2",
          pillar: "hijos",
          prompt: "Autonomía sin sobreprotección: ¿dejamos que Mariana intente sola y asuma riesgos razonables?",
          completed: true,
          score: 4,
          note: "Evitar resolverle todo de inmediato y mantener consistencia en autonomía corporal.",
        },
        {
          id: "qr-h3",
          pillar: "hijos",
          prompt: "Preparación emocional y logística para la llegada del Segundo Bebé.",
          completed: false,
          score: 3,
          note: "Definir plan de apoyo para el día del parto.",
        },
        {
          id: "qr-p1",
          pillar: "padres",
          prompt: "Paciencia, manejo del enojo y conducción calmada (romper patrones heredados).",
          completed: true,
          score: 3,
          note: "Mejor cuando dormimos >7h; no responder a conductores agresivos ni descargar fatiga.",
        },
        {
          id: "qr-p2",
          pillar: "padres",
          prompt: "Higiene digital: ¿cumplimos nuestros límites personales de uso de celular?",
          completed: false,
          score: 3,
          note: "Reforzar regla de canasta de celulares en la cena.",
        },
        {
          id: "qr-p3",
          pillar: "padres",
          prompt: "Salud física, chequeos médicos y orden financiero familiar.",
          completed: false,
          score: 4,
          note: "Revisar fondo de emergencia antes de llegada del Segundo Bebé.",
        },
        {
          id: "qr-c1",
          pillar: "pareja",
          prompt: "Conexión emocional Andrés y Viviana: tiempo de calidad sin hablar solo de logística.",
          completed: false,
          score: 3,
          note: "Agendar bloque fijo quincenal.",
        },
        {
          id: "qr-c2",
          pillar: "pareja",
          prompt: "Equidad en carga mental, tareas domésticas y cuidado.",
          completed: true,
          score: 4,
          note: "Reajustar tareas según trimestre de embarazo.",
        },
        {
          id: "qr-m1",
          pillar: "mascotas",
          prompt: "Calidad de vida y control de dolor senior de Mara.",
          completed: true,
          score: 4,
          note: "Buen apetito y movilidad; programar chequeo geriátrico semestral.",
        },
        {
          id: "qr-m2",
          pillar: "mascotas",
          prompt: "Enriquecimiento, vacunas y convivencia segura con Arya y Micaela.",
          completed: true,
          score: 5,
          note: "Zonas seguras funcionando muy bien.",
        },
      ],
    },
  ],
  advisorHistory: [],
  routines: INITIAL_FLEXIBLE_ROUTINES,
  marianaStimulation: INITIAL_MARIANA_STIMULATION,
  familyPlay: {
    lastDailyResetDate: new Date().toISOString().slice(0, 10),
    animalMovementDone: false,
    complementaryGameDone: false,
    completedRoutineAnchorIds: [],
    developmentObservations: {},
    skillPlaybookChecks: {},
  },
  libraryItems: INITIAL_FAMILY_LIBRARY,
  petTraining: INITIAL_PET_TRAINING,
  emergencyContacts: [
    {
      id: "emg-pediatrician",
      kind: "pediatrician",
      label: "Pediatra de cabecera",
      name: "Por configurar",
      phone: "",
      address: "",
      notes: "Consultorio y horario habitual.",
    },
    {
      id: "emg-eps-er",
      kind: "eps_er",
      label: "EPS / Urgencias pediátricas",
      name: "Por configurar",
      phone: "",
      address: "",
      notes: "Clínica de urgencias asignada + carné/documento.",
    },
    {
      id: "emg-vet-24h",
      kind: "vet_24h",
      label: "Veterinaria 24 horas",
      name: "Por configurar",
      phone: "",
      address: "",
      notes: "Urgencias para Mara, Arya y Micaela.",
    },
  ],
  homeOps: INITIAL_HOME_OPS_STATE,
  academyProgress: {
    completedModuleIds: [],
    completedDrillIds: [],
    favoriteSosScripts: [],
    habitTrackerDates: {},
  },
};
