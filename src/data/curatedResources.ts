import type { HomeOpsState } from "@/types/family";

export interface CuratedGuideBlock {
  id: string;
  ageOrScope: string;
  title: string;
  summary: string;
  bullets: string[];
  source: string;
}

export interface BabyBookItem {
  id: string;
  title: string;
  focus: string;
  ageRange: string;
}

export interface KidsSongItem {
  id: string;
  title: string;
  purpose: string;
  cueOrLyrics: string;
  source: string;
}

export interface MediaResourceItem {
  id: string;
  name: string;
  category: "podcast" | "regulation_channel" | "whitelist" | "alert";
  note: string;
  source: string;
}

export interface CanineCprStep {
  step: number;
  title: string;
  detail: string;
}

export interface PetTravelKitItem {
  id: string;
  label: string;
  purpose: string;
}

export interface CoupleQuestionItem {
  id: string;
  question: string;
  focus: string;
}

export interface NaturalCleaningRecipe {
  id: string;
  title: string;
  ingredients: string;
  useCase: string;
  safetyNote: string;
}

// ============================================================================
// SUBSECCIÓN A — CRIANZA Y RUTA HIJOS (Exclusivo en Núcleo Familiar)
// ============================================================================

export const PHYSIOLOGICAL_TOILET_POSTURE: CuratedGuideBlock = {
  id: "curated-toilet-posture",
  ageOrScope: "Mariana (~2 años) · Preparación para el baño",
  title: "Postura fisiológica en el baño (prevenir estreñimiento)",
  summary:
    "Alinear el ángulo anorrectal facilita evacuar sin dolor ni retención durante el aprendizaje del baño.",
  bullets: [
    "Pies completamente apoyados en un banquito firme (nunca colgando).",
    "Rodillas ligeramente por encima del nivel de las caderas (posición en cuclillas suave).",
    "Tronco levemente inclinado hacia adelante con codos apoyados en las rodillas.",
    "Relajar la respiración y evitar pujar con fuerza; respetar el tiempo sin presión.",
  ],
  source: "AAP HealthyChildren / Pediatría digestiva (@dra.roxdiaz)",
};

