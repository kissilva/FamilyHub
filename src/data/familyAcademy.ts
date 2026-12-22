import type {
  AcademyAreaId,
  AcademyModule,
  DeviceTarget,
} from "@/types/family";

export interface AcademyAreaMeta {
  id: AcademyAreaId;
  title: string;
  shortTitle: string;
  description: string;
  deviceTarget: DeviceTarget;
}

export interface PhilosophyPrinciple {
  id: string;
  title: string;
  rule: string;
  source: string;
}

export interface AcademyHabitItem {
  id: string;
  title: string;
  cadence: "diario" | "semanal";
  deviceTarget: DeviceTarget;
  estimatedMinutes: number;
}

export const ACADEMY_AREAS: AcademyAreaMeta[] = [
  {
    id: "regulacion_limites",
    title: "Regulación Emocional y Límites",
    shortTitle: "Límites",
    description: "Oposición («no»), pataletas, golpes y Matriz de Batallas.",
    deviceTarget: "any",
  },
  {
    id: "lenguaje_juego",
    title: "Lenguaje, Autonomía y Juego sin Pantallas",
    shortTitle: "Juego",
    description: "Juego práctico estilo Lingokids offline, libros y canciones.",
    deviceTarget: "iphone",
  },
  {
    id: "sueno_rutinas",
    title: "Sueño, Aterrizaje y Rutinas",
    shortTitle: "Sueño",
    description: "Sobreestimulación nocturna, aterrizaje 15 min y descanso.",
    deviceTarget: "any",
  },
  {
    id: "alimentacion",
    title: "Alimentación sin Luchas",
    shortTitle: "Comida",
    description: "División de Responsabilidades (Ellyn Satter) sin menú paralelo.",
    deviceTarget: "mac",
  },
  {
    id: "fiestas_salidas",
    title: "Salidas, Transiciones y Fiestas Dic",
    shortTitle: "Salidas/Dic",
    description: "Restaurantes, calle, visitas y 24/31 de diciembre con pólvora.",
    deviceTarget: "iphone",
  },
  {
    id: "mascotas",
    title: "Convivencia Segura y Bienestar Animal",
    shortTitle: "Mascotas",
    description: "Mara (senior), Arya (guardia/correa) y Micaela (renal/alturas).",
    deviceTarget: "any",
  },
];

export const FAMILY_PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    id: "phil-1",
    title: "Conexión antes que corrección",
    rule: "Un cerebro desbordado no aprende con lógica. Primero regulamos el cuerpo y la voz; luego sostenemos el límite.",
    source: "AAP HealthyChildren / CDC",
  },
  {
    id: "phil-2",
    title: "Límites firmes con calma (sin miedo ni culpa)",
    rule: "El límite protege la seguridad y la convivencia, nunca busca humillar ni someter por obediencia ciega.",
    source: "AAP HealthyChildren / OMS",
  },
  {
    id: "phil-3",
    title: "Cero pantallas como regulador emocional",
    rule: "No usamos celular ni TV para calmar pataletas, comer o dormir; usamos movimiento, canciones, libros y presencia.",
    source: "OMS / AAP Family Media Plan",
  },
  {
    id: "phil-4",
    title: "Funcionalidad sobre perfección (80/20)",
    rule: "No existen rachas rotas ni padres perfectos: si hoy hubo cansancio, reparamos con una frase honesta y seguimos.",
    source: "CDC Essentials for Parenting",
  },
  {
    id: "phil-5",
    title: "Respeto corporal y convivencia segura",
    rule: "Su «no» corporal se respeta siempre; igual se respeta el descanso y espacio de Mara, Arya y Micaela.",
    source: "AAP / AVSAB",
  },
];

