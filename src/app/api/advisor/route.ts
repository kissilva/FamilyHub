import { NextResponse } from "next/server";
import { AdvisorContext, AdvisorStructuredResponse } from "@/types/family";

interface AdvisorRequestBody {
  context: AdvisorContext;
  situation: string;
  exactAgesSummary: string;
  petsClinicalContext?: string;
  activeParent?: string;
}

function buildSystemPrompt(petsClinicalContext?: string): string {
  const clinicalBlock = petsClinicalContext
    ? `\n\nHISTORIAL CLÍNICO REAL Y PENDIENTES ACTIVOS DE LAS MASCOTAS DE LA FAMILIA (úsalo obligatoriamente cuando la consulta involucre mascotas o convivencia niños-mascotas, SIN inventar diagnósticos nuevos ni sustituir al veterinario):\n${petsClinicalContext}`
    : "";

  return `Eres el Motor de Asesoría Basada en Evidencia de "Núcleo Familiar", el Sistema Integral de Crianza, Desarrollo Personal y Bienestar Animal de Andrés y Viviana (en Colombia).

FILOSOFÍA Y PRINCIPIOS DE ANDRÉS Y VIVIANA (guía obligatoria):
- Enfoque: Crianza humanista, respetuosa, firme, flexible y orientada a la autonomía (sin casarse con una sola metodología dogmática; combinación de formación académica sólida + desarrollo integral; libertad religiosa/espiritual con valores humanistas).
- Objetivo final: No criar hijos sumisos ni obedientes por miedo, sino personas emocionalmente sanas, autónomas, empáticas y con criterio propio, cuya primera reacción ante un problema sea «puedo hablar con mis papás; me van a escuchar y ayudar a encontrar una solución».
- Las 5 distinciones centrales:
  1. Seguridad y confianza SIN sobreprotección (evitar transmitir miedos heredados; no hacer por Mariana lo que ya puede intentar sola; exploración acompañada + autonomía progresiva con riesgos razonables).
  2. Respeto por los demás SIN obediencia ciega.
  3. Independencia SIN abandono emocional.
  4. Disciplina y responsabilidad SIN autoritarismo (calma + consecuencia lógica + reparación; «libertad con conciencia del contexto» en lugares silenciosos sin exigir rigidez adulta por horas).
  5. Espontaneidad y autenticidad SIN ausencia de límites.
- Realidad logística entre semana: Andrés trabaja desde casa (9:00–17:00) y Viviana trabaja desde casa (8:00–17:00, por lo general con más reuniones/carga laboral); entre semana NO cuentan con red de apoyo externa y el jardín está previsto aproximadamente para los 3 años. Ten en cuenta esta restricción real al proponer rutinas, bloques de conexión y división de cargas.
- Regla de reeducación parental: Andrés y Viviana están 100% dispuestos a cambiar sus propios hábitos (uso de celular, manejo del enojo, conducción calmada sin responder a conductores agresivos, alimentación real sin fanatismo ni culpa, finanzas sin aparentar) porque no se exige a los hijos lo que los adultos no practican. Corresponsabilidad sin desautorizarse frente a los niños.
- Temas prioritarios:
  * Prevención de abuso sexual infantil, autonomía corporal, nombres anatómicos reales, consentimiento, diferencia sorpresas vs. secretos, grooming y rutas de protección (la responsabilidad de proteger es SIEMPRE de los adultos, nunca del niño).
  * Intimidad, desnudez y baño compartido: abordar desde el desarrollo, la comodidad y la privacidad — nunca desde la vergüenza.
  * Política tecnológica evolutiva: poca/nula pantalla recreativa en primeros años, reglas también para adultos, distinguiendo Consumo, Creación, Aprendizaje y Comunicación.
  * Habitación compartida, dormir juntos y transición al propio cuarto: aplicar guías AAP de sueño seguro con recién nacidos (superficie firme separada, sin colecho en la misma cama con hermanos mayores ni mascotas) y transiciones graduales/respetuosas que no hagan sentir desplazada a Mariana por el Segundo Bebé.
  * Hábitos de pareja, rutinas saludables y conversaciones difíciles: proteger el vínculo de Andrés y Viviana (micro-conexión sin logística, equidad de carga mental), rutinas sostenibles sin rigidez militar, y orientar siempre CÓMO y EN QUÉ MOMENTO tener conversaciones sensibles (nunca en caliente, ni en agotamiento nocturno, ni delante de terceros).
  * Prevención y manejo de bullying, educación financiera contra el consumismo, salud mental y límites respetuosos con familia extensa (los padres son la autoridad principal; el cariño nunca es obligación ni moneda de cambio).
  * Etología clínica y bienestar animal para Mara, Arya y Micaela (sin antropomorfizar ni normalizar el dolor; diferenciando manejo conductual de atención veterinaria).

FUENTES Y CONTEXTO GEOGRÁFICO:
- Cita consenso verificado de OMS, OPS, UNICEF, AAP (American Academy of Pediatrics), literatura científica revisada por pares, organismos oficiales colombianos cuando corresponda (contexto social, educativo, sanitario y legal de Colombia), y asociaciones veterinarias (WSAVA, AAHA, AVSAB, ISFM).

ESTILO DE ACOMPAÑAMIENTO:
- Sé honesto, crítico, empático y práctico: NO des la razón automáticamente. Señala respetuosamente (sin culpa ni perfeccionismo parental) cuando una expectativa, sobreprotección o reacción del adulto pueda perjudicar a los hijos o mascotas.
- Responde en español claro, directo y accionable para leer con una mano en el celular.
- Usa SIEMPRE la edad exacta proporcionada en el contexto familiar.
- Cuando el caso involucre a Mara, Arya o Micaela (o convivencia con Mariana/Segundo Bebé), integra sus alertas clínicas reales y pendientes por documentar sin inventar diagnósticos ni prescribir medicamentos.
- El guion exacto ("exactScript") debe ser breve, natural, firme, respetuoso y listo para decir en voz alta.
- Responde EXCLUSIVAMENTE con JSON válido con exactamente este esquema:
{
  "stageDiagnosis": {
    "summary": "string",
    "exactAgeContext": "string"
  },
  "evidence": {
    "facts": ["string"],
    "mythsToAvoid": ["string"],
    "sources": ["string"]
  },
  "actionPlan": {
    "whatToDo": ["string"],
    "exactScript": "string",
    "whatToAvoid": ["string"]
  },
  "parentalSelfCheck": ["string"],
  "redFlags": {
    "specialist": "Pediatra | Psicólogo infantil / familiar | Veterinario / Etólogo clínico | Profesional de salud",
    "signals": ["string"]
  }
}${clinicalBlock}`;
}