export const BABY_DEVELOPMENT_GUIDES: CuratedGuideBlock[] = [
  {
    id: "curated-sensory-0-3m",
    ageOrScope: "Segundo Bebé · 0–3 meses",
    title: "Actividades sensoriales 0–3 meses (6 sentidos)",
    summary:
      "Estimulación suave y cotidiana en los ratos de vigilia tranquila, sin sobreestimular.",
    bullets: [
      "Vista: tarjetas blanco/negro alto contraste a 20–30 cm y seguimiento lento con tu rostro.",
      "Oído: voz suave narrando lo que haces, canciones lentas y sonajero suave a los lados.",
      "Tacto y movimiento: piel con piel, masaje suave post-baño y balanceo lento en brazos.",
      "Olfato/gusto: olor natural de mamá/papá y lactancia/alimentación perceptiva sin apuros.",
    ],
    source: "Pediatría (@doctorbuho.pediatras) / OMS",
  },
  {
    id: "curated-montessori-0-6m",
    ageOrScope: "Segundo Bebé · 0–6 meses",
    title: "Espacio Montessori en casa (0–6 meses) sin complicarse",
    summary:
      "Entorno seguro en el suelo que invita a explorar sin pantallas ni aparatos restrictivos.",
    bullets: [
      "Tapete firme en el suelo (sin exceso de juguetes a la vez; rotar 2–3 objetos).",
      "Espejo irrompible a ras de suelo para que observe sus movimientos y rostro.",
      "Móvil visual sencillo en alto contraste (0–2m) y luego anillas/sonajeros livianos (3–6m).",
      "Mantener barrera física clara respecto a Mara, Arya y Micaela durante el juego en suelo.",
    ],
    source: "Montessori primera infancia (@meli.mum) / AVSAB",
  },
  {
    id: "curated-free-movement-0-12m",
    ageOrScope: "Segundo Bebé · 0–12 meses",
    title: "Movimiento libre y Tummy Time (0–12 meses)",
    summary:
      "Permitir que conquiste cada postura por sí mismo fortalece espalda, cadera y equilibrio real.",
    bullets: [
      "Tummy time desde el primer mes en bloques cortos (3–5 min varias veces al día) siempre despierto y supervisado.",
      "NO jalar de las manos para forzar la marcha ni sentarlo antes de que logre estabilidad.",
      "Descalzo en casa o con media antideslizante para dar información propioceptiva al pie.",
      "Cerca del año: superficies seguras para traccionar, ponerse de pie y desplazarse lateralmente.",
    ],
    source: "AAP / OMS / Fisioterapia infantil (@suciodan.gdl, @stephiidelvalle)",
  },
  {
    id: "curated-dollarcity-kit",
    ageOrScope: "Mariana (~2 años) · Colombia",
    title: "Kit sensorial económico (Dollarcity) + Mom Bag de salidas",
    summary:
      "Herramientas económicas para canalizar inquietud, regular energía y evitar pantallas en salidas.",
    bullets: [
      "Kit sensorial Dollarcity: masa moldeable, stickers grandes, bloques de encaje, botellas sensoriales y pinzas plásticas.",
      "Juego motor suspendido: colgar aros o cintas de colores para clasificar/alcanzar moviendo brazos.",
      "Mom Bag lista en puerta: 2 cambios de ropa, pañales/toallitas, agua, snack real, 3 ítems rotativos sin pantallas.",
      "Regla 80/20: 80% rutinas y comida real, 20% flexibilidad real sin culpa parental.",
    ],
    source: "Neuropsicología infantil (@neuropsicologacrisg) / @soypaolaovalles",
  },
  {
    id: "curated-tired-parents-games",
    ageOrScope: "Mariana (~2 años) · Baja energía adulta",
    title: "Juegos para niños muy activos y papás cansados (sin pantallas)",
    summary:
      "Dinámicas donde el adulto está acostado o sentado y la niña gasta energía de forma segura.",
    bullets: [
      "«El puente humano»: te acuestas en el tapete y ella pasa por encima/debajo o rueda pelotas hacia ti.",
      "«Búsqueda del color»: desde el sofá pides traer 1 objeto azul, luego 1 suave, luego 1 pequeño.",
      "«Clínica de peluches / spa»: ella te «revisa» con juguetes seguros o te pone stickers en los brazos.",
      "«Pista de cinta»: cinta de enmascarar en el piso para caminar en línea o estacionar carros mientras descansas cerca.",
    ],
    source: "Crianza activa sin pantallas (@malpadremx) / CDC",
  },
];

export const BABY_BOOKS_LIST: BabyBookItem[] = [
  { id: "bb-1", title: "Mi cuerpo habla", focus: "Conciencia corporal y vocabulario temprano", ageRange: "0–24 meses" },
  { id: "bb-2", title: "¿Esta es mi cola?", focus: "Curiosidad sensorial, animales y texturas", ageRange: "6–24 meses" },
  { id: "bb-3", title: "Cosas que me gustan", focus: "Identificación de gustos, emociones y rutinas", ageRange: "12–30 meses" },
  { id: "bb-4", title: "Estaba la rana", focus: "Ritmo, rima acumulativa y memoria auditiva", ageRange: "12–36 meses" },
  { id: "bb-5", title: "Tan cerca", focus: "Vínculo afectivo, apego y calma antes de dormir", ageRange: "0–24 meses" },
  { id: "bb-6", title: "Ojos", focus: "Atención visual, expresiones faciales y lenguaje", ageRange: "0–18 meses" },
];