export const ACADEMY_HABIT_TRACKER_ITEMS: AcademyHabitItem[] = [
  {
    id: "ah-play-15m",
    title: "15 min de juego presente sin celular",
    cadence: "diario",
    deviceTarget: "iphone",
    estimatedMinutes: 15,
  },
  {
    id: "ah-bedtime-book",
    title: "Cuento breve antes de dormir (Brush, Book, Bed)",
    cadence: "diario",
    deviceTarget: "iphone",
    estimatedMinutes: 10,
  },
  {
    id: "ah-home-reset",
    title: "Reset de 15 min del hogar (funcional, no perfecto)",
    cadence: "diario",
    deviceTarget: "any",
    estimatedMinutes: 15,
  },
  {
    id: "ah-pets-care",
    title: "Rutina tranquila de Mara, Arya y Micaela",
    cadence: "diario",
    deviceTarget: "iphone",
    estimatedMinutes: 10,
  },
  {
    id: "ah-parent-study",
    title: "1 lectura o podcast semanal de crianza",
    cadence: "semanal",
    deviceTarget: "mac",
    estimatedMinutes: 20,
  },
];

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: "mod-opposition-no",
    areaId: "regulacion_limites",
    stageLabel: "24–36 meses",
    level: "Dummy",
    title: "Etapa «No me digas nada»: Oposición y Autonomía",
    subtitle: "Cómo transformar luchas de poder en cooperación con 2 opciones cerradas.",
    deviceTarget: "mac",
    estimatedMinutes: 8,
    linkedSosProtocolIds: ["sos-opposition-no", "sos-dressing-rush"],
    linkedPlayIds: ["play-auto-lids-containers", "play-auto-sock-color-sort"],
    deepGuide: {
      whatIsHappening:
        "Entre los 24 y 36 meses, Mariana descubre que es una persona distinta a ti y ensaya su voluntad diciendo «no» incluso a cosas que sí quiere. No es rebeldía ni manipulación: es el nacimiento sano de su autonomía mientras su corteza prefrontal aún está madurando.",
      familyPhilosophy:
        "Queremos formar una niña con criterio propio, no obediencia por miedo. Damos control en lo pequeño para sostener firmeza sin gritos en lo importante.",
      stepByStepPlaybook: {
        before:
          "Ofrece 3–4 micro-elecciones válidas en la mañana (qué vaso, qué cuento, qué camiseta) para llenar su tanque de autonomía antes de pedirle cooperación.",
        during:
          "En lugar de una orden directa («Ponte los zapatos ya»), baja a su altura y ofrece 2 opciones cerradas válidas para ti («¿Te pones primero el derecho o el izquierdo?») o un reto lúdico de 10 segundos.",
        after:
          "Reconoce el esfuerzo concreto sin sobreactuar («Elegiste el azul y pudiste subirte el cierre sola») para consolidar seguridad interna.",
      },
      whatNotToDo: [
        "Dar sermones de 5 minutos explicando por qué debe obedecer (a los 2 años satura su memoria de trabajo).",
        "Preguntar «¿quieres ir al baño?» cuando en realidad no es opcional.",
        "Entrar en pulseo verbal repitiendo la orden cada vez más fuerte.",
      ],
      battleRule: {
        kind: "unnecessary_offer_choices",
        explanation:
          "Si no hay riesgo físico ni quiebre de rutina crítica, suelta o da 2 opciones (ej. ropa descombinada, qué vaso usar).",
      },
      source: "CDC Essentials for Parenting / AAP HealthyChildren",
    },
    resources: [
      {
        id: "res-opp-1",
        kind: "book_reading",
        title: "Disciplina sin lágrimas (Cap. 1–2) + cuento «Cosas que me gustan»",
        creatorOrSource: "Daniel Siegel & Tina Payne Bryson / Ruta Hijos",
        deviceTarget: "mac",
        estimatedMinutes: 20,
        whyItHelps: "Explica la diferencia entre conectar con el cerebro emocional y dar sermones.",
        activeTask: "Anota 1 frase corta de validación en tu Manual Vivo (sección Disciplina).",
      },
      {
        id: "res-opp-2",
        kind: "music_rhyme",
        title: "Canción de afirmaciones positivas y juego de animales para moverse",
        creatorOrSource: "Ruta Hijos (@flexicrianza / Animal Movement)",
        deviceTarget: "iphone",
        estimatedMinutes: 3,
        whyItHelps: "Convierte una orden rígida en movimiento lúdico sin pantallas.",
        activeTask: "Usa el reto «caminar como oso al baño» hoy en una transición difícil.",
      },
      {
        id: "res-opp-3",
        kind: "official_guide",
        title: "Guía CDC: Fomentar cooperación con opciones limitadas (1–3 años)",
        creatorOrSource: "CDC Essentials for Parenting",
        deviceTarget: "mac",
        estimatedMinutes: 8,
        whyItHelps: "Evidencia práctica sobre instrucciones claras y positivas en primera infancia.",
        activeTask: "Reemplaza hoy 2 «no hagas...» por frases en positivo («camina despacio»).",
      },
    ],
    scenarioDrill: {
      id: "drill-opposition-no",
      prompt:
        "Van a salir al parque, dices «ponte la chaqueta» y Mariana responde gritando «¡No me digas nada!» y se cruza de brazos. ¿Qué haces en los primeros 5 segundos?",
      options: [
        {
          id: "a",
          label: "Le explicas 3 minutos que hace frío y que si se enferma no habrá parque.",
          isRecommended: false,
          evidenceFeedback:
            "En oposición activa, los discursos largos saturan el cerebro de 2 años y escalan la resistencia (CDC).",
        },
        {
          id: "b",
          label: "Bajas a su altura, validas breve y das 2 opciones: «¿Te la pones tú como superhéroe o la llevamos en la mano hasta la puerta?»",
          isRecommended: true,
          evidenceFeedback:
            "Excelente: preserva su autonomía dentro de tu límite de seguridad y desactiva la lucha de poder (AAP / CDC).",
        },
        {
          id: "c",
          label: "Le dices «entonces ya no vamos a ningún lado» para que aprenda a obedecer.",
          isRecommended: false,
          evidenceFeedback:
            "Las amenazas reactivas activan miedo/rabia y rompen la previsibilidad sin enseñar autorregulación (AAP).",
        },
      ],
      sosScriptToSave:
        "«Quieres decidir tú. ¿Te pones la chaqueta tú sola o te ayudo con el primer brazo?»",
      source: "CDC Essentials for Parenting / AAP HealthyChildren",
    },
  },
  {
    id: "mod-tantrums-hitting",
    areaId: "regulacion_limites",
    stageLabel: "24–36 meses",
    level: "Intermedio",
    title: "Pataletas Intensas, Enojo y Golpes/Empujones",
    subtitle: "Co-regulación en el pico emocional y bloqueo físico suave sin gritos.",
    deviceTarget: "any",
    estimatedMinutes: 10,
    linkedSosProtocolIds: ["sos-intense-tantrum", "sos-hitting-biting"],
    linkedPlayIds: ["play-reg-blow-ball", "play-reg-breathing-plushie"],
    deepGuide: {
      whatIsHappening:
        "Cuando Mariana pega, empuja o explota en llanto, su amígdala (alarma emocional) secuestra su capacidad de frenar impulsos. A los 2 años el impulso físico es más rápido que su lenguaje verbal: necesita tu sistema nervioso calmado como «freno externo».",
      familyPhilosophy:
        "Todas las emociones son válidas (enojo, frustración), pero ninguna agresión es aceptable. Protegemos cuerpos sin devolver agresión verbal ni física.",
      stepByStepPlaybook: {
        before:
          "Observa señales tempranas (hambre, cansancio, sobreestimulación) y practica en calma la «Respiración del León» o empujar la pared.",
        during:
          "Si pega o lanza: bloqueo físico suave inmediato de la mano + frase neutra («No te dejo pegar. Las manos no son para golpear»). Si es pataleta explosiva: baja la voz, asegura el entorno y acompaña cerca en silencio sin razonar en caliente.",
        after:
          "Cuando baje la ola respiratoria, ofrece agua o abrazo y cierra en 1 frase corta («Estabas muy brava; la próxima vez podemos apretar el cojín»).",
      },
      whatNotToDo: [
        "Gritar «¡no se pega!» o devolver una palmada (modela exactamente la agresión que quieres eliminar).",
        "Intentar enseñar lógica, disculpas forzadas o consecuencias durante el pico del llanto.",
        "Dejarla sola en castigo («tiempo fuera» punitivo) cuando está desbordada.",
      ],
      battleRule: {
        kind: "non_negotiable",
        explanation:
          "No pegar, empujar, morder ni lanzar objetos duros es una batalla NO negociable: bloqueo inmediato con calma.",
      },
      source: "AAP HealthyChildren / CDC",
    },
    resources: [
      {
        id: "res-tan-1",
        kind: "music_rhyme",
        title: "Canción «El león está enojado» (respiración del león ×2)",
        creatorOrSource: "Ruta Hijos (@hablaconamor08)",
        deviceTarget: "iphone",
        estimatedMinutes: 2,
        whyItHelps: "Canaliza la tensión corporal del enojo mediante exhalación lúdica.",
        activeTask: "Practícala hoy 1 vez jugando (en calma) para que la recuerde cuando se enoje.",
      },
      {
        id: "res-tan-2",
        kind: "podcast",
        title: "Episodio breve de co-regulación y pataletas en primera infancia",
        creatorOrSource: "AAP HealthyChildren / Podcast de crianza",
        deviceTarget: "iphone",
        estimatedMinutes: 12,
        whyItHelps: "Ideal para escuchar caminando y entrenar tu propia pausa de 3 segundos.",
        activeTask: "Escucha caminando y elige 1 frase corta de calma para usar esta semana.",
      },
      {
        id: "res-tan-3",
        kind: "video",
        title: "Charla sobre neurobiología de las rabietas y límites amables",
        creatorOrSource: "Neuropsicología infantil (@soyalvarobilbao / AAP)",
        deviceTarget: "mac",
        estimatedMinutes: 18,
        whyItHelps: "Entender el cerebro en desarrollo reduce la reactividad adulta por cansancio.",
        activeTask: "Compártela con Viviana en Mac y acuerden la señal de relevo cuando uno pierda la calma.",
      },
    ],
    scenarioDrill: {
      id: "drill-tantrums-hitting",
      prompt:
        "Mariana se frustra porque se cayó su torre de bloques y te lanza un carro de madera hacia la cara. ¿Cuál es tu acción en los primeros 5 segundos?",
      options: [
        {
          id: "a",
          label: "Bloqueas/retiras el carro con calma, bajas tu voz y dices: «No te dejo lanzar cosas. Las manos no son para lastimar. Puedes golpear este cojín.»",
          isRecommended: true,
          evidenceFeedback:
            "Correcto: proteges de inmediato con límite físico suave, tono neutro y redirección segura (AAP / CDC).",
        },
        {
          id: "b",
          label: "Le gritas «¡Eso no se hace! ¡Pide perdón ya!» mientras le quitas todos los juguetes del cuarto.",
          isRecommended: false,
          evidenceFeedback:
            "El grito y la amenaza escalan el cortisol y el perdón forzado en caliente no genera empatía real (AAP).",
        },
        {
          id: "c",
          label: "Ignoras el golpe para no reforzar la conducta y sigues mirando el celular.",
          isRecommended: false,
          evidenceFeedback:
            "Ante agresión física nunca se ignora: el niño necesita un límite protector inmediato y claro (CDC).",
        },
      ],
      sosScriptToSave:
        "«No te dejo pegar ni lanzar cosas duras. Las manos no son para golpear. Puedes empujar la pared o este cojín.»",
      source: "AAP HealthyChildren / CDC",
    },
  },
  {
    id: "mod-clear-boundaries-battles",
    areaId: "regulacion_limites",
    stageLabel: "24–36 meses",
    level: "Experto",
    title: "Límites Claros y Matriz de Batallas",
    subtitle: "Decidir en 3 segundos cuándo sostener un límite firme y cuándo soltar.",
    deviceTarget: "mac",
    estimatedMinutes: 9,
    linkedSosProtocolIds: ["sos-clear-boundary", "sos-car-seat", "sos-hand-street"],
    linkedPlayIds: ["play-auto-tape-rescue", "play-lang-echo-cup"],
    deepGuide: {
      whatIsHappening:
        "La curiosidad exploratoria de los 2 años no distingue peligro real (estufa, enchufe, calle) de prohibición arbitraria. Si decimos «no» a 50 cosas al día, nuestra palabra pierde peso justo cuando hay un peligro real.",
      familyPhilosophy:
        "Pocas reglas, pero inquebrantables. Aplicamos la regla de 3 segundos: si no hay riesgo físico, daño a otros ni quiebre de rutina crítica, soltamos o damos 2 opciones.",
      stepByStepPlaybook: {
        before:
          "Diseña un entorno de «sí seguro» en casa (bloqueos físicos en lo peligroso y 1 cajón seguro en cocina) para reducir la fricción diaria.",
        during:
          "Fórmula en 3 pasos: (1) Valida el deseo («Quieres tocar la estufa»), (2) Sostén límite físico + razón corta («Quema y no se toca»), (3) Da alternativa inmediata («Puedes revolver esto frío aquí»).",
        after:
          "Mantén coherencia entre Andrés y Viviana: si uno sostuvo un límite de seguridad, el otro respalda sin desautorizar frente a la niña.",
      },
      whatNotToDo: [
        "Decir «no» desde lejos en el sofá sin moverse físicamente a acompañar el límite.",
        "Negociar batallas no negociables (silla del carro, mano en la calle) cuando llora.",
        "Pelear por batallas innecesarias (ropa descombinada, zapatos al revés un rato).",
      ],
      battleRule: {
        kind: "non_negotiable",
        explanation:
          "Seguridad física, silla del carro, higiene crítica y cero pantallas como calmante son innegociables; todo lo demás pasa por la regla de 3 segundos.",
      },
      source: "AAP HealthyChildren / CDC Essentials for Parenting",
    },
    resources: [
      {
        id: "res-bnd-1",
        kind: "webinar",
        title: "Webinar: Elegir tus batallas y sostener límites sin gritos (2–4 años)",
        creatorOrSource: "AAP HealthyChildren / Crianza Basada en Evidencia",
        deviceTarget: "mac",
        estimatedMinutes: 25,
        whyItHelps: "Ayuda a alinear criterios entre ambos padres y bajar el desgaste diario.",
        activeTask: "Revisa la Matriz de Batallas en /rutinas?tab=protocolos y confirma acuerdos con Viviana.",
      },
      {
        id: "res-bnd-2",
        kind: "book_reading",
        title: "Ni agresivos ni sumisos + cuento «Mi cuerpo habla»",
        creatorOrSource: "Eva Bach / Ruta Hijos",
        deviceTarget: "mac",
        estimatedMinutes: 15,
        whyItHelps: "Distingue firmeza respetuosa de permisividad y autoritarismo.",
        activeTask: "Identifica 2 batallas innecesarias que vas a soltar conscientemente esta semana.",
      },
    ],
    scenarioDrill: {
      id: "drill-clear-boundaries",
      prompt:
        "Están cocinando y Mariana estira la mano hacia la olla caliente llorando porque quiere «revolver». ¿Qué haces?",
      options: [
        {
          id: "a",
          label: "Interpones tu cuerpo con suavidad, la bajas a zona segura y dices: «Quieres revolver; la estufa quema y no se toca. Puedes mezclar esta taza fría aquí.»",
          isRecommended: true,
          evidenceFeedback:
            "Exacto: validación breve + límite físico firme + alternativa segura concreta (AAP HealthyChildren).",
        },
        {
          id: "b",
          label: "Le dejas tocar un poquito la tapa caliente para que aprenda por experiencia.",
          isRecommended: false,
          evidenceFeedback:
            "Nunca se expone a quemaduras o peligro físico como «consecuencia natural» (AAP Safety).",
        },
        {
          id: "c",
          label: "Le pasas el celular con videos para que se quede quieta mientras cocinas.",
          isRecommended: false,
          evidenceFeedback:
            "Usar pantalla como distracción ante frustración refuerza pedir pantallas ante cada límite (OMS / AAP).",
        },
      ],
      sosScriptToSave:
        "«Quieres tocar la estufa; quema y no se toca. Puedes revolver esto frío aquí conmigo.»",
      source: "AAP HealthyChildren / OMS",
    },
  },
  {
    id: "mod-language-play-lab",
    areaId: "lenguaje_juego",
    stageLabel: "24–36 meses",
    level: "Dummy",
    title: "Explosión del Lenguaje y Juego sin Pantallas",
    subtitle: "Cómo estimular vocabulario, motricidad fina y juego autónomo en 5–10 min.",
    deviceTarget: "iphone",
    estimatedMinutes: 7,
    linkedSosProtocolIds: ["sos-screen-off", "sos-videocall"],
    linkedPlayIds: [
      "play-lang-mystery-bag",
      "play-lang-photo-story",
      "play-fine-spoon-transfer",
      "play-fine-threading",
    ],
    deepGuide: {
      whatIsHappening:
        "Entre los 2 y 3 años el vocabulario pasa de frases de 2 palabras a oraciones completas, siempre a través de interacción humana bidireccional («serve and return»), juego simbólico y manipulación con las manos.",
      familyPhilosophy:
        "El mejor «juguete educativo» eres tú en 10 minutos sin celular. Preferimos juego real, canciones, libros y podcasts bilingües antes que apps de pantalla.",
      stepByStepPlaybook: {
        before:
          "Deja 2–3 materiales simples a su alcance (tapas, cucharas, plastilina, cuentos) y guarda el celular fuera de la vista durante 10–15 min.",
        during:
          "Sigue su foco de interés, narra lo que hace y aplica «expansión»: si dice «perro corre», responde «¡Sí, el perro café corre muy rápido!» sin corregirla como examen.",
        after:
          "Guarden juntos cantando una rima corta de 30 segundos para entrenar cierre y orden sin pelea.",
      },
      whatNotToDo: [
        "Hacer interrogatorios tipo «¿qué color es este? ¿cómo se llama?» todo el tiempo (mata el juego espontáneo).",
        "Interrumpirla o terminar sus frases apenas duda 2 segundos.",
        "Dejar videos hiperestimulantes (Cocomelon, Plim Plim) de fondo.",
      ],
      battleRule: {
        kind: "non_negotiable",
        explanation:
          "Proteger bloques diarios sin pantallas y evitar contenido hiperestimulante es prioridad de neurodesarrollo (OMS / AAP).",
      },
      source: "CDC Act Early / AAP HealthyChildren / OMS",
    },
    resources: [
      {
        id: "res-lang-1",
        kind: "podcast",
        title: "Podcasts bilingües: Bash & Mila · Eat Your Spanish · Cumbre Kids",
        creatorOrSource: "Ruta Hijos (@gracefulexpression.slp)",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItHelps: "Estimula comprensión auditiva y bilingüismo en el carro sin pantalla.",
        activeTask: "Pon 1 episodio corto en el carro y pausa para repetir 2 palabras nuevas juntas.",
      },
      {
        id: "res-lang-2",
        kind: "music_rhyme",
        title: "Canción interactiva de motricidad (ciempiés, gusano, ardilla, lombriz)",
        creatorOrSource: "Ruta Hijos (@lenguajebebepdfs)",
        deviceTarget: "iphone",
        estimatedMinutes: 4,
        whyItHelps: "Conecta ritmo, vocabulario corporal y coordinación motora.",
        activeTask: "Hazla hoy 4 minutos antes de la merienda o tras una videollamada.",
      },
      {
        id: "res-lang-3",
        kind: "book_reading",
        title: "6 libros para bebés y primera infancia («Estaba la rana», «¿Esta es mi cola?»)",
        creatorOrSource: "Ruta Hijos",
        deviceTarget: "any",
        estimatedMinutes: 10,
        whyItHelps: "La lectura dramatizada diaria es el predictor más fuerte de lenguaje temprano (AAP).",
        activeTask: "Lean 1 cuento hoy señalando imágenes y dejándola completar la última palabra.",
      },
    ],
    scenarioDrill: {
      id: "drill-language-play",
      prompt:
        "Mariana señala un bus y dice «bu gande». ¿Cuál respuesta estimula mejor su lenguaje según la evidencia?",
      options: [
        {
          id: "a",
          label: "Corregirla: «No se dice bu gande, di BUS GRAN-DE. Repite conmigo.»",
          isRecommended: false,
          evidenceFeedback:
            "Forzar repeticiones correctivas genera frustración y frena intentos espontáneos a los 2 años (CDC / SLP).",
        },
        {
          id: "b",
          label: "Modelar y expandir con calidez: «¡Sí, un bus grande! Es un bus amarillo que va rápido.»",
          isRecommended: true,
          evidenceFeedback:
            "Correcto: el modelado natural y la expansión consolidan pronunciación y sintaxis sin presión (AAP / CDC).",
        },
        {
          id: "c",
          label: "Buscar un video de buses en YouTube para que aprenda la palabra.",
          isRecommended: false,
          evidenceFeedback:
            "La interacción humana real supera ampliamente al video pasivo en adquisición de lenguaje (AAP).",
        },
      ],
      sosScriptToSave:
        "«¡Sí, viste un bus grande! Vamos a mirar de qué color es.»",
      source: "CDC Act Early / AAP HealthyChildren",
    },
  },
  {
    id: "mod-sleep-landing",
    areaId: "sueno_rutinas",
    stageLabel: "24–36 meses",
    level: "Intermedio",
    title: "Sobreestimulación Nocturna y Secuencia de Aterrizaje (15 min)",
    subtitle: "Cómo bajar revoluciones antes de dormir sin luchas ni pantallas.",
    deviceTarget: "any",
    estimatedMinutes: 8,
    linkedSosProtocolIds: ["sos-bedtime-overstimulation", "sos-night-waking"],
    linkedPlayIds: ["play-reg-breathing-plushie", "play-reg-sound-detective"],
    deepGuide: {
      whatIsHappening:
        "Cuando un niño de 2 años está pasado de cansancio, su cuerpo libera cortisol y adrenalina: parece «hiperactivo» (corre, ríe descontrolado, pelea), pero en realidad está sobrepasado de sueño.",
      familyPhilosophy:
        "El sueño no se exige por orden; se invita preparando el ambiente (luz baja, ritmo predecible y presencia tranquila).",
      stepByStepPlaybook: {
        before:
          "60 minutos antes de dormir: cero pantallas y fin de juegos bruscos o cosquillas intensas.",
        during:
          "Secuencia de aterrizaje de 15 min: bajar luces en casa → presión propioceptiva suave (abrazo firme o masaje lento) → Brush, Book, Bed (cepillado, 1–2 cuentos repetitivos con voz baja, cama).",
        after:
          "Si despierta en la madrugada: luz mínima, voz susurrada («Es de noche, estás segura»), sin juego ni celular.",
      },
      whatNotToDo: [
        "Jugar a «luchitas» o persecuciones justo antes de acostarse.",
        "Negociar 5 cuentos más cada noche (vuelve impredecible el cierre).",
        "Encender luces blancas fuertes o dar comida/pantallas en despertares nocturnos.",
      ],
      battleRule: {
        kind: "non_negotiable",
        explanation:
          "La secuencia de cepillado + descanso nocturno sin pantallas es rutina crítica; dentro de ella puede elegir qué pijama o qué 2 cuentos leer.",
      },
      source: "AAP Healthy Sleep / OMS",
    },
    resources: [
      {
        id: "res-slp-1",
        kind: "music_rhyme",
        title: "Canales de calma auditiva: LuloSaurio y Martha de Llano (solo audio)",
        creatorOrSource: "Ruta Hijos (@mentalbox_pr)",
        deviceTarget: "iphone",
        estimatedMinutes: 5,
        whyItHelps: "Respiración guiada suave para bajar el ritmo cardíaco sin estimular la vista.",
        activeTask: "Pon 1 pista de audio suave con pantalla boca abajo durante el pijama.",
      },
      {
        id: "res-slp-2",
        kind: "official_guide",
        title: "AAP: Brush, Book, Bed — Rutina nocturna basada en evidencia",
        creatorOrSource: "AAP HealthyChildren",
        deviceTarget: "mac",
        estimatedMinutes: 6,
        whyItHelps: "Demuestra cómo una secuencia idéntica reduce despertares y resistencia nocturna.",
        activeTask: "Fija la hora exacta de inicio de luces bajas en /rutinas.",
      },
    ],
    scenarioDrill: {
      id: "drill-sleep-landing",
      prompt:
        "Son las 8:30 p. m., Mariana está pasada de sueño y empieza a correr por toda la sala riendo y tirando cojines. ¿Qué haces primero?",
      options: [
        {
          id: "a",
          label: "Bajas las luces, hablas en susurro y propones 2 min de «empujar la pared» o «tortuga en la cama» antes de leer su cuento.",
          isRecommended: true,
          evidenceFeedback:
            "Excelente: descargas tensión con trabajo propioceptivo lento y señalas al cerebro que inicia el descanso (AAP).",
        },
        {
          id: "b",
          label: "La persigues corriendo para cansarla más rápido.",
          isRecommended: false,
          evidenceFeedback:
            "El juego brusco dispara aún más adrenalina y retrasa la melatonina (AAP Healthy Sleep).",
        },
        {
          id: "c",
          label: "Le pones un video tranquilo en el celular para que se acueste quieta.",
          isRecommended: false,
          evidenceFeedback:
            "La luz azul y el estímulo audiovisual suprimen melatonina y generan peleas al apagar (OMS / AAP).",
        },
      ],
      sosScriptToSave:
        "«Bajamos las luces; tu cuerpo ya necesita descansar. Hagamos 2 minutos de tortuga y luego leemos tu cuento.»",
      source: "AAP Healthy Sleep / OMS",
    },
  },
  {
    id: "mod-feeding-ellyn-satter",
    areaId: "alimentacion",
    stageLabel: "24–36 meses",
    level: "Intermedio",
    title: "Alimentación sin Luchas (Ellyn Satter)",
    subtitle: "Cómo manejar rechazo de comida o «solo quiero X» sin ruegos ni menú paralelo.",
    deviceTarget: "mac",
    estimatedMinutes: 8,
    linkedSosProtocolIds: ["sos-food-refusal"],
    linkedPlayIds: ["play-fine-spoon-transfer"],
    deepGuide: {
      whatIsHappening:
        "Alrededor de los 2 años el ritmo de crecimiento desacelera respecto al primer año y aparece la neofobia alimentaria (desconfianza natural a alimentos nuevos). Su apetito varía mucho de un día a otro.",
      familyPhilosophy:
        "División de Responsabilidades (Ellyn Satter): los padres deciden QUÉ, CUÁNDO y DÓNDE se come; Mariana decide SI come y CUÁNTO come.",
      stepByStepPlaybook: {
        before:
          "Espacia meriendas 2–3 horas antes de comidas principales y sirve siempre porciones pequeñas incluyendo 1 alimento familiar/seguro en el mismo plato.",
        during:
          "Come con ella en la mesa sin pantallas ni comentarios de presión («un bocado más por mamá»). Si dice «solo quiero X», valida sin cocinar menú paralelo.",
        after:
          "Si tira comida, retira el plato con calma neutra («La comida se queda en la mesa; ya terminaste») y espera a la siguiente comida programada.",
      },
      whatNotToDo: [
        "Rogar, hacer «avioncito», negociar postres o premiar con dulces por comer verduras.",
        "Cocinar un segundo plato aparte cuando rechaza la cena familiar.",
        "Usar celular o TV en la mesa para que coma distraída (desconecta señales de saciedad).",
      ],
      battleRule: {
        kind: "unnecessary_offer_choices",
        explanation:
          "El orden y la cantidad que come del plato NO es una batalla; cero pantallas en mesa y sin menú paralelo sí es el marco firme.",
      },
      source: "Ellyn Satter Institute / AAP HealthyChildren",
    },
    resources: [
      {
        id: "res-food-1",
        kind: "official_guide",
        title: "División de Responsabilidades en la Alimentación (sDOR)",
        creatorOrSource: "Ellyn Satter Institute",
        deviceTarget: "mac",
        estimatedMinutes: 10,
        whyItHelps: "Es el estándar de oro clínico para prevenir selectividad alimentaria y luchas en la mesa.",
        activeTask: "Revisa el acuerdo de Alimentación en /manual y compártelo con cuidadores/abuelos.",
      },
      {
        id: "res-food-2",
        kind: "online_course",
        title: "Módulo práctico: Alimentación perceptiva sin presión (1–3 años)",
        creatorOrSource: "AAP HealthyChildren / Nutrición Pediátrica",
        deviceTarget: "mac",
        estimatedMinutes: 20,
        whyItHelps: "Da guiones concretos para cenas difíciles y manejo de dulces con familia extensa.",
        activeTask: "Planifica esta semana 1 alimento seguro por comida junto con el menú familiar.",
      },
    ],
    scenarioDrill: {
      id: "drill-feeding-satter",
      prompt:
        "Sirves lentejas, arroz y aguacate (que suele gustarle). Mariana empuja el plato y dice «¡No quiero, solo quiero galletas!». ¿Qué haces?",
      options: [
        {
          id: "a",
          label: "Respondes con calma: «Hoy la cena es esto; no tienes que comer si no tienes hambre. Aquí tienes aguacate y arroz.» Y sigues cenando tranquilo.",
          isRecommended: true,
          evidenceFeedback:
            "Exacto: sostienes el menú familiar sin presión ni menú paralelo, respetando su autorregulación (Ellyn Satter).",
        },
        {
          id: "b",
          label: "Le dices: «Si te comes 5 cucharadas de lentejas te doy una galleta.»",
          isRecommended: false,
          evidenceFeedback:
            "Premiar con dulces aumenta el valor del dulce y reduce el gusto real por las lentejas (Ellyn Satter / AAP).",
        },
        {
          id: "c",
          label: "Le preparas rápido unos huevos aparte para que no se acueste sin cenar.",
          isRecommended: false,
          evidenceFeedback:
            "El menú paralelo enseña que rechazar la comida familiar logra un plato a la carta (Ellyn Satter).",
        },
      ],
      sosScriptToSave:
        "«Hoy la cena es esto; no tienes que comer si no tienes hambre. En la próxima comida habrá otra opción.»",
      source: "Ellyn Satter Institute / AAP HealthyChildren",
    },
  },
  {
    id: "mod-outings-holidays",
    areaId: "fiestas_salidas",
    stageLabel: "24–36 meses",
    level: "Intermedio",
    title: "Salidas, Transiciones y Fiestas (24 y 31 de Diciembre)",
    subtitle: "Restaurantes, calle, visitas, ruido, trasnocho, regalos y pólvora sin colapso.",
    deviceTarget: "iphone",
    estimatedMinutes: 9,
    linkedSosProtocolIds: [
      "sos-december-holidays",
      "sos-outings-public",
      "sos-hard-transitions",
      "sos-overstimulation",
    ],
    linkedPlayIds: ["play-lang-mystery-bag", "play-fine-clothespins", "play-reg-sound-detective"],
    deepGuide: {
      whatIsHappening:
        "Restaurantes, reuniones navideñas y transiciones combinan demasiados estímulos (ruido, desconocidos, espera, trasnocho y exceso de regalos) para un sistema nervioso de 2 años que solo tolera 10–15 min de espera quieta.",
      familyPhilosophy:
        "Prevenir es 10 veces más fácil que apagar incendios frente a visitas. Protegemos su ritmo (y el de las mascotas) sin entrar en debates con familiares.",
      stepByStepPlaybook: {
        before:
          "Protege la siesta previa, alista el kit de bolsillo sin pantallas (3 ítems rotativos exclusivos de salidas) y acuerda con Viviana turnos de relevo y señal de salida.",
        during:
          "Usa avisos de 2 min antes de transiciones; en fiestas abre 1–2 regalos por bloque y haz pausas de 5 min en un cuarto tranquilo. En calle: mano o coche sin negociación. Si escala en público: salir 2 min afuera.",
        after:
          "Al llegar a casa, baja estímulos rápido y prioriza descanso al día siguiente sin agendas recargadas.",
      },
      whatNotToDo: [
        "Esperar que permanezca sentada 1 hora en un restaurante sin moverse.",
        "Dejarla abrir 10 regalos seguidos a medianoche cuando ya está sobreestimulada.",
        "Justificarte ni debatir técnicas de crianza con familiares en medio de una fiesta.",
      ],
      battleRule: {
        kind: "non_negotiable",
        explanation:
          "Mano/coche en calle, respeto corporal (no obligar a dar besos a visitas) y protección de mascotas ante pólvora son no negociables.",
      },
      source: "AAP HealthyChildren / CDC / AVSAB",
    },
    resources: [
      {
        id: "res-hol-1",
        kind: "official_guide",
        title: "Checklist de salidas + Mom Bag + Kit Dollarcity sin pantallas",
        creatorOrSource: "Ruta Hijos / AAP",
        deviceTarget: "iphone",
        estimatedMinutes: 4,
        whyItHelps: "Te permite revisar en 30 segundos qué llevar antes de salir de casa.",
        activeTask: "Arma hoy una bolsa pequeña con 3 ítems exclusivos para restaurantes/visitas.",
      },
      {
        id: "res-hol-2",
        kind: "podcast",
        title: "Cómo manejar comentarios de familiares en reuniones sin desgaste",
        creatorOrSource: "Manual Vivo / Guiones de Límites",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItHelps: "Prepara frases cortas y amables para no caer en discusiones en diciembre.",
        activeTask: "Elige 1 frase breve de cierre (ej. «Gracias, hoy cuidamos su descanso») y guárdala en favoritos.",
      },
    ],
    scenarioDrill: {
      id: "drill-outings-holidays",
      prompt:
        "24 de diciembre, 10:30 p. m.: música alta, pólvora afuera, 6 regalos sin abrir y Mariana empieza a llorar y taparse los oídos mientras un familiar dice «déjala, es Navidad». ¿Qué haces?",
      options: [
        {
          id: "a",
          label: "Dices amable «Gracias, vamos 5 min a descansar» y la llevas a un cuarto tranquilo con agua; pausan los regalos para mañana y verificas zona segura de Mara/Arya/Micaela.",
          isRecommended: true,
          evidenceFeedback:
            "Impecable: respondes a la sobreestimulación real, proteges sueño/mascotas y evitas debatir con familiares (AAP / AVSAB).",
        },
        {
          id: "b",
          label: "Le das más regalos rápido para distraerla del llanto.",
          isRecommended: false,
          evidenceFeedback:
            "Más estímulos visuales/novedad empeoran el colapso sensorial en un niño sobreestimulado (AAP).",
        },
        {
          id: "c",
          label: "Te pones a explicarle al familiar sobre el cortisol y el sueño infantil mientras Mariana sigue llorando.",
          isRecommended: false,
          evidenceFeedback:
            "Tu prioridad en crisis es regular a tu hija en un espacio tranquilo, no convencer a terceros (CDC).",
        },
      ],
      sosScriptToSave:
        "«Hay mucho ruido y fiesta. Vamos 5 minutos al cuarto tranquilo a tomar agua y respirar.»",
      source: "AAP HealthyChildren / AVSAB",
    },
  },
  {
    id: "mod-pets-coexistence",
    areaId: "mascotas",
    stageLabel: "Mara · Arya · Micaela + 24–36m",
    level: "Experto",
    title: "Convivencia Segura Niño–Mascotas (Perfil Real de Casa)",
    subtitle: "Proteger a Mara (senior), regular a Arya (guardia/correa) y cuidar a Micaela (renal/alturas).",
    deviceTarget: "any",
    estimatedMinutes: 10,
    linkedSosProtocolIds: ["sos-dog-warning", "sos-december-holidays"],
    linkedPlayIds: ["play-reg-sound-detective"],
    deepGuide: {
      whatIsHappening:
        "Un niño de 2 años aún no lee señales sutiles de incomodidad animal (rigidez, bostezo, relamido, orejas atrás) y tiende a abrazar o apoyarse. En nuestra casa esto es crítico: Mara (senior 2012) tiene alerta neurológica/cola y artrosis; Arya tiene miedo/guardia y tira de correa; Micaela tiene antecedente renal y cirugía de ligamentos.",
      familyPhilosophy:
        "Convivencia segura = supervisión activa 100% + gestión del entorno (zonas santuario) + cero castigo a señales de aviso (gruñido es comunicación, no «mal comportamiento»).",
      stepByStepPlaybook: {
        before:
          "Mantén tapetes antideslizantes para Mara, cama intocable lejos del juego de suelo, rutas verticales escalonadas para Micaela y paseo con arnés/correa larga para Arya.",
        during:
          "Si Mariana se acerca al descanso de Mara o Arya muestra tensión: llama al perro a su espacio con calma, retira a Mariana suavemente y coloca barrera física.",
        after:
          "Enseña a Mariana «manos suaves» o «mandar besos desde lejos» y nunca castigues un gruñido o ladrido de miedo.",
      },
      whatNotToDo: [
        "Dejar a Mariana sin supervisión visual directa cerca de las perras o la gata.",
        "Regañar a Arya por gruñir o usar collares de púas/ahogo/eléctricos (empeoran el miedo).",
        "Permitir que Mariana se apoye en las caderas/cola de Mara o persiga a Micaela.",
      ],
      battleRule: {
        kind: "non_negotiable",
        explanation:
          "Respetar el espacio de descanso, comida y cuerpo de Mara, Arya y Micaela es una batalla 100% NO negociable.",
      },
      source: "AVSAB / WSAVA / ISFM",
    },
    resources: [
      {
        id: "res-pet-1",
        kind: "official_guide",
        title: "Protocolo de correa larga + refuerzo positivo para Arya y RCP Canino 7 pasos",
        creatorOrSource: "AVSAB / Bienestar Animal (Mascotas)",
        deviceTarget: "iphone",
        estimatedMinutes: 5,
        whyItHelps: "Guía exacta para paseos sin tirones y primeros auxilios offline en caso de urgencia.",
        activeTask: "Revisa hoy el Kit Viajero de 10 ítems en /cuidados?view=mascotas.",
      },
      {
        id: "res-pet-2",
        kind: "book_reading",
        title: "Comunicación no verbal y señales de calma en perros",
        creatorOrSource: "Educación canina respetuosa (@duan_educacioncanina / AVSAB)",
        deviceTarget: "mac",
        estimatedMinutes: 15,
        whyItHelps: "Entrena tu ojo para detectar tensión en Arya o dolor en Mara antes de que escale.",
        activeTask: "Revisa los pendientes clínicos abiertos de Mara, Arya y Micaela en /mascotas.",
      },
    ],
    scenarioDrill: {
      id: "drill-pets-coexistence",
      prompt:
        "Mara está descansando en su cama, Mariana camina hacia ella para abrazarle el lomo y Mara se pone rígida y aparta la mirada. ¿Qué haces en los primeros 5 segundos?",
      options: [
        {
          id: "a",
          label: "Te interpones suavemente, rediriges a Mariana («El cuerpo de Mara necesita descansar; le mandamos un beso desde aquí») y proteges la zona santuario.",
          isRecommended: true,
          evidenceFeedback:
            "Perfecto: lees la señal temprana de incomodidad/dolor senior de Mara y proteges a ambas sin regañar (AVSAB / WSAVA).",
        },
        {
          id: "b",
          label: "Le dices a Mara «¡Quieta, déjate consentir!» para que se acostumbre a la niña.",
          isRecommended: false,
          evidenceFeedback:
            "Forzar contacto físico a una perra senior con artrosis y alerta lumbar aumenta el dolor y el riesgo de mordida defensiva (AVSAB).",
        },
        {
          id: "c",
          label: "Esperas a ver si Mara gruñe antes de intervenir.",
          isRecommended: false,
          evidenceFeedback:
            "La rigidez y desviar la mirada ya son avisos claros previos al gruñido; intervenir temprano evita sustos (AVSAB).",
        },
      ],
      sosScriptToSave:
        "«El cuerpo de Mara necesita descansar tranquilo. Le mandamos un beso desde aquí y jugamos en el tapete.»",
      source: "AVSAB / WSAVA",
    },
  },
];
