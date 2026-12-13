export type FamilyPillarId =
  | "desarrollo"
  | "emocional_proteccion"
  | "padres_pareja"
  | "sistema_familiar"
  | "bienestar_animal"
  | "educacion_vida";

export interface FamilyPillarMeta {
  id: FamilyPillarId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  emoji: string;
}

export const FAMILY_PILLARS: FamilyPillarMeta[] = [
  {
    id: "desarrollo",
    number: 1,
    title: "Crianza y desarrollo infantil",
    shortTitle: "Desarrollo",
    description:
      "Acompañar cada etapa física, cognitiva, emocional y social con expectativas apropiadas para la edad.",
    emoji: "🌱",
  },
  {
    id: "emocional_proteccion",
    number: 2,
    title: "Educación emocional y protección",
    shortTitle: "Emoción y Protección",
    description:
      "Autonomía, autoestima, resiliencia, consentimiento, prevención de abuso/bullying y pensamiento crítico.",
    emoji: "🛡️",
  },
  {
    id: "padres_pareja",
    number: 3,
    title: "Desarrollo de los padres y pareja",
    shortTitle: "Padres y Pareja",
    description:
      "Hábitos, paciencia, comunicación, heridas de infancia, finanzas, corresponsabilidad y acuerdos.",
    emoji: "🤝",
  },
  {
    id: "sistema_familiar",
    number: 4,
    title: "Sistema familiar y relaciones",
    shortTitle: "Familia Extensa",
    description:
      "Límites saludables con familiares, coherencia entre padres, abuelos y cuidadores.",
    emoji: "🏡",
  },
  {
    id: "bienestar_animal",
    number: 5,
    title: "Bienestar animal y convivencia",
    shortTitle: "Mascotas",
    description:
      "Salud, etología y calidad de vida de Mara, Arya y Micaela en convivencia segura con los niños.",
    emoji: "🐾",
  },
  {
    id: "educacion_vida",
    number: 6,
    title: "Educación para la vida",
    shortTitle: "Vida y Finanzas",
    description:
      "Hábitos saludables, educación financiera, criterio digital, creatividad y autonomía práctica.",
    emoji: "🧭",
  },
];

export interface LifeStagePlan {
  id: string;
  ageRange: string;
  title: string;
  minMonths: number;
  maxMonths: number;
  whatToExpect: string[];
  skillsToBuild: string[];
  keyConversations: string[];
  parentFocus: string;
  watchOuts: string[];
}