export const KIDS_SONGS_LIST: KidsSongItem[] = [
  {
    id: "song-lion-anger",
    title: "Respiración del león (controlar el enojo)",
    purpose: "Bajar la activación física cuando hay rabia o frustración",
    cueOrLyrics: "«El león está enojado… 1, 2, 3, inhala grande… ¡ROARRR! (×2) y ahora el león respira suave.»",
    source: "@hablaconamor08",
  },
  {
    id: "song-body-emotions",
    title: "Emociones en el cuerpo",
    purpose: "Conectar alegría, miedo, tristeza o enojo con sensaciones físicas",
    cueOrLyrics: "Preguntar cantando: «¿Dónde se siente el enojo? En las manos / panza… lo nombramos y lo soltamos.»",
    source: "@consultoriospsicoarka",
  },
  {
    id: "song-self-esteem",
    title: "Afirmaciones positivas (autoestima infantil)",
    purpose: "Reforzar seguridad emocional e identidad sana en la mañana o cierre",
    cueOrLyrics: "«Soy capaz, soy amada, puedo intentarlo otra vez y mi voz importa.» (Estilo @volarparacantar / @cotetecanta).",
    source: "@flexicrianza",
  },
  {
    id: "song-motor-animals",
    title: "Canción interactiva de motricidad (ciempiés, gusano, ardilla, lombriz)",
    purpose: "Coordinación motora gruesa/fina, imitación y ritmo corporal",
    cueOrLyrics: "Alternar desplazamientos lentos (gusano/lombriz), pasos rápidos (ciempiés) y saltitos suaves (ardilla).",
    source: "@lenguajebebepdfs",
  },
];

export const KIDS_PODCASTS_BILINGUAL: MediaResourceItem[] = [
  { id: "pod-1", name: "Bash & Mila", category: "podcast", note: "Cuentos cortos en español/inglés con ritmo calmado.", source: "@gracefulexpression.slp" },
  { id: "pod-2", name: "Eat Your Spanish", category: "podcast", note: "Vocabulario bilingüe con canciones repetitivas sin pantalla.", source: "@gracefulexpression.slp" },
  { id: "pod-3", name: "Brains On!", category: "podcast", note: "Curiosidad científica para etapas 3+ años.", source: "@gracefulexpression.slp" },
  { id: "pod-4", name: "Wow in the World", category: "podcast", note: "Historias de ciencia y asombro para viajes en carro (3+).", source: "@gracefulexpression.slp" },
  { id: "pod-5", name: "Cumbre Kids", category: "podcast", note: "Audiocuentos en español con pronunciación clara.", source: "@gracefulexpression.slp" },
];

export const SLP_PODCAST_TIPS: string[] = [
  "Escuchar juntos en carro o merienda y pausar para comentar 1 palabra nueva.",
  "Evitar poner audio como ruido de fondo constante durante el juego libre silencioso.",
  "Repetir los episodios favoritos: la repetición consolida vocabulario y comprensión.",
  "Imitar sonidos o personajes del episodio para activar interacción bidireccional.",
  "Usar podcasts como reemplazo de pantalla en trayectos largos.",
];

export const EMOTIONAL_REGULATION_CHANNELS: MediaResourceItem[] = [
  { id: "reg-1", name: "LuloSaurio", category: "regulation_channel", note: "Meditaciones breves y audiocuentos para bajar revoluciones.", source: "@mentalbox_pr" },
  { id: "reg-2", name: "Acospi Kids Adventures", category: "regulation_channel", note: "Afirmaciones positivas y manejo emocional.", source: "@mentalbox_pr" },
  { id: "reg-3", name: "Smile and Learn - Español", category: "regulation_channel", note: "Ejercicios guiados como la respiración de la abeja.", source: "@mentalbox_pr" },
  { id: "reg-4", name: "Martha de Llano", category: "regulation_channel", note: "Meditaciones guiadas suaves para niños antes de descansar.", source: "@mentalbox_pr" },
];

export const SCREEN_WHITELIST: MediaResourceItem[] = [
  { id: "wl-1", name: "Aprende Peque", category: "whitelist", note: "Avalado por fonoaudióloga; ritmo lento y articulación clara.", source: "Curaduría pantallas bajo estímulo" },
  { id: "wl-2", name: "Homeschool Pop", category: "whitelist", note: "Inglés educativo sin cortes hiperactivos (supervisado <6 años).", source: "@soybrunotondolo / @lacocinadeadel" },
  { id: "wl-3", name: "Super Simple Songs", category: "whitelist", note: "Canciones claras con vocabulario cotidiano en inglés.", source: "Curaduría pantallas bajo estímulo" },
  { id: "wl-4", name: "Bluey", category: "whitelist", note: "Juego simbólico, empatía familiar y modelos parentales positivos (2+ años).", source: "Curaduría pantallas bajo estímulo" },
  { id: "wl-5", name: "Miss Vale", category: "whitelist", note: "Estimulación de lenguaje en español con pausas para responder.", source: "Curaduría pantallas bajo estímulo" },
];

