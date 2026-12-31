interface AdvisorRequestBody {
  context: string;
  situation: string;
  exactAgesSummary: string;
  petsClinicalContext?: string;
  activeParent?: string;
}

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

function buildSystemPrompt(petsClinicalContext?: string): string {
  const clinicalBlock = petsClinicalContext
    ? `\n\nHISTORIAL CLÍNICO REAL Y PENDIENTES ACTIVOS DE LAS MASCOTAS (úsalo sin inventar diagnósticos):\n${petsClinicalContext}`
    : "";

  return `Eres el Motor de Asesoría Basada en Evidencia de "Núcleo Familiar" para Andrés y Viviana (en Colombia).

FILOSOFÍA:
- Crianza humanista, respetuosa, firme, flexible y orientada a la autonomía (seguridad sin sobreprotección, respeto sin obediencia ciega, independencia sin abandono emocional, disciplina sin autoritarismo, espontaneidad sin ausencia de límites).
- Realidad laboral entre semana: Andrés 9:00–17:00 WFH y Viviana 8:00–17:00 WFH (con más reuniones); sin red de apoyo entre semana.
- Regla de reeducación parental: no se exige a los hijos lo que los adultos no trabajan (celular, calma, conducción segura, alimentación real sin culpa).
- Cita consenso verificado de OMS, OPS, UNICEF, AAP, ICBF/Ley 1620 Colombia y WSAVA/AAHA/AVSAB/ISFM.
- Responde EXCLUSIVAMENTE con JSON válido:
{
  "stageDiagnosis": { "summary": "string", "exactAgeContext": "string" },
  "evidence": { "facts": ["string"], "mythsToAvoid": ["string"], "sources": ["string"] },
  "actionPlan": { "whatToDo": ["string"], "exactScript": "string", "whatToAvoid": ["string"] },
  "parentalSelfCheck": ["string"],
  "redFlags": { "specialist": "Pediatra | Psicólogo infantil / familiar | Veterinario / Etólogo clínico | Profesional de salud", "signals": ["string"] }
}${clinicalBlock}`;
}

const EMERGENCY_SIGNAL_REGEX =
  /\b(fiebre|convulsi[oó]n|sangr|no respira|ahog|atragant|golpe en la cabeza|veneno|intoxic|incons|desmay|suicid|autolesi|quemadur|urgencia)/i;