export const LIFE_STAGE_PLANS: LifeStagePlan[] = [
  {
    id: "stage-0-12m",
    ageRange: "0 a 12 meses",
    title: "Apego seguro, sueño seguro y exploración sensorial",
    minMonths: 0,
    maxMonths: 11,
    whatToExpect: [
      "El llanto es su único lenguaje de necesidad: responder con calma construye seguridad, nunca 'malcría'.",
      "Desde los 6 meses inicia alimentación complementaria perceptiva (OMS) y exploración motora en el suelo.",
    ],
    skillsToBuild: [
      "Vínculo seguro con Andrés y Viviana mediante contacto, juego cara a cara y rutinas predecibles.",
      "Cero pantallas recreativas (<18m, AAP/OMS).",
    ],
    keyConversations: [
      "Anticipar en voz suave cada cuidado corporal (cambio de pañal, baño) para sembrar respeto desde el inicio.",
    ],
    parentFocus:
      "Proteger el descanso de ambos padres por turnos, definir visitas posparto cortas y mantener un ritual exclusivo de 15 min diarios con Mariana.",
    watchOuts: [
      "Sobrecarga mental de Viviana sin relevo nocturno.",
      "Introducir al recién nacido a Mara, Arya y Micaela sin desensibilización previa ni barreras seguras.",
    ],
  },
  {
    id: "stage-12-24m",
    ageRange: "1 a 2 años (Etapa actual de Mariana)",
    title: "Explosión del lenguaje, apego intenso y primera autonomía",
    minMonths: 12,
    maxMonths: 23,
    whatToExpect: [
      "Picos de apego intenso (especialmente ante teletrabajo o cambios) y rabietas cortas por frustración: su corteza prefrontal apenas madura.",
      "Juego independiente realista de 5 a 15 minutos; aprende imitando tus acciones reales.",
    ],
    skillsToBuild: [
      "Ofrecer 2 opciones acotadas para reducir luchas de poder.",
      "Autonomía sin sobreprotección: dejarla intentar comer, quitarse medias o subir escalones con supervisión proporcional.",
      "Nombres anatómicos reales (vulva, pene, pecho, nalgas) y libertad para saludar sin besos forzados.",
    ],
    keyConversations: [
      "«Todas las emociones son válidas, pero no todas las conductas son aceptables.»",
      "Despedidas claras y breves antes de reuniones/gimnasio (nunca desaparecer a escondidas).",
    ],
    parentFocus:
      "Llenar el 'tanque de conexión' 15–20 min sin celular antes de trabajar; aplicar libertad con conciencia del contexto sin exigir rigidez adulta por horas.",
    watchOuts: [
      "Usar pantallas como niñera fija durante videollamadas diarias.",
      "Hacer por ella cosas que ya puede intentar sola (transmitir miedo heredado).",
      "Permitir que se acerque a la cama de Mara o a los recursos de Arya sin supervisión a 30 cm.",
    ],
  },
  {
    id: "stage-2-3y",
    ageRange: "2 a 3 años",
    title: "Autoafirmación, límites claros y llegada/vínculo con hermano",
    minMonths: 24,
    maxMonths: 35,
    whatToExpect: [
      "Uso frecuente del '¡no!' y '¡yo sola!' como señal sana de identidad propia.",
      "Posibles celos o regresiones breves con el Segundo Bebé (es normal y pasajero).",
    ],
    skillsToBuild: [
      "Consecuencias lógicas inmediatas y primeros gestos de reparación después de la calma.",
      "Control de esfínteres respetuoso basado en señales de madurez (sin presión ni castigos).",
      "Concepto básico de 'esperar turno' y 'cuidar las cosas' (semilla de responsabilidad).",
    ],
    keyConversations: [
      "Diferencia entre sorpresas (alegres y temporales) y secretos (nunca sobre el cuerpo).",
      "Validar si a veces le molesta el bebé: «A veces el bebé llora mucho y cansa; está bien sentir eso, no te dejo empujarlo.»",
    ],
    parentFocus:
      "Preparar transición al jardín (~3 años) con adaptación gradual; sostener la regla de canasta de celulares en la cena.",
    watchOuts: [
      "Etiquetar a Mariana como 'la grande' obligándola a ceder siempre ante el bebé.",
      "Amenazas de abandono («si no vienes, te dejo») de adultos o familia extensa.",
    ],
  },
  {
    id: "stage-3-5y",
    ageRange: "3 a 5 años (Preescolar)",
    title: "Empatía, juego simbólico, criterio inicial y primeros hábitos",
    minMonths: 36,
    maxMonths: 59,
    whatToExpect: [
      "Gran curiosidad ('¿por qué?'), imaginación intensa y primeros amigos en el jardín.",
      "Mayor capacidad de negociar, esperar y seguir normas de convivencia en lugares silenciosos.",
    ],
    skillsToBuild: [
      "Resolución guiada de conflictos con pares y asertividad («no me gusta, para»).",
      "Privacidad corporal y transición progresiva al baño independiente según su comodidad.",
      "Primera noción de dinero: alcancía simple (ahorrar / gastar / compartir) y diferenciar deseo vs. necesidad.",
    ],
    keyConversations: [
      "Identificar sus 3–5 adultos de confianza y qué hacer si alguien la hace sentir incómoda.",
      "Uso acompañado y limitado de pantallas (distinguiendo aprender/crear vs. solo consumir).",
    ],
    parentFocus:
      "Modelar calma al conducir, cómo hablamos de otras personas y cómo reparamos cuando cometemos un error.",
    watchOuts: [
      "Confundir rendimiento escolar temprano o buenas notas con valor personal.",
      "Sobreproteger en el parque impidiendo que evalúe riesgos físicos razonables.",
    ],
  },
  {
    id: "stage-6-9y",
    ageRange: "6 a 9 años (Escolar)",
    title: "Pensamiento crítico, habilidades prácticas y prevención de bullying",
    minMonths: 60,
    maxMonths: 119,
    whatToExpect: [
      "Importancia creciente del grupo de amigos, sentido de justicia y comparación social.",
      "Capacidad de asumir responsabilidades domésticas reales y proyectos creativos.",
    ],
    skillsToBuild: [
      "Identificar bullying físico, verbal y exclusión; actuar como víctima, testigo o si comete un error.",
      "Educación financiera práctica: pequeña mesada/presupuesto para practicar decisiones y consecuencias.",
      "Lectura crítica frente a publicidad, videojuegos y pantallas (aún sin redes sociales abiertas).",
    ],
    keyConversations: [
      "Educación sexual clara y sin tabúes adaptada a sus preguntas reales.",
      "«Si te metes en un problema, dímelo primero: no te voy a destruir a gritos, vamos a resolverlo juntos.»",
    ],
    parentFocus:
      "Acompañar tareas sin hacerlas por ellos; celebrar esfuerzo, curiosidad y honestidad por encima de la perfección.",
    watchOuts: [
      "Entregar smartphone propio con redes sociales sin madurez ni acuerdos claros.",
      "Minimizar conflictos escolares diciendo 'no le pares bolas' sin dar herramientas.",
    ],
  },
  {
    id: "stage-10-18y",
    ageRange: "10 a 18 años (Preadolescencia y Adolescencia)",
    title: "Criterio propio, mundo digital, relaciones sanas y vida adulta",
    minMonths: 120,
    maxMonths: 216,
    whatToExpect: [
      "Búsqueda natural de independencia, privacidad y pertenencia grupal; cambios hormonales y emocionales.",
      "Exposición real a redes sociales, presión social, sexualidad, alcohol/drogas y consumo.",
    ],
    skillsToBuild: [
      "Autonomía digital progresiva basada en madurez y criterio (privacidad, grooming, comparación social, pornografía).",
      "Relaciones afectivas sanas, consentimiento, manejo de presión de grupo y prevención de consumo.",
      "Finanzas personales reales (ahorro, presupuesto, trabajo, evitar aparentar una vida que no se lleva) y salud mental.",
    ],
    keyConversations: [
      "Conversaciones abiertas sin sermones sobre drogas, sexualidad, inseguridad, dinero y salud mental.",
      "Pacto de rescate incondicional: «Si alguna vez estás en una situación insegura, llámame a cualquier hora; primero te recojo a salvo, después hablamos.»",
    ],
    parentFocus:
      "Pasar de 'gerente' a 'mentor de confianza': mantener el vínculo seguro para que quieran volver a casa por elección, no por dependencia.",
    watchOuts: [
      "Control autoritario que empuje a ocultar problemas en lugar de pedir ayuda.",
      "Ignorar señales sostenidas de ansiedad, aislamiento o tristeza profunda.",
    ],
  },
];