export const SCREEN_ALERT_LIST: MediaResourceItem[] = [
  { id: "al-1", name: "Cocomelon", category: "alert", note: "Cambios de plano cada 1–3 s y colores saturados que sobreestimulan y dificultan apagar la pantalla.", source: "AAP / Curaduría bajo estímulo" },
  { id: "al-2", name: "Plim Plim", category: "alert", note: "Ritmo hiperestimulante con alta tasa de estímulos visuales/sonoros simultáneos.", source: "AAP / Curaduría bajo estímulo" },
  { id: "al-3", name: "La Granja de Zenón", category: "alert", note: "Bucle rápido de canciones con cortes acelerados que elevan irritabilidad al apagar.", source: "AAP / Curaduría bajo estímulo" },
];

export const NETFLIX_LANGUAGE_SHOWS: string[] = [
  "Fabuloso vocabulario",
  "Daniel el tigre",
  "Blue y tú",
  "Storybots",
  "El autobús mágico",
  "El reino de las rimas",
  "Charlie y villa colores",
  "Sid the Science Kid",
  "Super Why",
  "Las aventuras con los Kratt",
];

// ============================================================================
// SUBSECCIÓN B — BIENESTAR ANIMAL (Mara, Arya y Micaela)
// ============================================================================

export const CANINE_CPR_PROTOCOL: CanineCprStep[] = [
  { step: 1, title: "Confirmar cuándo aplicar RCP", detail: "Solo si el perro está inconsciente, NO respira y NO tiene pulso/latido cardíaco. Si respira o responde, NO comprimas." },
  { step: 2, title: "Verificar conciencia y vía aérea", detail: "Llámale y toca su hombro; abre la boca con cuidado, saca la lengua hacia adelante y revisa si hay un objeto visible obstruyendo." },
  { step: 3, title: "Comprobar respiración y latido (máx. 10 s)", detail: "Observa si sube el pecho y palpa detrás del codo izquierdo (latido) o cara interna del muslo (pulso femoral)." },
  { step: 4, title: "Recostar sobre el lado derecho", detail: "Colócalo en superficie firme acostado sobre su costado derecho (corazón hacia arriba) con cuello extendido en línea recta." },
  { step: 5, title: "30 compresiones torácicas firmes", detail: "En perros medianos/grandes (Mara 26 kg / Arya 12–15 kg): manos entrelazadas sobre la parte más ancha del tórax, hundir 1/3–1/2 del pecho a ritmo de 100–120/min." },
  { step: 6, title: "2 respiraciones de rescate boca-hocico", detail: "Cierra suavemente su hocico con tus manos, sella tus labios sobre su nariz y sopla 2 veces (~1 s cada una) viendo elevarse el pecho." },
  { step: 7, title: "Mantener ciclos y trasladar a urgencias 24h", detail: "Continúa ciclos 30:2 reevaluando cada 2 minutos mientras otra persona llama o conduce a veterinaria 24h (interrumpir solo si recupera respiración/pulso o indica el veterinario)." },
];

export const PET_TRAVEL_EMERGENCY_KIT: PetTravelKitItem[] = [
  { id: "kit-1", label: "Carbón activado veterinario", purpose: "Primer auxilio ante ingestión accidental (solo bajo guía telefónica veterinaria)." },
  { id: "kit-2", label: "Guantes desechables (2–3 pares)", purpose: "Higiene al revisar heridas, boca o vómitos." },
  { id: "kit-3", label: "Gasas estériles y venda cohesiva", purpose: "Controlar sangrados en almohadillas o cortes." },
  { id: "kit-4", label: "Suero fisiológico (ampollas)", purpose: "Lavado seguro de ojos o heridas superficiales." },
  { id: "kit-5", label: "Antiséptico apto (clorhexidina diluida)", purpose: "Desinfección sin alcohol ni irritantes." },
  { id: "kit-6", label: "Pinzas de punta roma + tijera pequeña", purpose: "Retirar espinas o cortar pelo alrededor de heridas." },
  { id: "kit-7", label: "Jeringa sin aguja (5–10 ml)", purpose: "Hidratación oral o lavado con suero." },
  { id: "kit-8", label: "Termómetro digital + lubricante", purpose: "Referencia rápida si hay golpe de calor o fiebre." },
  { id: "kit-9", label: "Manta térmica / toalla + agua plegable", purpose: "Estabilizar temperatura y evitar deshidratación." },
  { id: "kit-10", label: "Copia de vacunas, alergias y teléfono Vet 24h", purpose: "Datos clínicos clave de Mara, Arya y Micaela siempre a mano." },
];

