import {
  FamilyLibraryItem,
  FlexibleRoutinesState,
  MarianaStimulationState,
  PetTrainingState,
} from "@/types/family";

export const DAILY_AFFIRMATIONS: string[] = [
  "No necesito ser perfecto, necesito ser presente.",
  "Mi valor no está en lo que termino, sino en lo que disfruto y en cómo amo.",
  "No necesito hacerlo perfecto, solo hacerlo con amor.",
  "No estoy roto, estoy reconstruyéndome.",
  "Mi valor no depende de lo que produzco, sino de cómo me trato.",
  "Mi hija aprende de lo que soy, no solo de lo que digo.",
  "Puedo disfrutar sin demostrar.",
  "Soy hogar, soy presencia.",
];

export const INTERNAL_EMOTIONAL_MAP_REFLECTION: string[] = [
  "Reconectar con el descanso sin culpa.",
  "Romper el miedo a no «terminar» para «valer».",
  "Permitir el aburrimiento y la lentitud sin ansiedad.",
  "Cultivar la autocompasión en días difíciles.",
  "Dejar ir la necesidad de validación externa constante.",
  "Sanar anclajes emocionales del pasado desde la gratitud, no desde el rechazo.",
];

export const INITIAL_FLEXIBLE_ROUTINES: FlexibleRoutinesState = {
  lastDailyResetDate: "2026-12-11",
  lastWeeklyResetDate: "2026-12-07",
  dailyHabits: [
    { id: "rd-1", frequency: "daily", title: "Despertar en horario estable (ideal 6:00–6:30 a. m.)", category: "Energía", completed: false },
    { id: "rd-2", frequency: "daily", title: "Agradecer 3 cosas del día anterior", category: "Mente", completed: false },
    { id: "rd-3", frequency: "daily", title: "Alimentar a Mara, Arya y Micaela con calma", category: "Mascotas", completed: false },
    { id: "rd-4", frequency: "daily", title: "15–20 min de juego consciente / estimulación con Mariana", category: "Crianza", completed: false },
    { id: "rd-5", frequency: "daily", title: "Estudio de inglés (20 min)", category: "Crecimiento", completed: false },
    { id: "rd-6", frequency: "daily", title: "Entrenamiento físico sostenible (funcional, fuerza, caminata o bici)", category: "Salud", completed: false },
    { id: "rd-7", frequency: "daily", title: "Trabajo / responsabilidades con bloques claros", category: "Trabajo", completed: false },
    { id: "rd-8", frequency: "daily", title: "Revisión breve de objetivos del día", category: "Enfoque", completed: false },
    { id: "rd-9", frequency: "daily", title: "Lavar loza después de cada comida", category: "Hogar", completed: false },
    { id: "rd-10", frequency: "daily", title: "Tiempo sin pantallas (mínimo 30 min / canasta en cena)", category: "Presencia", completed: false },
    { id: "rd-11", frequency: "daily", title: "Lectura libre (10–15 min)", category: "Mente", completed: false },
    { id: "rd-12", frequency: "daily", title: "Preparar el día siguiente (ropa, mente, emociones)", category: "Cierre", completed: false },
    { id: "rd-13", frequency: "daily", title: "Dormir antes de las 10:30 p. m.", category: "Descanso", completed: false },
  ],
  weeklyHabits: [
    { id: "rw-1", frequency: "weekly", title: "1 hobby personal: videojuegos sin culpa (1–2 h el fin de semana)", category: "Disfrute", completed: false },
    { id: "rw-2", frequency: "weekly", title: "1 momento creativo: música, dibujo o lectura por placer", category: "Creatividad", completed: false },
    { id: "rw-3", frequency: "weekly", title: "Paseo largo o salida con Mariana (espacio libre sin pantallas)", category: "Crianza", completed: false },
    { id: "rw-4", frequency: "weekly", title: "Espacio intencional en pareja con Viviana", category: "Pareja", completed: false },
    { id: "rw-5", frequency: "weekly", title: "Reflexión emocional semanal (¿Qué sentí? ¿Qué necesito?)", category: "Mente", completed: false },
    { id: "rw-6", frequency: "weekly", title: "Limpieza profunda de 1 espacio del hogar", category: "Hogar", completed: false },
    { id: "rw-7", frequency: "weekly", title: "Preparación de menú y compras conscientes saludables", category: "Salud", completed: false },
    { id: "rw-8", frequency: "weekly", title: "Evaluación de gastos y presupuesto (10–20 min)", category: "Finanzas", completed: false },
  ],
  weeklyReflectionFeelings: "",
  weeklyReflectionNeeds: "",
};

