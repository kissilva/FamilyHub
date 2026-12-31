// src/data/skillPlaybooks.ts
// Módulo de enseñanza progresiva de habilidades prácticas y banco de juego con propósito (18–36 meses).
// Fuentes base: CDC "Learn the Signs. Act Early.", AAP HealthyChildren, Montessori práctico en casa y AVSAB.

import type { DeviceTarget } from "@/types/family";

export interface PracticalSkillPlan {
  id: string;
  title: string;
  ageWindow: string;
  readinessCues: string[];
  stepsToTeach: [string, string, string, string];
  dailyPractice5Min: string;
  commonMistakeToAvoid: string;
  source: string;
}

export type PlayArea =
  | 'lenguaje_vocabulario'
  | 'motricidad_fina'
  | 'regulacion_emocional'
  | 'juego_autonomo';

export interface PurposefulPlayItem {
  id: string;
  area: PlayArea;
  title: string;
  durationMin: number;
  deviceTarget?: DeviceTarget;
  readinessCues?: string[];
  materialsAtHome: string[];
  howToPlay: string[];
  skillDeveloped: string;
  source: string;
}

export function getPlayMicroTasks(item: PurposefulPlayItem): [string, string, string] {
  const firstMaterial = item.materialsAtHome[0] ?? "materiales seguros de casa";
  const coreAction = item.howToPlay[0] ?? item.skillDeveloped;
  return [
    `Preparar en 1 min: ${firstMaterial} en zona segura sin pantallas.`,
    `Practicar ${item.durationMin} min: ${coreAction}`,
    `Cerrar con autonomía: guardar juntos y nombrar 1 logro (${item.skillDeveloped}).`,
  ];
}

export function getSkillMicroTasks(plan: PracticalSkillPlan): [string, string, string] {
  return [
    `Observar señal de preparación: ${plan.readinessCues[0] ?? plan.ageWindow}`,
    `Micro-práctica de 5 min: ${plan.dailyPractice5Min}`,
    `Evitar hoy: ${plan.commonMistakeToAvoid}`,
  ];
}

export function getPlayReadinessCues(item: PurposefulPlayItem): string[] {
  if (item.readinessCues && item.readinessCues.length > 0) {
    return item.readinessCues;
  }
  switch (item.area) {
    case "lenguaje_vocabulario":
      return [
        "Señala objetos cotidianos y disfruta imitar sonidos o palabras nuevas.",
        "Mantiene atención conjunta 3–5 minutos cuando narras con calma.",
      ];
    case "motricidad_fina":
      return [
        "Sostiene objetos pequeños con pinza sin llevárselos constantemente a la boca.",
        "Muestra curiosidad por abrir, trasvasar o encajar objetos de casa.",
      ];
    case "regulacion_emocional":
      return [
        "Se encuentra en momento tranquilo (no en pico de pataleta) para practicar el juego.",
        "Imita gestos simples como soplar, abrazar o escuchar sonidos del entorno.",
      ];
    case "juego_autonomo":
      return [
        "Explora 5–10 minutos en zona segura mientras el adulto permanece cerca.",
        "Disfruta clasificar, destapar o rescatar objetos sencillos.",
      ];
  }
}