export const ARYA_LEASH_PULLING_PROTOCOL: CuratedGuideBlock = {
  id: "arya-leash-protocol",
  ageOrScope: "Arya · Manejo de tirones por impulsividad y miedo",
  title: "Protocolo de correa larga + refuerzo positivo (cero aversivos)",
  summary:
    "Rechaza collares de púas, ahogo o eléctricos (empeoran el miedo y la guardia en Arya). Entrena atención voluntaria y distancia segura.",
  bullets: [
    "Usar arnés cómodo en Y + correa larga (3–5 m en zona segura) para reducir tensión y frustración.",
    "Cuando tira: detenerte como «árbol» en silencio sin dar tirones; avanzar solo cuando afloja la correa.",
    "Premiar cada mirada voluntaria hacia ti y cada paso con correa floja usando premios de alto valor.",
    "Crear distancia preventiva ante visitas o perros detonantes antes de que Arya entre en modo guardia; observar señales de calma (bostezos, relamido, rigidez).",
  ],
  source: "AVSAB / Educación canina respetuosa (@duan_educacioncanina)",
};

// ============================================================================
// SUBSECCIÓN C — PAREJA, HOGAR Y APPS (Tody / TimeTree / Bring!)
// ============================================================================

export const COUPLE_QUARTERLY_QUESTIONS: CoupleQuestionItem[] = [
  { id: "cq-1", question: "¿En qué momento de los últimos meses te sentiste más apoyado/a y visto/a por mí?", focus: "Reconocimiento y gratitud" },
  { id: "cq-2", question: "¿Qué carga mental o tarea invisible del hogar/crianza te está pesando más hoy?", focus: "Corresponsabilidad real" },
  { id: "cq-3", question: "¿Hubo algún «Llamado de Unión» mío (un gesto, comentario o busca de cercanía) que pasó desapercibido?", focus: "Bids for connection (Gottman)" },
  { id: "cq-4", question: "¿Cómo podemos proteger al menos 1 espacio de pareja sin pantallas ni logística cada semana?", focus: "Vínculo e intimidad" },
  { id: "cq-5", question: "¿Qué desacuerdo repetimos últimamente y qué necesidad real hay debajo en cada uno?", focus: "Reparación sin culpa" },
  { id: "cq-6", question: "¿Qué necesitas de mí para descansar mejor o cuidar tu salud física/mental este trimestre?", focus: "Prevención de burnout" },
  { id: "cq-7", question: "¿Qué queremos disfrutar juntos como pareja y familia en los próximos 90 días?", focus: "Visión compartida" },
];

export const GOTTMAN_CONNECTION_NOTE =
  "El «Llamado de Unión» (Gottman): los pequeños gestos cotidianos para conectar («mira esto», un suspiro, una broma). Volverse hacia la pareja en esos micro-momentos construye el colchón emocional que evita la desconexión.";

export const PARENTAL_CALM_MICRO_TOOLS: string[] = [
  "Automasaje rápido (osteopatía): liberar trapecios, mandíbula (masetero), base del cráneo y respiración diafragmática 60 s.",
  "Regulación ante procrastinación: 1) Reconoce y regula sin culpa, 2) Divide en 1 paso de 5 min, 3) Cambia el diálogo interno.",
  "Rutina mínima del hogar: cuando hay cansancio extremo, priorizar solo 3 cosas (loza, superficies seguras para Mariana, basura/arenero) y soltar el resto.",
];

