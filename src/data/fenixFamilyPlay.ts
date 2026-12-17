export interface AnimalMovementMove {
  name: string;
  child: string;
  adult: string;
}

export interface AnimalMovementDay {
  id: string;
  title: string;
  intention: string;
  minutes: number;
  moves: AnimalMovementMove[];
}

export interface FamilyActivity {
  id: string;
  title: string;
  minutes: number;
  child: string;
  adult: string;
  dogs?: string;
}

export interface FamilyPlayDay {
  title: string;
  intention: string;
  activities: FamilyActivity[];
}

export type RoutinePeriod = "morning" | "day" | "closing";

export interface FamilyRoutineAnchor {
  id: string;
  anchor: string;
  title: string;
  minutes: number;
  child: string;
  adult: string;
  period: RoutinePeriod;
  potty?: boolean;
  context?: "CHILD_AND_DOGS";
}

export interface DevelopmentItem {
  id: string;
  label: string;
  note?: string;
}

export interface DevelopmentGroup {
  id: string;
  name: string;
  items: DevelopmentItem[];
}

export const WEEKDAYS = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
] as const;

export function currentFamilyWeekday(date = new Date()): number {
  return (date.getDay() + 6) % 7;
}

export const ANIMAL_MOVEMENT_WEEK: AnimalMovementDay[] = [
  {
    id: "animal-monday",
    title: "Bosque de animales",
    intention: "Movilidad global y coordinación",
    minutes: 8,
    moves: [
      { name: "Oso", child: "Caminar como oso hasta un juguete y volver; puede hacerlo de pie si quiere.", adult: "3 × 20 s de bear crawl. Usa puños o manos en sofá si molesta la muñeca." },
      { name: "Gato", child: "Redondear y estirar la espalda mientras hace «miau».", adult: "2 × 6 gato-vaca, lento y sin forzar el cuello." },
      { name: "Rana", child: "Agacharse y avanzar caminando o con un salto opcional.", adult: "2 × 6 sentadillas cómodas; no busques profundidad si molesta la rodilla." },
    ],
  },
  {
    id: "animal-tuesday",
    title: "Safari de equilibrio",
    intention: "Equilibrio, cadera y lenguaje",
    minutes: 8,
    moves: [
      { name: "Elefante", child: "Caminar con un brazo como trompa y nombrar lo que encuentra.", adult: "2 × 8 bisagras de cadera con alcance alterno." },
      { name: "Flamenco", child: "Probar un pie arriba con una mano apoyada y cambiar cuando quiera.", adult: "3 × 15 s por lado con apoyo cercano." },
      { name: "Mono lateral", child: "Dar pasos grandes de lado; no necesita agacharse.", adult: "2 × 8 pasos laterales por lado, con sentadilla ligera." },
    ],
  },
  {
    id: "animal-wednesday",
    title: "Aventura en el océano",
    intention: "Core, glúteos y conciencia corporal",
    minutes: 8,
    moves: [
      { name: "Cangrejo", child: "Desplazarse sentada usando manos y pies o caminar hacia atrás.", adult: "3 × 20 s de mesa invertida; cambia por puente de glúteo si molesta la muñeca." },
      { name: "Foca", child: "Tumbarse boca abajo, mirar al frente y hacer sonidos.", adult: "2 × 6 extensiones torácicas suaves, sin comprimir la zona lumbar." },
      { name: "Estrella de mar", child: "Abrir brazos y piernas y luego hacerse pequeña.", adult: "2 × 6 alcances contralaterales por lado." },
    ],
  },
  {
    id: "animal-thursday",
    title: "Jungla en movimiento",
    intention: "Alcance, control y ritmo",
    minutes: 8,
    moves: [
      { name: "Jirafa", child: "Ponerse alta para alcanzar hojas imaginarias.", adult: "2 × 10 elevaciones de talón con alcance overhead." },
      { name: "León", child: "Gatear, parar y rugir cuando tú lo indiques.", adult: "3 × 20 s de bear hold elevado; evita carga dolorosa en la muñeca." },
      { name: "Cebra", child: "Marchar rápido y lento siguiendo tus palabras.", adult: "3 × 30 s de marcha activa, alternando ritmos." },
    ],
  },
  {
    id: "animal-friday",
    title: "Jardín de insectos",
    intention: "Cadera, hombros y cambios de nivel",
    minutes: 8,
    moves: [
      { name: "Mariposa", child: "Sentarse y mover las rodillas como alas sin empujarlas.", adult: "2 × 30 s de mariposa activa, espalda larga." },
      { name: "Oruga", child: "Hacerse larga y corta en el suelo o contra la pared.", adult: "2 × 6 caminatas de manos en pared; evita el inchworm si irrita la muñeca." },
      { name: "Saltamontes", child: "Pasar sobre una línea caminando; saltar es opcional.", adult: "3 × 20 s de pasos rápidos sobre una línea, sin impacto si la rodilla molesta." },
    ],
  },
  {
    id: "animal-saturday",
    title: "Animales de la granja",
    intention: "Piernas, postura y juego de imitación",
    minutes: 8,
    moves: [
      { name: "Pato", child: "Caminar con pasos cortos y hacer «cuac»; no necesita agacharse.", adult: "2 × 8 pasos laterales por lado con cadera atrás y rango cómodo." },
      { name: "Caballo", child: "Marchar y cambiar entre rápido, lento y quieto.", adult: "3 × 30 s de marcha alta controlada." },
      { name: "Perro que se estira", child: "Imitar libremente al perro al despertar.", adult: "2 × 6 bisagras con manos apoyadas en sofá o pared para descargar muñecas." },
    ],
  },
  {
    id: "animal-sunday",
    title: "Animales tranquilos",
    intention: "Respiración, movilidad y vuelta a la calma",
    minutes: 7,
    moves: [
      { name: "Gato que despierta", child: "Estirarse y hacerse pequeña como un gato.", adult: "2 × 6 gato-vaca o versión de pie con manos en muslos." },
      { name: "Tortuga", child: "Esconderse en una bolita y volver a mirar.", adult: "3 respiraciones lentas en postura de niño alta o sentado." },
      { name: "Mariposa", child: "Mover las piernas como alas mientras cuentan una historia.", adult: "2 × 30 s de movilidad activa de cadera, sin presionar las rodillas." },
    ],
  },
];