export const PRACTICAL_SKILL_PLANS: PracticalSkillPlan[] = [
  {
    id: 'skill-hand-street',
    title: 'Dar la mano en la calle',
    ageWindow: '18–36 meses',
    readinessCues: [
      'Camina con estabilidad y tiende a correr hacia estímulos nuevos.',
      'Entiende instrucciones simples de 1 paso ("ven", "para", "dame la mano").',
      'Disfruta imitar roles adultos al salir de casa.',
    ],
    stepsToTeach: [
      'Paso 1 (En casa, sin riesgo): Practicar el juego "Luz roja / Luz verde" tomados de la mano por el pasillo para asociar el contacto con juego y no con restricción.',
      'Paso 2 (Antes de cruzar la puerta): Establecer la regla visual en el tapete de entrada: "Cuando se abre esta puerta, mano con mano".',
      'Paso 3 (Tramos cortos reales): Caminar 1 cuadra corta celebrando el logro específico ("¡Qué bien me diste la mano al pasar la esquina!") y ofrecer elección controlada ("¿mano derecha o izquierda?").',
      'Paso 4 (Transferencia de control): En zonas seguras (parque o andén amplio sin carros), practicar soltar la mano con consigna clara ("aquí puedes caminar sola hasta ese árbol") para que entienda cuándo sí y cuándo no.',
    ],
    dailyPractice5Min:
      'Antes de salir al ascensor o a la calle, jugar 2 minutos a "pegamento mágico en las manos" y caminar juntos hasta la puerta.',
    commonMistakeToAvoid:
      'Negociar en medio del peligro o jalar el brazo bruscamente hacia arriba (riesgo de subluxación de codo / "codo de niñera").',
    source: 'AAP HealthyChildren (Pedestrian Safety & Nursemaid Elbow) / CDC Essentials for Parenting',
  },
  {
    id: 'skill-car-seat',
    title: 'Aceptar la silla del carro sin pelea',
    ageWindow: '18–36 meses',
    readinessCues: [
      'Puede trepar a muebles bajos con supervisión.',
      'Quiere hacer cosas "solita" y se resiste cuando la sientan de golpe.',
      'Reconoce secuencias cortas ("primero clic, luego arrancamos").',
    ],
    stepsToTeach: [
      'Paso 1 (Juego simbólico en casa): Practicar abrochar un peluche en una silla o cochecito diciendo "clic, seguro para viajar".',
      'Paso 2 (Autonomía al subir): Permitir que suba sola al asiento del carro (con apoyo de seguridad) para eliminar la sensación de ser forzada.',
      'Paso 3 (Rol activo en el arnés): Darle una micro-tarea fija, como pasar sus brazos por las correas o presionar el broche del pecho una vez tú lo encajas.',
      'Paso 4 (Ritual de inicio): Vincular el "clic" final con una canción corta fija o la entrega de 1 juguete blando exclusivo del carro antes de encender el motor.',
    ],
    dailyPractice5Min:
      'En casa, practicar 3 minutos abrochar y desabrochar una hebilla de morral o correa de peluche celebrando el sonido "clic".',
    commonMistakeToAvoid:
      'Arrancar el carro "solo una cuadra" sin abrochar o ceder al celular cada vez que protesta, lo que refuerza el berrinche como llave para obtener pantalla.',
    source: 'AAP HealthyChildren (Car Seat Safety) / Montessori práctico en casa',
  },
  {
    id: 'skill-tidy-toys',
    title: 'Recoger juguetes y autonomía básica',
    ageWindow: '18–36 meses',
    readinessCues: [
      'Sabe meter y sacar objetos de un recipiente.',
      'Imita acciones domésticas (limpiar, guardar, llevar cosas).',
      'Comprende dónde va un objeto si tiene un lugar fijo visible.',
    ],
    stepsToTeach: [
      'Paso 1 (Menos es más): Dejar disponibles solo 4–6 juguetes a la vez en canastos bajos y abiertos; demasiados juguetes paralizan a un niño de 2 años.',
      'Paso 2 (Modelado lado a lado): No dar la orden desde lejos; agacharse y guardar juntos ("Tú guardas los bloques rojos, yo los azules").',
      'Paso 3 (Consigna concreta y lúdica): Cambiar "recoge todo" por micro-metas ("Vamos a llevar los 3 carros a su garaje antes de que termine esta canción").',
      'Paso 4 (Cierre de ciclo): Convertir el guardado en el puente natural hacia la siguiente actividad ("Guardamos los cuentos y pasamos a cenar").',
    ],
    dailyPractice5Min:
      'Hacer un "rescate de 3 juguetes" antes del baño o la cena, cantando la misma canción corta mientras ambos guardan.',
    commonMistakeToAvoid:
      'Pedir que recoja sola cuando está exhausta o dar órdenes abstractas ("ordena tu cuarto") que superan su función ejecutiva actual.',
    source: 'Montessori práctico en casa / CDC "Learn the Signs. Act Early." (24–30 meses)',
  },
  {
    id: 'skill-use-words',
    title: 'Pedir con palabras en lugar de gritar o llorar',
    ageWindow: '20–36 meses',
    readinessCues: [
      'Señala lo que quiere y usa al menos palabras sueltas o gestos claros.',
      'Se frustra cuando no la entienden de inmediato.',
      'Imita sonidos y palabras cortas que escucha repetidamente.',
    ],
    stepsToTeach: [
      'Paso 1 (Pausa de traducción): Cuando señale llorando, bajar a su altura, mantener calma y darle la frase exacta de 1–2 palabras: "Quieres agua. Di: agua, por favor".',
      'Paso 2 (Espera de 5 segundos): Darle espacio real para intentar imitar el sonido o gesto sin apresurarla ni interrumpirla.',
      'Paso 3 (Refuerzo inmediato): En cuanto intente cualquier aproximación verbal o gesto calmado, entregar lo pedido y validar ("¡Me dijiste agua! Así te entiendo súper bien").',
      'Paso 4 (Práctica en calma): Usar palabras funcionales clave todo el día ("ayuda", "más", "no quiero", "espera") en situaciones sin estrés para que estén disponibles cuando haya frustración.',
    ],
    dailyPractice5Min:
      'Durante la merienda, ofrecer porciones pequeñas para generar 3–4 oportunidades naturales de pedir "más", "agua" o "abre".',
    commonMistakeToAvoid:
      'Exigir frases largas o "no te doy nada hasta que dejes de llorar y hables bien" en pleno pico emocional (el cerebro bloqueado no puede articular lenguaje nuevo).',
    source: 'CDC "Learn the Signs. Act Early." / AAP HealthyChildren (Language Development)',
  },
  {
    id: 'skill-wait-short-no',
    title: 'Esperar turno y tolerar un "no" corto',
    ageWindow: '24–36 meses',
    readinessCues: [
      'Comprende la secuencia básica "primero esto, luego aquello".',
      'Muestra deseo fuerte de inmediatez y protesta ante límites.',
      'Puede mantener atención en una actividad simple por 2–3 minutos.',
    ],
    stepsToTeach: [
      'Paso 1 (Micro-esperas exitosas): Empezar con esperas de 10 a 15 segundos visibles ("Termino de servir el agua, cuento hasta 5 y te ayudo").',
      'Paso 2 (Ancla visual o motora): Darle algo concreto qué hacer mientras espera ("Sostén esta cuchara mientras mamá termina de cortar").',
      'Paso 3 (El "no" con alternativa clara): Formular el límite diciendo qué SÍ puede hacer ("No podemos abrir el yogur ahora; puedes comer manzana o esperar al desayuno").',
      'Paso 4 (Turnos cortos en juego): Practicar "mi turno / tu turno" rodando una pelota o apilando bloques de a uno, aumentando gradualmente la espera a 1–2 minutos.',
    ],
    dailyPractice5Min:
      'Jugar 5 minutos a construir una torre turnándose bloque por bloque diciendo en voz alta: "Tu turno... ahora mi turno".',
    commonMistakeToAvoid:
      'Decir "no" y luego ceder tras 2 minutos de llanto (enseña que llorar más fuerte anula el "no") o prometer "ya voy" y tardar 10 minutos.',
    source: 'AAP HealthyChildren (Healthy Discipline) / CDC Essentials for Parenting Toddlers',
  },
  {
    id: 'skill-pet-space',
    title: 'Respetar el espacio de las mascotas (perros y gato)',
    ageWindow: '18–36 meses',
    readinessCues: [
      'Siente curiosidad por acercarse, abrazar o tocar a los animales.',
      'Aún no mide la fuerza de sus manos ni lee señales de incomodidad animal.',
      'Puede seguir reglas espaciales simples ("hasta aquí", "manos quietas").',
    ],
    stepsToTeach: [
      'Paso 1 (Zonas intocables): Enseñar que las camas, platos de comida y arenero son "zonas de descanso" donde las personas nunca entran ni tocan.',
      'Paso 2 (Mirar con los ojos): Normalizar que saludar a Mara, Arya o Micaela significa saludar de lejos con la mano ("Hola Arya desde aquí") en lugar de tocarlas.',
      'Paso 3 (Práctica de tacto suave en peluche): Entrenar "mano abierta y suave" únicamente en un perro de peluche, nunca practicando sobre animales con dolor crónico o miedo.',
      'Paso 4 (Lectura simple de señales): Narrar el lenguaje del animal sin regaño ("Mira, Micaela se fue a su escondite, eso significa que quiere estar sola").',
    ],
    dailyPractice5Min:
      'Jugar 3 minutos con un peluche a "saludar de lejos" y "dejar dormir al perrito en su cama" mientras el adulto refuerza la regla.',
    commonMistakeToAvoid:
      'Forzar interacciones ("ve y dale un besito a Mara") o asumir que porque la niña "ya aprendió" se puede bajar la supervisión o quitar barreras físicas.',
    source: 'AVSAB (Bite Prevention & Child-Pet Safety) / AAP HealthyChildren (Pets and Children)',
  },
];