export interface PracticalActivity {
  id: string;
  title: string;
  pillar: FamilyPillarId;
  durationLabel: string;
  bestMoment: "Teletrabajo / Casa" | "Conexión 15 min" | "Oficios juntos" | "Fin de semana / Parque" | "Mascotas";
  ageRange: string;
  objective: string;
  steps: string[];
  parentTip: string;
}

export const PRACTICAL_ACTIVITIES: PracticalActivity[] = [
  {
    id: "act-ayudante-ropa",
    title: "Ayudante real de lavandería (medias por color)",
    pillar: "educacion_vida",
    durationLabel: "15 min",
    bestMoment: "Oficios juntos",
    ageRange: "18–36 meses",
    objective: "Fomentar autonomía, clasificación cognitiva y sentido de pertenencia mientras haces oficios.",
    steps: [
      "Pon la cesta de ropa limpia en el suelo junto a Mariana.",
      "Pídele que pase las prendas una a una o junte las medias grandes con las pequeñas.",
      "Describe su esfuerzo sin exagerar elogios vacíos: «Me ayudaste a sacar todas las medias, ahora terminamos más rápido».",
    ],
    parentTip: "A los 22 meses sentirse útil calma mucho más el apego demandante que jugar sola lejos de ti.",
  },
  {
    id: "act-caja-rotativa",
    title: "Caja de tesoros rotativa (solo para videollamadas)",
    pillar: "desarrollo",
    durationLabel: "10–15 min",
    bestMoment: "Teletrabajo / Casa",
    ageRange: "18–30 meses",
    objective: "Sostener foco breve y motricidad fina sin pantallas durante bloques cortos de trabajo.",
    steps: [
      "Guarda 4 objetos cotidianos seguros que NO vea el resto del día (frascos con tapa de rosca, pinzas grandes, tubo de cartón con pelotas, cintas de colores).",
      "Sácala únicamente cuando necesites 15 minutos de foco cerca de ella.",
      "Al terminar el bloque, la guardan juntos para mantener la novedad.",
    ],
    parentTip: "Rota el contenido cada 3 días; si siempre está a la vista, pierde su efecto en 24 horas.",
  },
  {
    id: "act-tanque-conexion",
    title: "Ritual «Tanque lleno» antes de trabajar o entrenar",
    pillar: "emocional_proteccion",
    durationLabel: "15 min",
    bestMoment: "Conexión 15 min",
    ageRange: "Todas las edades",
    objective: "Reducir la ansiedad de separación y el apego demandante durante la jornada laboral.",
    steps: [
      "Deja el celular en otra habitación durante 15 minutos exactos.",
      "Sigue el liderazgo de Mariana en el suelo (bloques, música, cuento o cosquillas).",
      "Al faltar 2 minutos, anticipa la despedida clara y afectuosa sin alargarla.",
    ],
    parentTip: "15 minutos de presencia 100% real rinden más emocionalmente que 2 horas mirando el celular a su lado.",
  },
  {
    id: "act-cocina-segura",
    title: "Mini-chef: lavar verduras y revolver ingredientes fríos",
    pillar: "educacion_vida",
    durationLabel: "15 min",
    bestMoment: "Oficios juntos",
    ageRange: "18–36 meses",
    objective: "Construir relación positiva con frutas y verduras y coordinación ojo-mano.",
    steps: [
      "Coloca una toalla en el piso o en su mesa baja con un bowl de agua tibia y 2–3 verduras reales (tomate, pepino, manzana).",
      "Dale un cepillito suave para lavarlas mientras tú preparas el almuerzo.",
      "Nombra texturas, colores y sabores sin presionarla a comer nada.",
    ],
    parentTip: "La exposición sensorial sin presión es la estrategia más respaldada para que acepten verduras.",
  },
  {
    id: "act-riesgo-razonable",
    title: "Exploración con riesgo razonable (antídoto contra la sobreprotección)",
    pillar: "emocional_proteccion",
    durationLabel: "20 min",
    bestMoment: "Fin de semana / Parque",
    ageRange: "18–48 meses",
    objective: "Desarrollar confianza corporal y criterio sin transmitir miedos heredados.",
    steps: [
      "En el parque o sala, obsérvala intentar trepar un escalón o pasar un obstáculo bajo sin intervenir de inmediato.",
      "En lugar de decir «¡Cuidado, te vas a caer!», di: «¿Dónde vas a poner tu pie? Toca con la mano para sentir si está firme».",
      "Quédate cerca en silencio por seguridad física real, pero deja que resuelva el movimiento.",
    ],
    parentTip: "Cambia el reflejo de 'no te subas' por preguntas que le enseñen a evaluar su propio cuerpo.",
  },
  {
    id: "act-juego-contexto",
    title: "Juego de «Voz de biblioteca vs. Voz de parque»",
    pillar: "desarrollo",
    durationLabel: "5 min",
    bestMoment: "Conexión 15 min",
    ageRange: "20–48 meses",
    objective: "Practicar «libertad con conciencia del contexto» mediante juego, no regaño.",
    steps: [
      "En casa, jueguen a cambiar el volumen de la voz y los pasos: 'pasos de elefante en el parque' vs. 'pasos de gatito silencioso en la biblioteca'.",
      "Practiquen susurrar una canción o señalar animales en un libro en silencio por 1 minuto.",
      "Cuando entren a un restaurante o consultorio, usa la misma clave lúdica: «Aquí usamos voz de gatito».",
    ],
    parentTip: "Entrenar la norma en calma y jugando funciona 10 veces mejor que exigirla en medio del cansancio.",
  },
  {
    id: "act-beso-mara",
    title: "Saludo a distancia y respeto al santuario de Mara",
    pillar: "bienestar_animal",
    durationLabel: "5 min",
    bestMoment: "Mascotas",
    ageRange: "18–36 meses",
    objective: "Proteger la zona lumbar/cola de Mara y enseñar empatía real hacia los animales.",
    steps: [
      "Cuando Mara esté acostada en su cama o tapete antideslizante, señala su espacio con voz suave.",
      "Modela mandar un beso al aire y decir: «Mara está descansando su cuerpito, la cuidamos desde aquí».",
      "Celebra con una sonrisa tranquila cuando Mariana siga hacia sus juguetes.",
    ],
    parentTip: "Nunca premies a Mariana por abrazar a Mara o Micaela; premia que respete cuando se apartan o descansan.",
  },
  {
    id: "act-relevo-pareja",
    title: "Check-in semanal de 15 min (Andrés y Viviana)",
    pillar: "padres_pareja",
    durationLabel: "15 min",
    bestMoment: "Fin de semana / Parque",
    ageRange: "Padres",
    objective: "Alinear reuniones de la semana, evitar desgaste silencioso y mantener frente unido.",
    steps: [
      "El domingo en la noche, revisen juntos las videollamadas críticas de lunes a viernes y acuerden bloques de relevo.",
      "Cada uno responde: 1) ¿Qué me drenó más esta semana? 2) ¿Qué funcionó bien? 3) ¿Qué pequeño ajuste hacemos?",
      "Dejen anotado en la Bitácora o Manual si hubo algún roce con familia extensa para alinear respuesta.",
    ],
    parentTip: "Hablar de logística el domingo libera espacio entre semana para no discutir en medio del cansancio.",
  },
  {
    id: "act-guion-consentimiento",
    title: "Práctica diaria de autonomía corporal y saludos libres",
    pillar: "sistema_familiar",
    durationLabel: "2 min",
    bestMoment: "Fin de semana / Parque",
    ageRange: "18 meses en adelante",
    objective: "Reforzar consentimiento real incluso frente a abuelos, tíos y amigos.",
    steps: [
      "Antes de llegar a una reunión familiar, dale opciones: «Hoy puedes saludar chocando la mano, moviendo la manito o dando abrazo si quieres».",
      "Si un familiar insiste en un beso, interviene tú con calma usando el guion del Manual Vivo.",
      "En el baño o cambio de ropa, nombra siempre las partes del cuerpo con sus nombres anatómicos reales.",
    ],
    parentTip: "Que Mariana vea que sus padres defienden su 'no' con calma es la mejor vacuna contra la manipulación.",
  },
  {
    id: "act-transicion-cuarto",
    title: "Ritual progresivo de apropiación de su propia cama/cuarto",
    pillar: "desarrollo",
    durationLabel: "15 min",
    bestMoment: "Conexión 15 min",
    ageRange: "18–48 meses",
    objective: "Hacer que la transición de habitación compartida a su propio cuarto se viva como crecimiento, no como expulsión.",
    steps: [
      "Durante el día, jueguen 10–15 min en su cama/cuarto nuevo leyendo cuentos y eligiendo juntas su cobija o muñeco de apego.",
      "Mantén exactamente la misma rutina nocturna (baño -> pijama -> cuento -> canción) y acompáñala hasta que se relaje.",
      "Si se despierta en la noche, acude con calma, acompáñala en su cama (silla o colchoneta al lado) y vuelve a tu cuarto cuando esté tranquila.",
    ],
    parentTip: "Si planean sacar a Mariana del cuarto antes de que nazca el Segundo Bebé, hazlo al menos 2–3 meses antes del parto para que no sienta que el bebé la desplazó.",
  },
  {
    id: "act-pareja-10min",
    title: "Micro-conexión diaria de pareja (10 min sin logística)",
    pillar: "padres_pareja",
    durationLabel: "10 min",
    bestMoment: "Conexión 15 min",
    ageRange: "Andrés y Viviana",
    objective: "Proteger la intimidad emocional y evitar que la pareja se convierta solo en 'socios logísticos'.",
    steps: [
      "Al dormirse Mariana, dejen los celulares fuera de alcance por 10 minutos.",
      "Regla única: prohibido hablar de trabajo, oficios, citas o pendientes durante esos 10 minutos.",
      "Compartan algo personal: cómo se sintieron hoy, algo que agradecen del otro o un abrazo largo de 20 segundos (regula oxitocina).",
    ],
    parentTip: "La constancia de 10 minutos diarios protege mucho más la relación que esperar una noche libre perfecta cada tres meses.",
  },
];