const sharedClose: FamilyActivity = {
  id: "calm-close",
  title: "Vuelta a la calma y palabras",
  minutes: 2,
  child: "Respirar como si oliera una flor y nombrar una cosa que vio o hizo.",
  adult: "Respiración nasal lenta y movilidad suave de hombros y cadera.",
};

export const FAMILY_PLAY_WEEK: FamilyPlayDay[] = [
  {
    title: "Animales del bosque",
    intention: "Movilidad, imitación y lenguaje",
    activities: [
      { id: "forest-warmup", title: "Sigue al guía", minutes: 3, child: "Caminar, parar y copiar un gesto sencillo.", adult: "Marcha activa, sentadilla cómoda y alcances alternos.", dogs: "Las perras observan desde un lugar separado durante el juego de suelo." },
      { id: "bear-cat-frog", title: "Oso, gato y rana", minutes: 7, child: "Imitar animales libremente; puede caminar en vez de saltar.", adult: "3 rondas: oso 20 s, gato-vaca 6 repeticiones, sentadilla de rana 6 repeticiones. Usa puños o apoyo alto si molesta la muñeca." },
      { ...sharedClose, id: "monday-close" },
    ],
  },
  {
    title: "Pelota y palabras",
    intention: "Coordinación, turnos y comunicación",
    activities: [
      { id: "ball-roll", title: "Rodar y patear", minutes: 6, child: "Rodar la pelota por turnos y probar a patearla.", adult: "Zancada asistida o bisagra para recogerla; 6 por lado sin prisa." },
      { id: "body-parts", title: "Busca y nombra", minutes: 4, child: "Señalar dos partes del cuerpo, colores u objetos mientras se mueve.", adult: "Equilibrio a una pierna con apoyo, 3 × 15 s por lado." },
      { ...sharedClose, id: "tuesday-close" },
    ],
  },
  {
    title: "Equilibrio y paseo",
    intention: "Exploración segura y capacidad aeróbica",
    activities: [
      { id: "line-walk", title: "Camino de cinta", minutes: 5, child: "Caminar sobre o junto a una línea, pasar por encima de objetos bajos.", adult: "Caminata talón-punta y step-over controlado, 3 vueltas." },
      { id: "family-walk", title: "Paseo de exploración", minutes: 10, child: "Buscar tres cosas: una hoja, un color y un sonido.", adult: "Caminata ágil manteniendo una conversación cómoda.", dogs: "Un adulto controla las correas; la niña no sostiene una perra fuerte y nunca queda sola con ellas." },
      { ...sharedClose, id: "wednesday-close" },
    ],
  },
  {
    title: "Cuento en movimiento",
    intention: "Imaginación, comprensión y movilidad",
    activities: [
      { id: "story-flow", title: "Representar un cuento", minutes: 8, child: "Elegir un animal, hacer su sonido y completar frases de dos palabras sin corregirla durante el juego.", adult: "Flujo suave: bisagra, estocada corta, rotación torácica y alcance; 5 repeticiones por lado." },
      { id: "toy-combine", title: "Construir una escena", minutes: 5, child: "Combinar dos juguetes o abrir/cerrar una caja con botón o perilla.", adult: "Sentadilla isométrica apoyada 3 × 20 s mientras acompaña el juego." },
      { ...sharedClose, id: "thursday-close" },
    ],
  },
  {
    title: "Salta, pisa y congélate",
    intention: "Ritmo, piernas y autocontrol",
    activities: [
      { id: "dance-freeze", title: "Baile y estatua", minutes: 5, child: "Bailar y quedarse quieta al parar la música.", adult: "Paso lateral, marcha alta y shadow boxing suave." },
      { id: "floor-islands", title: "Islas en el suelo", minutes: 6, child: "Caminar o saltar entre marcas según su capacidad; saltar no es obligatorio.", adult: "Step lateral o salto suave si rodilla y suelo lo permiten, 4 × 20 s." },
      { ...sharedClose, id: "friday-close" },
    ],
  },
  {
    title: "Aventura con las perras",
    intention: "Naturaleza, responsabilidad y paseo",
    activities: [
      { id: "sniff-walk", title: "Paseo de olfato", minutes: 15, child: "Caminar de la mano del adulto, observar y practicar «alto» y «vamos».", adult: "Caminar a ritmo variable sin jalar ni cargar a la niña durante el ejercicio.", dogs: "Evitar acercarse a perros desconocidos, comida o heces; lavarse las manos al terminar." },
      { id: "gentle-care", title: "Cuidado tranquilo", minutes: 3, child: "Ayudar a poner agua con el adulto; acariciar solo si la perra está tranquila.", adult: "Modelar manos suaves y reconocer señales de que el animal necesita espacio.", dogs: "Nunca abrazar, montar, tirar orejas/cola ni acercar la cara." },
      { ...sharedClose, id: "saturday-close" },
    ],
  },
  {
    title: "Yoga de animales",
    intention: "Calma, movilidad y vínculo",
    activities: [
      { id: "animal-shapes", title: "Formas de animales", minutes: 7, child: "Perro, gato, mariposa y estrella como juego, sin corregir ni sostener posturas.", adult: "2 rondas cómodas de gato-vaca, perro en apoyo alto, 90/90 y alcance lateral." },
      { id: "book-move", title: "Libro y movimiento", minutes: 5, child: "Señalar imágenes y representar una acción de cada página.", adult: "Sentarse en el suelo con postura cómoda y alternar posiciones de cadera." },
      { ...sharedClose, id: "sunday-close" },
    ],
  },
];