export const PURPOSEFUL_PLAY_BANK: PurposefulPlayItem[] = [
  // 1. Lenguaje y vocabulario (3)
  {
    id: 'play-lang-mystery-bag',
    area: 'lenguaje_vocabulario',
    title: 'La bolsa misteriosa de la casa',
    durationMin: 7,
    materialsAtHome: ['1 bolsa de tela o funda de almohada', '4–5 objetos seguros conocidos (cuchara, media, cepillo, carrito, manzana)'],
    howToPlay: [
      'Mete los objetos en la bolsa sin que ella vea.',
      'Invítala a meter la mano, tocar uno sin sacarlo y adivinar qué es.',
      'Al sacarlo, nombra el objeto y agrega una acción o cualidad ("¡Cuchara! Sirve para comer sopa, es fría").',
    ],
    skillDeveloped: 'Vocabulario funcional, asociación táctil-verbal y expansión de frases de 2–3 palabras.',
    source: 'Montessori práctico en casa (Stereognostic Bag) / CDC',
  },
  {
    id: 'play-lang-photo-story',
    area: 'lenguaje_vocabulario',
    title: 'Álbum de fotos reales en papel o álbum impreso',
    durationMin: 8,
    materialsAtHome: ['5–6 fotos impresas de la familia, mascotas o salidas recientes'],
    howToPlay: [
      'Extiende 3 fotos sobre la mesa o alfombra.',
      'Haz preguntas abiertas simples ("¿Quién está aquí?", "¿Qué está haciendo papá?").',
      'Repite lo que ella diga agregando 1 palabra más (si dice "perro", responde "sí, perro durmiendo").',
    ],
    skillDeveloped: 'Narración temprana, memoria autobiográfica y conversación por turnos (serve and return).',
    source: 'CDC "Learn the Signs. Act Early." / AAP HealthyChildren',
  },
  {
    id: 'play-lang-echo-cup',
    area: 'lenguaje_vocabulario',
    title: 'Eco divertido con tubos de cartón',
    durationMin: 5,
    materialsAtHome: ['2 tubos de cartón (de papel cocina o higiénico)'],
    howToPlay: [
      'Usa un tubo como megáfono y di una palabra cotidiana en voz suave, grave o aguda.',
      'Invítala a repetirla por su tubo y alternen turnos.',
      'Incluye sonidos de animales, verbos ("salta", "duerme") y palabras difíciles de forma lúdica.',
    ],
    skillDeveloped: 'Articulación fonética, discriminación auditiva y toma de turnos comunicativos.',
    source: 'AAP HealthyChildren (Early Literacy & Speech)',
  },

  // 2. Motricidad fina (3)
  {
    id: 'play-fine-spoon-transfer',
    area: 'motricidad_fina',
    title: 'Trasvase con cuchara',
    durationMin: 8,
    materialsAtHome: ['2 recipientes plásticos pequeños', '1 cuchara sopera', 'Pasta seca grande (macarrones o tornillos) o tapas grandes'],
    howToPlay: [
      'Coloca los elementos en el recipiente izquierdo y deja el derecho vacío.',
      'Muestra lento y en silencio cómo pasar de izquierda a derecha usando la cuchara.',
      'Deja que repita a su ritmo; si se cae algo, indícale cómo recogerlo con pinza de dedos.',
    ],
    skillDeveloped: 'Coordinación ojo-mano, agarre de cuchara y preparación para comer sola sin derrames.',
    source: 'Montessori práctico en casa (Vida Práctica)',
  },
  {
    id: 'play-fine-clothespins',
    area: 'motricidad_fina',
    title: 'Pinzas alrededor del tazón',
    durationMin: 6,
    materialsAtHome: ['1 recipiente plástico de borde firme', '6–8 pinzas de ropa suaves'],
    howToPlay: [
      'Engancha las pinzas en el borde del tazón y pídele primero que las quite una por una (es más fácil quitar que poner).',
      'Cuando domine quitarlas, muéstrale cómo apretar con pulgar e índice para volver a ponerlas.',
      'Cuenten juntos cuántas pinzas lograron colocar.',
    ],
    skillDeveloped: 'Fuerza de pinza trípode (base para abotonar ropa, subir cremalleras y sostener crayolas).',
    source: 'Montessori práctico en casa / CDC (24–36 meses)',
  },
  {
    id: 'play-fine-threading',
    area: 'motricidad_fina',
    title: 'Collar de tubos de pasta o aros',
    durationMin: 10,
    materialsAtHome: ['1 cordón de zapato con punta firme o 1 cuchara de palo', 'Pasta tipo rigatoni o tubos de cartón cortados en anillos'],
    howToPlay: [
      'Si usa cuchara de palo clavada en un poco de plastilina, ensartar anillos de cartón o pasta de arriba hacia abajo.',
      'Como nivel siguiente, ensartar pasta grande en un cordón con un nudo grueso al final.',
      'Celebrar la concentración más que el resultado final.',
    ],
    skillDeveloped: 'Coordinación bilateral (una mano sostiene, la otra ensarta) y precisión de dedos.',
    source: 'CDC "Learn the Signs. Act Early." / Montessori práctico en casa',
  },

  // 3. Regulación emocional / calma (3)
  {
    id: 'play-reg-blow-ball',
    area: 'regulacion_emocional',
    title: 'Carrera de soplido lento',
    durationMin: 5,
    materialsAtHome: ['1 bolita de papel liviano o mota de algodón', 'Cinta de enmascarar para marcar una meta en la mesa'],
    howToPlay: [
      'Marca una línea de meta en la mesa o el piso.',
      'Muestra cómo tomar aire por la nariz y soplar largo y suave para mover la bolita hasta la meta.',
      'Prueba soplar "como viento suave" vs. "como viento fuerte" para sentir la diferencia.',
    ],
    skillDeveloped: 'Control de la exhalación prolongada (herramienta física de autorregulación para momentos de llanto o rabia).',
    source: 'AAP HealthyChildren (Emotional Regulation & Calm-Down Strategies)',
  },
  {
    id: 'play-reg-breathing-plushie',
    area: 'regulacion_emocional',
    title: 'El peluche que sube y baja',
    durationMin: 5,
    materialsAtHome: ['1 peluche liviano favorito', '1 tapete o cama'],
    howToPlay: [
      'Acuéstense boca arriba y coloquen el peluche sobre la barriga.',
      'Respiren profundo para que el peluche "suba en el ascensor" y boten el aire despacio para que "baje".',
      'Repitan 4–5 veces antes de la siesta o después de un momento agitado.',
    ],
    skillDeveloped: 'Respiración diafragmática consciente y conciencia corporal para bajar activación.',
    source: 'AAP HealthyChildren / Mindful Parenting Practices',
  },
  {
    id: 'play-reg-sound-detective',
    area: 'regulacion_emocional',
    title: 'Detective de 3 sonidos',
    durationMin: 5,
    materialsAtHome: ['Ninguno (solo el entorno de casa o ventana)'],
    howToPlay: [
      'Siéntense juntos en un rincón tranquilo y pongan las manos detrás de las orejas.',
      'Susurra: "Vamos a buscar 3 sonidos escondidos".',
      'Escuchen en silencio 20 segundos y nombren en voz baja lo que oyen (nevera, pájaro, carro lejos, reloj).',
    ],
    skillDeveloped: 'Atención plena, desaceleración sensorial y transición suave hacia la calma.',
    source: 'CDC / Montessori práctico en casa (Juego del Silencio)',
  },

  // 4. Juego autónomo (ideal para trabajo remoto) (3)
  {
    id: 'play-auto-lids-containers',
    area: 'juego_autonomo',
    title: 'Estación de tapas y recipientes',
    durationMin: 10,
    materialsAtHome: ['4–5 recipientes plásticos de cocina de distintos tamaños con sus tapas'],
    howToPlay: [
      'Entrega los recipientes abiertos y las tapas mezcladas en una bandeja o tapete.',
      'Muestra una vez cómo buscar la tapa que encaja y cerrar el recipiente.',
      'Retírate a un metro de distancia (o a tu escritorio visible) y déjala explorar sin corregirla.',
    ],
    skillDeveloped: 'Resolución de problemas, discriminación de tamaños y concentración independiente.',
    source: 'Montessori práctico en casa (Juego heurístico)',
  },
  {
    id: 'play-auto-tape-rescue',
    area: 'juego_autonomo',
    title: 'Rescate con cinta de enmascarar',
    durationMin: 10,
    materialsAtHome: ['Cinta de enmascarar (masking tape)', '4–5 muñecos o carritos plásticos'],
    howToPlay: [
      'Pega los juguetes sobre una bandeja, pared baja o piso usando tiras cortas de cinta (deja una pequeña pestaña doblada al inicio).',
      'Dile: "Los animales quedaron atrapados, ¿puedes rescatarlos y ponerlos en el canasto?".',
      'Déjala despegar a su ritmo mientras trabajas cerca.',
    ],
    skillDeveloped: 'Juego sostenido sin adulto, persistencia ante pequeños retos y motricidad fina.',
    source: 'Montessori práctico en casa / AAP (Independent Play)',
  },
  {
    id: 'play-auto-sock-color-sort',
    area: 'juego_autonomo',
    title: 'Clasificación de medias o tapas por color',
    durationMin: 8,
    materialsAtHome: ['6–8 pares de medias limpias de colores contrastantes (o tapas plásticas grandes)', '2 recipientes o platos plásticos'],
    howToPlay: [
      'Coloca una media/tapa de referencia en cada recipiente (ej. blanco en uno, oscuro en otro).',
      'Muestra cómo poner 2 ejemplos y déjale el resto en una pila central.',
      'No interrumpas si cambia su propio criterio de orden; el objetivo es el foco autónomo.',
    ],
    skillDeveloped: 'Clasificación lógica temprana, autonomía de juego y tolerancia a estar entretenida sola.',
    source: 'Montessori práctico en casa / CDC "Learn the Signs. Act Early."',
  },
];