function buildFallbackResponse(body: AdvisorRequestBody) {
  if (EMERGENCY_SIGNAL_REGEX.test(body.situation)) {
    return {
      stageDiagnosis: {
        summary:
          "AVISO DE SEGURIDAD (Modo sin conexión): Detectamos palabras que pueden corresponder a una urgencia médica, emocional o veterinaria. Esta aplicación no evalúa emergencias.",
        exactAgeContext: body.exactAgesSummary,
      },
      evidence: {
        facts: [
          "Ante signos de alarma físicos, toxicológicos o crisis agudas, la atención profesional presencial o por línea de emergencias tiene prioridad absoluta sobre cualquier guía digital.",
        ],
        mythsToAvoid: [
          "Esperar a que una app confirme si un síntoma agudo requiere urgencias.",
        ],
        sources: ["Línea 123 Colombia", "Orientación general de seguridad"],
      },
      actionPlan: {
        whatToDo: [
          "Si es una emergencia infantil o de adulto: llama al 123 o acude a urgencias de tu EPS.",
          "Si es una emergencia con Mara, Arya o Micaela: llama de inmediato a tu veterinaria 24h.",
          "Si hay crisis emocional aguda en Colombia: línea 106.",
        ],
        exactScript:
          "«Primero nos aseguramos de que estés a salvo. Voy a llamar ahora mismo al médico / 123.»",
        whatToAvoid: [
          "Automedicar, administrar carbón activado, inducir el vómito o retrasar urgencias por buscar respuestas en línea.",
        ],
      },
      parentalSelfCheck: [
        "¿Ya llamé a la línea 123, pediatra o clínica veterinaria 24h?",
      ],
      redFlags: {
        specialist: "Profesional de salud",
        signals: [
          "Dificultad para respirar, decaimiento extremo, sangrado activo, convulsión o pérdida de conciencia.",
        ],
      },
      sourceMode: "fallback",
    };
  }

  if (body.context === "Mascotas") {
    return {
      stageDiagnosis: {
        summary:
          "Convivencia niño–mascota integrando antecedentes reales: Mara (senior 2012, alerta neurológica/cola Dic 2026 + hepático crónico + artrosis bilateral + borde oral comprometido), Arya (miedo/guardia/correa + dermatofitosis ene 2025) y Micaela (creatinina elevada ene 2025 + cirugía ligamentos pata trasera derecha).",
        exactAgeContext: body.exactAgesSummary,
      },
      evidence: {
        facts: [
          "El dolor articular/lumbosacro en perros senior (Mara) reduce su tolerancia táctil; tapetes antideslizantes y descanso intocable son prioritarios (WSAVA/AAHA).",
          "Castigar un gruñido o ladrido de miedo en Arya elimina el aviso y empeora la ansiedad (AVSAB).",
          "Micaela necesita rutas verticales escalonadas sin saltos bruscos e hidratación constante (ISFM).",
        ],
        mythsToAvoid: [
          "Mito: 'Debe aguantar abrazos para acostumbrarse'.",
          "Mito: 'La urgencia fecal en un perro senior es desobediencia'.",
        ],
        sources: ["AVSAB", "WSAVA / AAHA", "ISFM"],
      },
      actionPlan: {
        whatToDo: [
          "Interponerte suavemente entre Mariana y la mascota redirigiendo a Mariana con calma.",
          "Proteger la cama santuario de Mara y evitar contacto en caderas, cola o boca.",
          "Usar comando «a tu cama» e ignorar 30–60 s al entrar con Arya.",
        ],
        exactScript:
          "«El cuerpo de Mara necesita descansar tranquilo. Vamos a mandarle un beso desde aquí y a jugar con tus bloques.»",
        whatToAvoid: [
          "Regañar a Mara por deslizamientos o a Arya por señales de miedo.",
          "Dejar a Mariana sin supervisión visual directa cerca de las mascotas.",
        ],
      },
      parentalSelfCheck: [
        "¿Ya agendamos la valoración neurológica/ortopédica de Mara y el control de creatinina de Micaela?",
        "¿Hay pendientes clínicos por completar en la ficha de mascotas?",
      ],
      redFlags: {
        specialist: "Veterinario / Etólogo clínico",
        signals: [
          "Mara: pérdida de control urinario, arrastre de patas traseras, dolor agudo o crecimiento/sangrado oral.",
          "Arya: lesiones cutáneas activas o escalada de guardia.",
          "Micaela: sed excesiva, vómitos, decaimiento o cojera.",
        ],
      },
      sourceMode: "fallback",
    };
  }

  return {
    stageDiagnosis: {
      summary:
        "Primera infancia en plena autoafirmación y apego intenso. La corteza prefrontal apenas madura: la conducta intensa comunica necesidad o saturación, no manipulación.",
      exactAgeContext: body.exactAgesSummary,
    },
    evidence: {
      facts: [
        "Combinar empatía con límite firme y breve reduce el desborde y construye apego seguro (OMS/AAP/UNICEF).",
        "15–20 min de conexión sin pantallas antes de trabajar reduce la demanda posterior.",
      ],
      mythsToAvoid: [
        "Mito: 'Validar la emoción significa ceder el límite'.",
        "Mito: 'Amenazar con irse enseña obediencia'.",
      ],
      sources: ["OMS / OPS", "AAP", "UNICEF"],
    },
    actionPlan: {
      whatToDo: [
        "Baja a su altura física, mantén tono lento y asegura calma antes de enseñar.",
        "Valida el sentimiento en 1 frase corta y sostén el límite sin sermones largos.",
        "Ofrece 2 opciones simples para devolver agencia sin lucha de poder.",
      ],
      exactScript:
        "«Veo que estás muy frustrada porque querías seguir jugando. Todas las emociones son válidas, pero ahora nos vamos. ¿Quieres caminar de mi mano o en brazos?»",
      whatToAvoid: [
        "Gritos, castigo físico, amenazas o pantallas como calmante fijo.",
        "Desautorizarse entre Andrés y Viviana frente a Mariana.",
      ],
    },
    parentalSelfCheck: [
      "¿Mi tono de voz está calmando o escalando la alarma?",
      "¿Anticipé la transición unos minutos antes o hubo hambre/sueño detrás?",
    ],
    redFlags: {
      specialist: "Pediatra",
      signals: [
        "Pérdida de habilidades ya adquiridas (lenguaje, contacto visual o motoras).",
        "Desbordes extremos persistentes con autolesión o regresión marcada.",
      ],
    },
    sourceMode: "fallback",
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = (typeof req.body === "string"
      ? JSON.parse(req.body)
      : req.body) as AdvisorRequestBody;

    if (!body?.situation?.trim()) {
      return res
        .status(400)
        .json({ error: "Describe brevemente la situación para orientarte." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    if (!apiKey) {
      return res.status(200).json(buildFallbackResponse(body));
    }

    const userPrompt = `Contexto: ${body.context}\nConsultando: ${body.activeParent || "Andrés/Viviana"}\nEdades y familia:\n${body.exactAgesSummary}\n\nSituación:\n"${body.situation.trim()}"`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const upstream = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: buildSystemPrompt(body.petsClinicalContext) }],
        },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!upstream.ok) {
      return res.status(200).json(buildFallbackResponse(body));
    }

    const data = (await upstream.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(200).json(buildFallbackResponse(body));
    }

    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    return res.status(200).json({ ...parsed, sourceMode: "gemini" });
  } catch {
    return res
      .status(500)
      .json({ error: "No pudimos procesar la consulta en este momento." });
  }
}