export const INITIAL_MARIANA_STIMULATION: MarianaStimulationState = {
  currentCategory: "Inteligencia Musical — Instrumentos y vocabulario (ciclo 2 semanas)",
  smartcardDoneToday: false,
  expresoLeoDoneToday: false,
  leoConLeoDoneToday: false,
  stories: [
    { id: "st-1", title: "El patito feo", readCount: 1 },
    { id: "st-2", title: "Dumbo", readCount: 1 },
    { id: "st-3", title: "Los tres cerditos", readCount: 2, favorite: true },
    { id: "st-4", title: "Pinocho", readCount: 0 },
  ],
  notes:
    "Smartcard 10 min/día (4 tarjetas en orden variado). Expreso Leo: 1 canción/día + música clásica / naturaleza. Leo con Leo: leer de forma expresiva o usando a Leo como títere + álbum 365 historias con smart pen (activar app de realidad aumentada desde los 2 años para comprensión lectora).",
};

export const INITIAL_FAMILY_LIBRARY: FamilyLibraryItem[] = [
  // Etapa 1: Bases Emocionales y Cerebrales
  { id: "lib-b1", kind: "book", stageOrCategory: "Etapa 1 · Bases Emocionales", title: "El cerebro del niño", authorOrDirector: "Daniel Siegel", status: "por_leer" },
  { id: "lib-b2", kind: "book", stageOrCategory: "Etapa 1 · Bases Emocionales", title: "Disciplina sin lágrimas", authorOrDirector: "Daniel Siegel", status: "por_leer" },
  { id: "lib-b3", kind: "book", stageOrCategory: "Etapa 1 · Bases Emocionales", title: "Ni agresivos ni sumisos", authorOrDirector: "Eva Bach / Eva Millet", status: "por_leer" },
  { id: "lib-b4", kind: "book", stageOrCategory: "Etapa 1 · Bases Emocionales", title: "The Yes Brain (El cerebro afirmativo)", authorOrDirector: "Daniel Siegel", status: "por_leer" },
  { id: "lib-b5", kind: "book", stageOrCategory: "Etapa 1 · Bases Emocionales", title: "Confianza Cero, Expectativa Cien", authorOrDirector: "Galo Gutiérrez", status: "por_leer" },
  { id: "lib-b6", kind: "book", stageOrCategory: "Etapa 1 · Bases Emocionales", title: "El poder positivo de las emociones negativas", authorOrDirector: "Tim Lomas / T. Kashdan", status: "por_leer" },

  // Etapa 2: Crianza en Sociedad y Diversidad
  { id: "lib-b7", kind: "book", stageOrCategory: "Etapa 2 · Crianza y Sociedad", title: "Padres fuertes, hijas felices", authorOrDirector: "Meg Meeker", status: "por_leer" },
  { id: "lib-b8", kind: "book", stageOrCategory: "Etapa 2 · Crianza y Sociedad", title: "Educar hijas fuertes en una sociedad líquida", authorOrDirector: "Meg Meeker", status: "por_leer" },
  { id: "lib-b9", kind: "book", stageOrCategory: "Etapa 2 · Crianza y Sociedad", title: "Sé el papá que ella necesita", authorOrDirector: "Kevin Leman", status: "por_leer" },
  { id: "lib-b10", kind: "book", stageOrCategory: "Etapa 2 · Crianza y Sociedad", title: "Jugar", authorOrDirector: "André Stern", status: "por_leer" },
  { id: "lib-b11", kind: "book", stageOrCategory: "Etapa 2 · Crianza y Sociedad", title: "Cuentos para niños que se atreven a ser diferentes", authorOrDirector: "Ben Brooks", status: "por_leer" },
  { id: "lib-b12", kind: "book", stageOrCategory: "Etapa 2 · Crianza y Sociedad", title: "Alas para que os quiero", authorOrDirector: "Irene Vasco", status: "por_leer" },

  // Etapa 3: Hábitos, Mente y Toma de Decisiones
  { id: "lib-b13", kind: "book", stageOrCategory: "Etapa 3 · Hábitos y Mente", title: "El poder de los hábitos", authorOrDirector: "Charles Duhigg", status: "por_leer" },
  { id: "lib-b14", kind: "book", stageOrCategory: "Etapa 3 · Hábitos y Mente", title: "La vida secreta del cerebro", authorOrDirector: "Lisa Feldman Barrett", status: "por_leer" },
  { id: "lib-b15", kind: "book", stageOrCategory: "Etapa 3 · Hábitos y Mente", title: "El test de la golosina", authorOrDirector: "Walter Mischel", status: "por_leer" },
  { id: "lib-b16", kind: "book", stageOrCategory: "Etapa 3 · Hábitos y Mente", title: "Trimestre Cero", authorOrDirector: "Alejandra Ponce", status: "por_leer" },
  { id: "lib-b17", kind: "book", stageOrCategory: "Etapa 3 · Hábitos y Mente", title: "La trampa de la felicidad", authorOrDirector: "Russ Harris", status: "por_leer" },

  // Películas Familiares y de Pareja (filtradas sin contenido laboral Choucair)
  {
    id: "lib-m1",
    kind: "movie",
    stageOrCategory: "Película · Inteligencia Emocional",
    title: "Del revés (Inside Out)",
    discussionPrompt: "¿Qué emociones sentimos hoy y por qué todas cumplen una función útil?",
    status: "por_leer",
  },
  {
    id: "lib-m2",
    kind: "movie",
    stageOrCategory: "Película · Coraje y Autenticidad",
    title: "Mulan",
    discussionPrompt: "¿Cuándo vale la pena defender nuestras convicciones sin perder la empatía?",
    status: "por_leer",
  },
  {
    id: "lib-m3",
    kind: "movie",
    stageOrCategory: "Película · Pensamiento Crítico (Pareja)",
    title: "El club de los poetas muertos",
    discussionPrompt: "¿Cómo acompañamos a nuestros hijos para que tengan criterio propio y no vivan por presión?",
    status: "por_leer",
  },
  {
    id: "lib-m4",
    kind: "movie",
    stageOrCategory: "Película · Comunicación y Superación (Pareja)",
    title: "El discurso del rey",
    discussionPrompt: "¿Cómo influyen los miedos de infancia en nuestra voz adulta y cómo sanarlos?",
    status: "por_leer",
  },
];