export interface EvidenceGuide {
  id: string;
  pillar: FamilyPillarId;
  title: string;
  subtitle: string;
  sources: string[];
  keyPrinciples: string[];
  practicalProtocol: string[];
  colombiaContext?: string;
}

export const EVIDENCE_GUIDES: EvidenceGuide[] = [
  {
    id: "guide-abuso-colombia",
    pillar: "emocional_proteccion",
    title: "Prevención de abuso sexual infantil y ruta de atención (Colombia)",
    subtitle: "Educación protectora progresiva sin sembrar miedo ni culpa.",
    sources: ["OMS / OPS", "UNICEF", "ICBF Colombia"],
    keyPrinciples: [
      "La responsabilidad de prevenir el abuso es SIEMPRE de los adultos, nunca del niño.",
      "Enseñar nombres anatómicos reales (vulva, pene, pecho, nalgas) desde el primer año facilita pedir ayuda clara.",
      "Diferenciar sorpresas (temporales y alegres) de secretos (nunca se guardan secretos sobre el cuerpo o toques incómodos).",
      "La mayoría de casos ocurren con personas conocidas: el derecho a decir 'no' aplica también a familiares y amigos.",
    ],
    practicalProtocol: [
      "Si un niño relata una experiencia de abuso: escuchar con calma sin interrumpir ni interrogar en exceso, creerle explícitamente («te creo, hiciste muy bien en contarme, no es tu culpa»), garantizar protección inmediata alejando al presunto agresor y documentar sus palabras exactas.",
      "Evitar baños/lavado de ropa si hubo agresión reciente para preservar evidencia y acudir de inmediato a urgencias médicas (es prioridad legal y médica).",
    ],
    colombiaContext:
      "Rutas oficiales en Colombia: Línea 141 del ICBF (24/7), Urgencias de tu EPS (atención integral gratuita e inmediata por Resolución 459), Fiscalía General de la Nación (CAIVAS / Línea 122) y Policía de Infancia y Adolescencia (123).",
  },
  {
    id: "guide-bano-intimidad",
    pillar: "emocional_proteccion",
    title: "Baño compartido, desnudez y privacidad corporal sin vergüenza",
    subtitle: "Criterio basado en desarrollo y comodidad, no en tabúes.",
    sources: ["AAP", "Psicología del desarrollo"],
    keyPrinciples: [
      "No existe una edad universal rígida en la que bañarse con los padres pase automáticamente de ser normal a inapropiado.",
      "La transición se guía por 4 señales: autonomía del niño, comprensión de intimidad, comodidad de todos y señales de que pide privacidad.",
      "Enseñar privacidad corporal sin transmitir asco ni vergüenza por el cuerpo propio.",
    ],
    practicalProtocol: [
      "En primera infancia (1–3 años): avisar siempre antes de lavar sus genitales («voy a lavar tu vulva para que estés limpia y sana») y fomentar que empiece a jabonarse brazos, piernas y barriga sola.",
      "Entre 3–5 años: introducir puertas cerradas por privacidad, tocar antes de entrar y respetar si prefiere bañarse sola con supervisión auditiva/cercana.",
      "Modelar también la privacidad adulta con naturalidad («papá/mamá se va a cambiar en privado, ya salgo»).",
    ],
  },
  {
    id: "guide-libertad-contexto",
    pillar: "desarrollo",
    title: "Libertad con conciencia del contexto (lugares silenciosos y normas)",
    subtitle: "Respeto a las normas sociales sin autoritarismo ni represión.",
    sources: ["AAP (Effective Discipline)", "Psicología evolutiva"],
    keyPrinciples: [
      "Querer correr y hacer ruido a los 2–5 años es biológicamente normal, no mala conducta.",
      "No es realista exigir que un niño pequeño aguante 3 horas sentado en silencio como un adulto; anticipar sus necesidades es responsabilidad parental.",
    ],
    practicalProtocol: [
      "Antes de entrar a un lugar silencioso (restaurante, hospital, iglesia, biblioteca), explica en 1 frase qué esperamos y por qué existe la norma.",
      "Lleva un kit tranquilo sin pantallas (librito, stickers, crayones, snack real) y pacta pausas cortas de 3 minutos afuera para caminar si se satura.",
      "Si el desborde ya empezó, salgan con calma a regular afuera sin sermones ni humillación pública.",
    ],
  },
  {
    id: "guide-finanzas-consumismo",
    pillar: "educacion_vida",
    title: "Educación financiera por edades y criterio frente al consumismo",
    subtitle: "Formar personas libres del consumismo y de aparentar lo que no son.",
    sources: ["OECD Financial Literacy for Youth", "Psicología del consumidor"],
    keyPrinciples: [
      "El dinero es un recurso y una herramienta, nunca la medida del valor de una persona.",
      "No todo deseo debe convertirse en una compra; tolerar la espera fortalece la autorregulación.",
      "Los niños aprenden nuestra relación con el dinero observando cómo compramos, ahorramos y hablamos de cosas materiales.",
    ],
    practicalProtocol: [
      "2–4 años: validar el deseo en tiendas sin ceder por llanto («te gustó mucho ese carro, hoy vinimos solo por fruta; podemos anotarlo en tu lista de deseos»).",
      "5–8 años: alcancía visible dividida en Ahorro / Gasto / Compartir y diferenciar necesidad vs. deseo vs. publicidad.",
      "9+ años: presupuesto pequeño propio para experimentar decisiones reales y consecuencias naturales sin rescatarlos cada vez.",
    ],
  },
  {
    id: "guide-bullying-social",
    pillar: "emocional_proteccion",
    title: "Prevención de bullying, presión de grupo y asertividad",
    subtitle: "Sensibles sin ser vulnerables a la manipulación; firmes sin agredir.",
    sources: ["UNICEF", "UNESCO", "AAP"],
    keyPrinciples: [
      "El mejor escudo contra el bullying es una autoestima que no depende de la aprobación constante y saber que en casa siempre los escucharán.",
      "Enseñar a actuar en los 3 roles posibles: si es víctima, si es testigo (no reírse, acompañar, avisar) o si comete una agresión (asumir y reparar).",
    ],
    practicalProtocol: [
      "Practicar en casa frases cortas y firmes con postura tranquila: «No me gusta eso, para» / «No quiero jugar a eso».",
      "Ante un reporte de acoso escolar: escuchar sin minimizar, documentar fechas y hechos, coordinar protocolo con el colegio (Ley 1620 de Convivencia Escolar en Colombia) y acompañar emocionalmente sin empujar a responder con violencia.",
    ],
    colombiaContext:
      "En Colombia, la Ley 1620 de 2013 obliga a todos los colegios a activar el Comité Escolar de Convivencia y la Ruta de Atención Integral ante acoso escolar o ciberacoso.",
  },
  {
    id: "guide-reeducacion-parental",
    pillar: "padres_pareja",
    title: "Reeducación parental: romper patrones heredados sin culpa",
    subtitle: "No exigimos a nuestros hijos hábitos que nosotros no trabajamos.",
    sources: ["OMS (Salud mental parental)", "Psicología del apego"],
    keyPrinciples: [
      "La sobreprotección heredada suele disfrazarse de cuidado pero transmite que el mundo es peligroso y que el niño no es capaz.",
      "Equivocarse como padre no daña el vínculo; negarlo o culpar al niño sí. Reparar enseña responsabilidad emocional real.",
    ],
    practicalProtocol: [
      "Al volante (seguridad vial): respirar y dejar pasar al conductor agresivo narrándolo en voz alta («ese señor va muy apurado, nosotros elegimos llegar seguros y tranquilos»).",
      "Ante un grito propio: pausar, bajar a su altura y reparar («perdón por gritar, estaba abrumado, no fue tu culpa; mi trabajo es cuidarte con calma»).",
      "Hábitos reales (celular, agua, comida, ejercicio sostenible): pequeños cambios sostenibles en lugar de perfeccionismo.",
    ],
  },
  {
    id: "guide-sueno-colecho",
    pillar: "desarrollo",
    title: "Habitación compartida, dormir juntos y transición al propio cuarto",
    subtitle: "Sueño seguro (AAP/OMS) y cómo sacarlos de la habitación sin trauma ni culpa.",
    sources: ["AAP (Safe Sleep Guidelines)", "OMS", "Psicología del apego"],
    keyPrinciples: [
      "Con un recién nacido (Segundo Bebé): la AAP recomienda compartir habitación (cuna/moisés al lado de la cama) al menos los primeros 6 meses, pero en superficie firme y separada — evitar colecho en la misma cama con bebé pequeño junto a hermanos mayores o mascotas por riesgo de asfixia.",
      "Dormir en la misma habitación con Mariana no 'malcría' ni daña su independencia; el momento de pasarla a su cuarto depende del descanso real de los padres, la privacidad de pareja y la llegada del Segundo Bebé.",
      "Nunca presentar el cambio de cuarto como castigo ni hacerlo justo la semana en que nace el hermano (evita sensación de desplazamiento).",
    ],
    practicalProtocol: [
      "Si deciden transición antes del Segundo Bebé: iniciarla 2–3 meses antes del parto y presentarla como un paso emocionante («tu espacio grande especial»).",
      "Paso a paso gradual (método de presencia decreciente): 1) Familiarizar su cuarto jugando de día; 2) Iniciar la noche allí con acompañamiento cercano; 3) Ir alejando tu silla/presencia cada pocos días mientras mantienes calma y previsibilidad.",
      "Si duermen todos en la misma habitación por elección o etapa: asegurar cama/colchón separado para Mariana, cuna independiente y despejada para el bebé, y proteger espacios de intimidad de pareja en otros momentos/lugares de la casa.",
    ],
  },
  {
    id: "guide-pareja-rutinas",
    pillar: "padres_pareja",
    title: "Hábitos de pareja y rutinas saludables sostenibles",
    subtitle: "Cuidar a Andrés y Viviana como pareja mientras construyen salud diaria sin rigidez.",
    sources: ["Instituto Gottman (Investigación de pareja)", "OMS (Actividad física y sueño)"],
    keyPrinciples: [
      "Los hijos aprenden qué es el amor observando cómo se tratan, se escuchan y resuelven desacuerdos sus padres.",
      "Una rutina saludable sostenible (sueño suficiente, agua, comida real, ejercicio eficiente de 45–60 min y pausas) es mejor que un plan perfecto que genera agotamiento y resentimiento.",
      "Las pequeñas demostraciones diarias de afecto y gratitud ('ofertas de conexión') predicen mejor la estabilidad de pareja que los grandes eventos aislados.",
    ],
    practicalProtocol: [
      "Hábitos de pareja semanales: 10 min diarios sin celular ni logística, check-in logístico de 15 min el domingo, y 1 bloque de pareja (en casa o fuera) cada 15 días.",
      "Equidad real: revisar cada trimestre (y con cada cambio de embarazo) la carga mental y doméstica para que nadie acumule agotamiento silencioso.",
      "Rutinas saludables familiares: anclar 3 pilares simples (despertar/comidas con ritmo predecible, movimiento diario realista y cierre nocturno sin pantallas 1 h antes de dormir), manteniendo flexibilidad en viajes y celebraciones.",
    ],
  },
  {
    id: "guide-conversaciones",
    pillar: "sistema_familiar",
    title: "Conversaciones difíciles: cómo tenerlas y en qué momentos",
    subtitle: "Guía práctica para hablar con los hijos, en pareja y con familia extensa sin escalar conflictos.",
    sources: ["Comunicación No Violenta (CNV)", "Instituto Gottman", "AAP"],
    keyPrinciples: [
      "El 'cuándo' importa tanto como el 'qué': una conversación importante en el momento equivocado (cansancio extremo, prisa o delante de terceros) casi siempre fracasa.",
      "Cuándo NO tener conversaciones difíciles: en medio de una rabieta, después de las 21:30 con sueño acumulado, con hambre/prisa, o frente a Mariana cuando es un desacuerdo de pareja.",
      "Con niños y futuros adolescentes, las mejores charlas ocurren en paralelo (caminando, en el carro, cocinando o jugando), donde no hay presión de interrogatorio cara a cara.",
    ],
    practicalProtocol: [
      "En pareja (Andrés y Viviana): pactar el momento («¿Podemos hablar 15 min mañana en el café sobre...?»), arrancar suave en primera persona («yo me sentí... / necesito...» en vez de «tú siempre...»), escuchar para entender y cerrar con 1 acuerdo concreto.",
      "Con los hijos (emociones, errores, límites, sexualidad, dinero): 1) Esperar calma; 2) Preguntar con curiosidad antes de dar sermón («¿qué pensaste / qué sentiste?»); 3) Dar información clara y honesta acorde a la edad; 4) Cerrar recordando que siempre pueden acudir a ustedes.",
      "Con familia extensa: hablar en privado con calma (cada uno con su familia de origen), validar el cariño primero, enunciar el límite en 1–2 frases sin justificarse en exceso y cambiar de tema con amabilidad.",
    ],
  },
];