export const FAMILY_DAILY_ROUTINE: FamilyRoutineAnchor[] = [
  { id: "routine-wake", anchor: "Al despertar", title: "Conexión, agua y luz natural", minutes: 10, child: "Saludo, abrazo si lo quiere, abrir cortinas y ofrecer agua.", adult: "Agua, luz natural y evitar abrir el teléfono durante estos primeros minutos.", period: "morning" },
  { id: "routine-potty-wake", anchor: "Después de despertar", title: "Primera invitación al baño", minutes: 5, potty: true, child: "Invitarla al orinal, con pies apoyados. Puede sentarse brevemente o decir que no.", adult: "Modelar la secuencia: ropa abajo, sentarse, limpiarse con ayuda, ropa arriba y lavar manos. Sin premios, amenazas ni insistencia.", period: "morning" },
  { id: "routine-morning-play", anchor: "Mientras preparan desayuno", title: "Juego libre y conversación", minutes: 20, child: "Elegir entre dos juegos, narrar lo que hace y ayudar con una tarea segura.", adult: "Preparar desayuno hablando con frases cortas, esperando su respuesta y ampliando una palabra a dos o tres.", period: "morning" },
  { id: "routine-breakfast", anchor: "Mañana", title: "Desayuno juntos", minutes: 20, child: "Comer sentada, practicar cuchara y decidir cuánto comer de lo ofrecido.", adult: "Compartir la mesa, ofrecer variedad sin obligar a terminar y comer tu propio desayuno.", period: "morning" },
  { id: "routine-brush-am", anchor: "Después del desayuno", title: "Cepillado de dientes", minutes: 3, child: "Ella empieza y el adulto termina el cepillado. Escupe con ayuda; no usa enjuague bucal.", adult: "Cepillarte también. Para ella, cepillo suave y cantidad de pasta fluorada del tamaño de un grano de arroz por ser menor de 3 años.", period: "morning" },
  { id: "routine-dogs-am", anchor: "Mañana", title: "Paseo con las perras", minutes: 20, child: "Caminar tomada de la mano, buscar colores/sonidos y practicar «alto» y «vamos».", adult: "Controlar las correas y caminar a ritmo cómodo. La niña no sostiene una perra fuerte ni se acerca a heces o perros desconocidos.", context: "CHILD_AND_DOGS", period: "day" },
  { id: "routine-potty-return", anchor: "Al volver a casa", title: "Baño y lavado de manos", minutes: 5, potty: true, child: "Ofrecer el orinal y completar el lavado de manos aunque no haga pipí.", adult: "Observar señales y registrar el intento, no solo el resultado. Mantener siempre la misma secuencia.", period: "day" },
  { id: "routine-snack-am", anchor: "Media mañana", title: "Merienda y agua", minutes: 15, child: "Comer sentada y beber agua.", adult: "Pausa real del trabajo, hidratarte y comer si corresponde.", period: "day" },
  { id: "routine-lunch", anchor: "Mediodía", title: "Almuerzo familiar", minutes: 25, child: "Ayudar a llevar un objeto seguro a la mesa y comer sin pantallas.", adult: "Comer tu almuerzo, conversar y evitar usar comida como premio o castigo.", period: "day" },
  { id: "routine-potty-lunch", anchor: "5–20 min después del almuerzo", title: "Práctica breve de baño", minutes: 5, potty: true, child: "Sentarse solo si acepta, con un libro corto o canción. Terminar al pedirlo o tras pocos minutos.", adult: "Elogiar acciones concretas —avisar, intentar, lavarse— y reaccionar con calma ante accidentes.", period: "day" },
  { id: "routine-quiet", anchor: "Primera tarde", title: "Siesta o tiempo tranquilo", minutes: 60, child: "Dormir o mirar libros/jugar tranquilamente en un ambiente predecible.", adult: "Usar parte del tiempo para descanso, comida o trabajo concentrado; no convertir toda la pausa en tareas domésticas.", period: "day" },
  { id: "routine-snack-pm", anchor: "Al despertar", title: "Baño, merienda y reconexión", minutes: 15, potty: true, child: "Invitación corta al baño, agua y merienda.", adult: "Pausa de pantalla, observar ánimo y ajustar el resto del día si está cansada.", period: "closing" },
  { id: "routine-independent-play", anchor: "Tarde", title: "Juego autónomo acompañado", minutes: 20, child: "Elegir y explorar un juego mientras el adulto permanece disponible cerca.", adult: "Trabajo doméstico o pausa activa cercana; intervenir menos y describir más.", period: "closing" },
  { id: "routine-dinner", anchor: "Noche", title: "Cena y cierre activo", minutes: 25, child: "Cena sentada y ayudar a guardar algo sencillo.", adult: "Cena sin pantallas y paseo suave opcional después, si encaja con sueño y clima.", period: "closing" },
  { id: "routine-potty-bed", anchor: "Antes del baño/pijama", title: "Última invitación al baño", minutes: 5, potty: true, child: "Repetir la secuencia conocida sin forzar que produzca algo.", adult: "Preparar ropa y entorno para que participe; los accidentes nocturnos no son una falla.", period: "closing" },
  { id: "routine-brush-book-bed", anchor: "Rutina de dormir", title: "Baño, dientes, libro y cama", minutes: 30, child: "Baño breve si corresponde, cepillado asistido, uno o dos libros y hora de dormir estable.", adult: "Completar tu higiene, leer con ella y mantener el final predecible. Tras cepillarse, solo agua.", period: "closing" },
];