export const INITIAL_PET_TRAINING: PetTrainingState = {
  commands: [
    { id: "cmd-1", name: "Sentada", purpose: "Base de calma antes de comer o salir", status: "logrado" },
    { id: "cmd-2", name: "Dame la pata", purpose: "Vínculo y manejo suave de patas", status: "logrado" },
    { id: "cmd-3", name: "Quieto", purpose: "Fundamental para visitas, puertas y paseos", status: "en_curso" },
    { id: "cmd-4", name: "Gira / Vuelta", purpose: "Enriquecimiento mental con refuerzo positivo", status: "logrado" },
    { id: "cmd-5", name: "Toca (mano u objetivo)", purpose: "Redirección de enfoque y autocontrol", status: "en_curso" },
    { id: "cmd-6", name: "A tu cama", purpose: "Control de espacio, calma con visitas y bebé", status: "en_curso" },
    { id: "cmd-7", name: "No mires / Mira aquí", purpose: "Redirección ante estímulos (celadores/perros)", status: "en_curso" },
    { id: "cmd-8", name: "Busca / Trae", purpose: "Descarga mental olfativa sin sobreexcitación", status: "pendiente" },
    { id: "cmd-9", name: "Slalom entre piernas", purpose: "Coordinación y conexión (solo Arya)", status: "pendiente" },
    { id: "cmd-10", name: "Rodar", purpose: "Avanzado, solo en calma (evitar en Mara por artrosis/cola)", status: "pendiente" },
  ],
  goals: [
    {
      id: "goal-1",
      petNames: "Arya",
      objective: "Ignorar celadores desde el carro",
      technique: "Premios calmantes + bloquear visión + desensibilización gradual en parqueadero",
      status: "en_curso",
      notes: "Practicar primero con el carro apagado.",
    },
    {
      id: "goal-2",
      petNames: "Arya",
      objective: "Girar al comando",
      technique: "Luring con premio en sesiones de 2–3 min",
      status: "logrado",
      notes: "Logrado en casa.",
    },
    {
      id: "goal-3",
      petNames: "Arya",
      objective: "Usar obstáculos caseros suaves sin miedo",
      technique: "Refuerzo positivo + túneles bajos de cobijas / caja olfativa",
      status: "pendiente",
      notes: "Solo para Arya; evitar saltos en Mara (artrosis/cola) y Micaela (ligamentos).",
    },
    {
      id: "goal-4",
      petNames: "Arya y Mara",
      objective: "No perseguir a Micaela",
      technique: "Señal 'quieta' + premios + refugio vertical para Micaela",
      status: "en_curso",
    },
    {
      id: "goal-5",
      petNames: "Arya y Mara",
      objective: "Calma con visitas",
      technique: "Ignorar 30–60 s + correa corta/cama + premiar 4 patas en el suelo",
      status: "en_curso",
      notes: "Enviar reglas a las visitas antes de llegar.",
    },
  ],
  groomingTasks: [
    { id: "gr-arya-1", petId: "pet-arya", label: "Cepillado con slicker brush + spray desenredante", frequency: "4–5x semana", doneThisWeek: false },
    { id: "gr-arya-2", petId: "pet-arya", label: "Revisión de orejas y almohadillas", frequency: "Semanal", doneThisWeek: false },
    { id: "gr-arya-3", petId: "pet-arya", label: "Baño hidratante (o corte higiénico cada 2–3m)", frequency: "Mensual", doneThisWeek: false },
    { id: "gr-mara-1", petId: "pet-mara", label: "Cepillado suave con guante de silicona", frequency: "2–3x semana", doneThisWeek: false },
    { id: "gr-mara-2", petId: "pet-mara", label: "Cepillado dental suave + revisión de encías (vigilar borde oral)", frequency: "2–3x semana", doneThisWeek: false },
    { id: "gr-mica-1", petId: "pet-micaela", label: "Cepillado con carda pequeña o guante para gatos", frequency: "1–2x semana", doneThisWeek: false },
    { id: "gr-mica-2", petId: "pet-micaela", label: "Corte de uñas y revisión de pelaje", frequency: "Cada 2 semanas", doneThisWeek: false },
  ],
};