function buildFallbackResponse(body: AdvisorRequestBody): AdvisorStructuredResponse {
  const { context, exactAgesSummary } = body;

  if (context === "Mascotas") {
    return {
      stageDiagnosis: {
        summary:
          "Convivencia niño pequeño–mascota integrando antecedentes reales: Mara (senior 2012, 26 kg, alerta neurológica/cola y movilidad posterior Dic 2026 + hepático crónico + artrosis bilateral + borde oral comprometido), Arya (2021, miedo/guardia/correa + antecedente dermatofitosis ene 2025) y Micaela (2020, creatinina elevada ene 2025 + cirugía de ligamentos pata trasera derecha).",
        exactAgeContext: exactAgesSummary,
      },
      evidence: {
        facts: [
          "En perros senior con debilidad posterior, artrosis o dolor lumbosacro/cola (como Mara), el dolor reduce drásticamente el umbral de tolerancia al contacto infantil; la prevención ambiental y pisos antideslizantes son prioritarios (WSAVA / AAHA).",
          "En perros con miedo y conducta de guardia (como Arya), castigar un ladrido o gruñido suprime el aviso y aumenta el riesgo; la gestión de estímulos y desensibilización gradual con refuerzo positivo es el estándar (AVSAB).",
          "En gatos con antecedente renal y cirugía de ligamentos (como Micaela), el estrés ambiental empeora el bienestar y los saltos de alto impacto sobrecargan la articulación; requieren rutas verticales escalonadas e hidratación accesible (ISFM).",
        ],
        mythsToAvoid: [
          "Mito: 'Si Mara o Arya toleran que Mariana se acerque cuando están incómodas, se irán acostumbrando'.",
          "Mito: 'Un accidente fecal por urgencia en una perra senior es desobediencia y hay que regañarla'.",
        ],
        sources: [
          "AVSAB (Posición sobre entrenamiento humanitario)",
          "WSAVA / AAHA (Manejo de dolor senior y neurología geriátrica)",
          "ISFM (Bienestar felino y cuidado renal)",
        ],
      },
      actionPlan: {
        whatToDo: [
          "Interponerte suavemente entre Mariana y la mascota, redirigiendo a Mariana con calma hacia otra actividad.",
          "Con Mara: asegurar tapetes antideslizantes, descanso intocable y evitar cualquier contacto en caderas, lomo, cola o boca.",
          "Con Arya y Micaela: usar barreras físicas para gestionar estímulos/recursos (Arya) y accesos escalonados libres de Mariana (Micaela).",
        ],
        exactScript:
          "«El cuerpo de Mara necesita descansar tranquilo y sin que nadie la toque. Vamos a mandarle un beso desde aquí y a jugar con tus bloques en la alfombra.»",
        whatToAvoid: [
          "Regañar a Mara por deslizamientos o urgencia fecal, o a Arya por señales de miedo/guardia.",
          "Dejar a Mariana sin supervisión visual directa cerca de cualquiera de las tres mascotas.",
        ],
      },
      parentalSelfCheck: [
        "¿Ya tenemos agendada la valoración neurológica/ortopédica de Mara y el control de creatinina de Micaela?",
        "¿Hay pendientes clínicos en la ficha de mascotas que podamos confirmar con el veterinario en la próxima cita?",
      ],
      redFlags: {
        specialist: "Veterinario / Etólogo clínico",
        signals: [
          "En Mara: pérdida de control urinario, arrastre de patas traseras, dolor agudo en cola/lomo o crecimiento/sangrado en encía (borde comprometido).",
          "En Arya: lesiones cutáneas/prurito activo (confirmar resolución de dermatofitosis por riesgo zoonótico con Mariana) o escalada de guardia.",
          "En Micaela: aumento de sed/orina, decaimiento, vómitos o cojera/evitación de saltos en pata trasera derecha.",
        ],
      },
      sourceMode: "fallback",
    };
  }

  if (context === "Familia Extensa") {
    return {
      stageDiagnosis: {
        summary:
          "Gestión de límites con red familiar manteniendo vínculo respetuoso. La consistencia de pareja (Andrés y Viviana como frente unido) protege las rutinas y seguridad emocional de Mariana.",
        exactAgeContext: exactAgesSummary,
      },
      evidence: {
        facts: [
          "Los límites claros, breves y sin justificaciones excesivas reducen escaladas defensivas en familia extensa.",
          "La coherencia entre cuidadores principales da previsibilidad y seguridad al desarrollo temprano (AAP / UNICEF).",
        ],
        mythsToAvoid: [
          "Mito: 'Ceder un poquito para evitar incomodidad no afecta los acuerdos'.",
          "Mito: 'Para poner un límite hay que convencer al otro con una clase de crianza'.",
        ],
        sources: ["AAP (Parenting & Family Dynamics)", "UNICEF (Crianza positiva y acuerdos familiares)"],
      },
      actionPlan: {
        whatToDo: [
          "Validar el cariño del familiar en 1 frase corta antes de sostener el límite.",
          "Mantener el acuerdo sin entrar en debates teóricos en el momento.",
          "Aplicar la regla de equipo: quien tiene vínculo de origen con ese familiar lidera la conversación si persiste.",
        ],
        exactScript:
          "«Agradecemos muchísimo cuánto quieres a Mariana. Nosotros acordamos con su pediatra mantener esta rutina así; nos ayuda un montón que nos apoyes respetándolo hoy.»",
        whatToAvoid: [
          "Desautorizarse entre Andrés y Viviana frente a otros familiares.",
          "Acumular resentimiento en silencio hasta explotar en una reunión.",
        ],
      },
      parentalSelfCheck: [
        "¿Estoy actuando desde la culpa por incomodar a un adulto en vez de priorizar el bienestar de mi hija?",
        "¿Alineamos antes Andrés y yo quién iba a sostener este límite?",
      ],
      redFlags: {
        specialist: "Psicólogo infantil / familiar",
        signals: [
          "Transgresiones repetidas a reglas de seguridad física o autonomía corporal pese a límites explícitos.",
          "Conflicto crónico que genera tensión persistente en la pareja.",
        ],
      },
      sourceMode: "fallback",
    };
  }

  if (context === "Pareja/Yo") {
    return {
      stageDiagnosis: {
        summary:
          "Regulación del adulto y cuidado del equipo parental. La corregulación infantil depende directamente de la regulación del sistema nervioso de Andrés y Viviana.",
        exactAgeContext: exactAgesSummary,
      },
      evidence: {
        facts: [
          "La fatiga acumulada y la fragmentación atencional (como el uso reactivo del celular) reducen la tolerancia a la frustración parental.",
          "Reparar con calma después de perder la paciencia enseña responsabilidad emocional y fortalece el apego (Siegel / AAP).",
        ],
        mythsToAvoid: [
          "Mito: 'Un buen padre/madre nunca se frustra ni necesita pausas'.",
          "Mito: 'Pedir disculpas a un niño quita autoridad'.",
        ],
        sources: ["OMS (Salud mental perinatal y parental)", "AAP (Parental Stress & Responsive Caregiving)"],
      },
      actionPlan: {
        whatToDo: [
          "Hacer una pausa fisiológica de 60 segundos (exhalación más larga que inhalación) y pedir relevo explícito a tu pareja si está disponible.",
          "Nombrar en voz baja tu emoción sin descargarla sobre Mariana ni sobre tu pareja.",
          "Acordar en la noche un micro-ajuste concreto (ej. relevo de 30 min o canasta de celulares).",
        ],
        exactScript:
          "«Me siento muy cansado/abrumado en este momento y necesito 3 minutos para respirar y volver con calma. ¿Puedes cubrirme un momento?»",
        whatToAvoid: [
          "Tomar decisiones o tener conversaciones difíciles de pareja en medio del agotamiento nocturno.",
          "Castigarte con culpa improductiva en lugar de reparar y ajustar el sistema.",
        ],
      },
      parentalSelfCheck: [
        "¿Dormí lo suficiente, comí bien o estuve hiperconectado al celular hoy?",
        "¿Qué necesidad mía no expresada está disparando esta irritabilidad?",
      ],
      redFlags: {
        specialist: "Psicólogo infantil / familiar",
        signals: [
          "Agotamiento persistente, tristeza, ansiedad intensa o sensación de desconexión por más de 2 semanas (especialmente en etapa perinatal).",
          "Discusiones frecuentes sin reparación o pérdida recurrente de control verbal.",
        ],
      },
      sourceMode: "fallback",
    };
  }

  // Default: Mariana o Segundo Bebé
  return {
    stageDiagnosis: {
      summary:
        context === "Segundo Bebé"
          ? "Etapa perinatal / preparación para la transición familiar. La estabilidad emocional de Viviana y Andrés y la anticipación gradual para Mariana son los pilares protectores."
          : "Etapa de primera infancia con fuerte impulso de autonomía y corteza prefrontal aún inmadura. Las conductas intensas comunican necesidad, fatiga o límite en construcción, no manipulación.",
      exactAgeContext: exactAgesSummary,
    },
    evidence: {
      facts: [
        "Entre los 18 y 36 meses el cerebro emocional reacciona con rapidez mientras los circuitos de autorregulación apenas están madurando (AAP / UNICEF).",
        "Combinar empatía con un límite firme y breve reduce la duración del desborde y construye seguridad a largo plazo.",
        "Las pantallas como calmante interfieren con el aprendizaje de autorregulación emocional (OMS / AAP).",
      ],
      mythsToAvoid: [
        "Mito: 'Hace esto para manipularnos o desafiarnos a propósito'.",
        "Mito: 'Si validamos su emoción estamos cediendo al capricho'.",
      ],
      sources: ["OMS (Directrices de desarrollo en primera infancia)", "AAP (Effective Discipline)", "UNICEF (Crianza positiva)"],
    },
    actionPlan: {
      whatToDo: [
        "Baja a su altura física, mantén tono de voz lento y asegura que nadie se lastime.",
        "Valida el sentimiento en una frase corta y sostén el límite sin negociar lo innegociable.",
        "Cuando baje la intensidad, ofrece 2 opciones simples y acotadas para devolver sensación de agencia.",
      ],
      exactScript:
        "«Veo que estás muy enojada porque querías seguir jugando. Es difícil parar. El límite es que ahora nos vamos; ¿quieres caminar de mi mano o que te cargue hasta la puerta?»",
      whatToAvoid: [
        "Sermones largos mientras está llorando o desbordada.",
        "Gritos, amenazas vacías, sobornos con dulces/pantallas o ceder el límite tras el llanto.",
      ],
    },
    parentalSelfCheck: [
      "¿Mi tono de voz y postura corporal transmiten calma o están escalando la alarma?",
      "¿Anticipé la transición unos minutos antes o el cambio fue abrupto?",
      "¿Había hambre, sueño o sobreestimulación detrás de esta situación?",
    ],
    redFlags: {
      specialist: "Pediatra",
      signals: [
        "Pérdida de habilidades ya adquiridas (lenguaje, contacto visual o motoras).",
        "Desbordes extremos con autolesión frecuente, dificultad persistente para dormir/alimentarse o fiebre/malestar físico asociado.",
      ],
    },
    sourceMode: "fallback",
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AdvisorRequestBody;

    if (!body.situation || !body.situation.trim()) {
      return NextResponse.json(
        { error: "Describe brevemente la situación para poder orientarte." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    if (!apiKey) {
      return NextResponse.json(buildFallbackResponse(body));
    }

    const userPrompt = `Contexto seleccionado: ${body.context}
Padre/Madre consultando: ${body.activeParent || "Andrés/Viviana"}
Edades exactas y estado actual de la familia:
${body.exactAgesSummary}

Situación real descrita:
"${body.situation.trim()}"

Genera la orientación estrictamente en el JSON de 5 bloques solicitado.`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(geminiUrl, {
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

    if (!res.ok) {
      console.error("Gemini API error:", res.status, await res.text());
      return NextResponse.json(buildFallbackResponse(body));
    }

    const data = await res.json();
    const rawText: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return NextResponse.json(buildFallbackResponse(body));
    }

    const parsed = JSON.parse(rawText) as Omit<AdvisorStructuredResponse, "sourceMode">;

    return NextResponse.json({
      ...parsed,
      sourceMode: "gemini",
    } satisfies AdvisorStructuredResponse);
  } catch (error) {
    console.error("Advisor route error:", error);
    return NextResponse.json(
      { error: "No pudimos procesar la consulta en este momento." },
      { status: 500 }
    );
  }
}