export const DEVELOPMENT_GROUPS: DevelopmentGroup[] = [
  {
    id: "movement",
    name: "Movimiento cotidiano",
    items: [
      { id: "runs", label: "Corre durante el juego" },
      { id: "kicks-ball", label: "Patea una pelota" },
      { id: "stairs-help", label: "Sube algunos escalones con o sin ayuda" },
      { id: "spoon", label: "Come con cuchara" },
      { id: "jump-practice", label: "Explora despegar ambos pies o pasar obstáculos bajos", note: "Es una oportunidad de práctica, no una exigencia a los 2 años." },
    ],
  },
  {
    id: "language",
    name: "Lenguaje y pensamiento",
    items: [
      { id: "two-words", label: "Combina al menos dos palabras" },
      { id: "book-point", label: "Señala algo en un libro cuando se lo preguntas" },
      { id: "body-parts", label: "Señala al menos dos partes del cuerpo" },
      { id: "gestures", label: "Usa gestos además de saludar o señalar" },
      { id: "two-hand-play", label: "Sostiene algo con una mano y lo manipula con la otra" },
      { id: "combined-toys", label: "Combina más de un juguete en el juego" },
    ],
  },
  {
    id: "social",
    name: "Social y emocional",
    items: [
      { id: "notices-feelings", label: "Nota cuando alguien está triste o lastimado" },
      { id: "checks-reaction", label: "Mira tu cara para saber cómo reaccionar en una situación nueva" },
      { id: "takes-turns", label: "Practica turnos cortos contigo" },
    ],
  },
  {
    id: "toilet",
    name: "Preparación para el baño",
    items: [
      { id: "dry-two-hours", label: "Permanece seca unas dos horas o después de la siesta" },
      { id: "signals-need", label: "Muestra o comunica que necesita ir" },
      { id: "simple-directions", label: "Sigue instrucciones sencillas" },
      { id: "clothes-help", label: "Camina al baño y ayuda a bajar/subir la ropa" },
      { id: "potty-interest", label: "Muestra interés por el orinal o ropa interior" },
    ],
  },
];