export const PET_WEEKLY_ROUTINE_TABLE = [
  { day: "Lun", morning: "20m Arya (sola) + 10m Mara calma", afternoon: "Olfato individual", evening: "Paseo corto 10m", extra: "Cepillado Arya + snack Mara" },
  { day: "Mar", morning: "25m paseo tranquilo (calma)", afternoon: "Trucos + clicker (5–10m)", evening: "10m Arya sola + cierre", extra: "Cepillado ambas" },
  { day: "Mié", morning: "20m Arya + ejercicios de foco", afternoon: "Juego separado supervisado", evening: "Paseo corto + caricias Mara", extra: "Spray desenredante Arya" },
  { day: "Jue", morning: "15m observación (poca gente)", afternoon: "Trucos (girar, tocar)", evening: "10m paseo tranquilo", extra: "Limpieza dental Mara" },
  { day: "Vie", morning: "30m parque (alternadas)", afternoon: "Caja sensorial de olfato", evening: "10m + contacto suave", extra: "Revisar nudos Arya" },
  { day: "Sáb", morning: "Revisión general + 20m paseo", afternoon: "Juego libre seguro", evening: "Música suave + calma", extra: "Limpieza de orejas" },
  { day: "Dom", morning: "Paseo relajado (según movilidad Mara)", afternoon: "Juguetes interactivos", evening: "Rutina ligera + calma", extra: "Cepillado general + uñas Mica" },
];

export const PET_VISITOR_RULES_TEXT = `🐾 Reglas rápidas para visitar a Mara, Arya y Micaela (y cuidar a Mariana):
1. Al entrar, por favor ignora a Arya y Mara los primeros 30–60 segundos (sin hablarles fuerte ni mirarlas fijamente) hasta que tengan las 4 patas en el suelo.
2. No les des premios ni comida sin preguntar primero (Arya protege recursos y Mara tiene dieta hepática).
3. No permitas que se suban a muebles/camas ni las abraces si están acostadas descansando (Mara es senior y tiene dolor en cadera/cola).
4. Micaela tiene su zona tranquila: no la persigas ni la cargues si no se acerca primero.
¡Gracias por ayudarnos a mantenerlas tranquilas y seguras!`;

export const CAREGIVER_GUIDE_SHARE_TEXT = `🏡 Guía rápida de acuerdos para cuidadores y familia de Mariana (Andrés y Viviana):
1. Regla base: «Se puede sentir todo, no se puede hacer todo». Acompañamos con calma y límites claros; nunca gritos, castigos físicos, burlas ni amenazas («si no haces caso, te dejo»).
2. Autonomía corporal: Nunca obligamos besos ni abrazos (ella elige si saluda chocando la mano, moviendo la mano o abrazando). Usamos los nombres reales del cuerpo.
3. Pantallas y alimentación: Sin pantallas recreativas ni durante comidas. Agua como bebida habitual y comida real sin azúcar añadida ni premios con dulces.
4. Respeto a nuestras rutinas y acuerdos: Si surge alguna duda o desacuerdo, lo conversamos en privado entre adultos sin desautorizarnos delante de Mariana.
5. Mascotas: Supervisión 100% con Mara (senior, descanso intocable), Arya y Micaela.
¡Gracias por quererla tanto y apoyarnos en este camino!`;