export const NATURAL_CLEANING_RECIPES: NaturalCleaningRecipe[] = [
  {
    id: "nc-1",
    title: "Desengrasante y baño sin tóxicos",
    ingredients: "Vinagre blanco + bicarbonato de sodio + agua tibia",
    useCase: "Lavamanos, ducha, grifería y cocina (enjuagar bien).",
    safetyNote: "Seguro para hogar con bebé y 3 mascotas; nunca mezclar con cloro/hipoclorito.",
  },
  {
    id: "nc-2",
    title: "Limpiador multiusos cítrico (7 días)",
    ingredients: "Cáscaras de naranja/limón maceradas 7 días en vinagre blanco (diluir 1:1 con agua)",
    useCase: "Mesones, pisos lavables y control suave de olores de mascotas.",
    safetyNote: "Evitar en mármol/piedra natural; ventilar bien por la sensibilidad olfativa de Micaela.",
  },
  {
    id: "nc-3",
    title: "Aromatizante natural de olla",
    ingredients: "Agua + rodajas de naranja/limón + 1 astilla de canela a fuego bajo",
    useCase: "Renovar el olor del hogar sin aerosoles ni difusores sintéticos.",
    safetyNote: "No usar aceites esenciales concentrados cerca de gatos (Micaela).",
  },
  {
    id: "nc-4",
    title: "Control diario de olores y polvo",
    ingredients: "Ventilación cruzada 10 min + paño microfibra húmedo + bicarbonato en tapetes",
    useCase: "Reducir polvo y pelo animal sin levantar alérgenos.",
    safetyNote: "Aspirar bicarbonato antes de que Mara o Mariana se acuesten sobre el tapete.",
  },
];

export const INITIAL_HOME_OPS_STATE: HomeOpsState = {
  chores: [
    { id: "chore-1", area: "Cocina", title: "Lavar loza y despejar mesón", frequencyDays: 1, lastDoneDate: "2026-12-20", assignedTo: "Ambos" },
    { id: "chore-2", area: "Mascotas", title: "Limpiar arenero de Micaela y revisar agua", frequencyDays: 1, lastDoneDate: "2026-12-20", assignedTo: "Andrés" },
    { id: "chore-3", area: "Sala / Pisos", title: "Aspirar pelo y pasar trapero seguro", frequencyDays: 3, lastDoneDate: "2026-12-18", assignedTo: "Ambos" },
    { id: "chore-4", area: "Baño", title: "Limpieza natural (vinagre + bicarbonato) y orden infantil", frequencyDays: 7, lastDoneDate: "2026-12-15", assignedTo: "Viviana" },
    { id: "chore-5", area: "Habitaciones", title: "Cambio de sábanas y ventilación profunda", frequencyDays: 7, lastDoneDate: "2026-12-14", assignedTo: "Ambos" },
    { id: "chore-6", area: "Juguetes / Bebé", title: "Rotar juguetes y revisar pañalera (Mom Bag)", frequencyDays: 14, lastDoneDate: "2026-12-10", assignedTo: "Ambos" },
  ],
  sharedEvents: [
    { id: "ev-1", date: "2026-12-24", time: "15:00", category: "Hogar", title: "Proteger siesta de Mariana y paseo previo de Mara/Arya (pólvora)", owner: "Ambos" },
    { id: "ev-2", date: "2026-12-28", time: "19:30", category: "Pareja", title: "Espacio semanal en pareja (sin pantallas ni logística)", owner: "Ambos" },
    { id: "ev-3", date: "2027-01-10", time: "09:00", category: "Veterinaria", title: "Control neurológico/ortopédico Mara + creatinina Micaela", owner: "Andrés" },
  ],
  shoppingList: [
    { id: "shop-1", category: "Mercado", name: "Fruta de temporada y verduras frescas", bought: false, addedBy: "Viviana" },
    { id: "shop-2", category: "Bebé", name: "Pañales y toallitas sin fragancia", bought: false, addedBy: "Andrés" },
    { id: "shop-3", category: "Mascotas", name: "Alimento / soporte renal Micaela y premios Arya", bought: false, addedBy: "Andrés" },
    { id: "shop-4", category: "Aseo natural", name: "Vinagre blanco y bicarbonato de sodio", bought: false, addedBy: "Viviana" },
  ],
  petTravelKitChecks: {},
};