export const FAMILY_PLAY_SAFETY = [
  "Supervisión activa y cercana en todo momento.",
  "No usar a la niña como carga ni forzar saltos, estiramientos o posturas.",
  "Nunca dejarla sola con las perras; separar el juego de sus comidas, descanso y señales de incomodidad.",
  "Parar ante dolor, miedo, cansancio o pérdida de interés.",
] as const;

export const FAMILY_PLAY_SOURCES = [
  {
    label: "OMS: actividad, sueño y pantallas",
    url: "https://www.who.int/publications/i/item/9789241550536",
  },
  {
    label: "CDC: hitos a los 2 años",
    url: "https://www.cdc.gov/act-early/milestones/2-years.html",
  },
  {
    label: "AAP: plan positivo para el baño",
    url: "https://www.healthychildren.org/English/ages-stages/toddler/toilet-training/Pages/Creating-a-Toilet-Training-Plan.aspx",
  },
  {
    label: "AAP: dientes, libro y cama",
    url: "https://www.healthychildren.org/English/healthy-living/oral-health/Pages/Brush-Book-Bed.aspx",
  },
  {
    label: "CDC: pasta dental por edad",
    url: "https://www.cdc.gov/oral-health/prevention/about-fluoride.html",
  },
  {
    label: "CDC: seguridad con perros",
    url: "https://www.cdc.gov/healthy-pets/about/dogs.html",
  },
] as const;
