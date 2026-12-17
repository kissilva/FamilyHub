export type RoutineCategory = "baby" | "sleep" | "home_reset_15m";

export interface RoutineStep {
  order: number;
  timeOrCue: string;
  action: string;
  safetyOrBoundaryNote: string;
  source: string;
}

export interface MasterRoutine {
  id: string;
  category: RoutineCategory;
  title: string;
  targetContext: string;
  goldenRule: string;
  steps: RoutineStep[];
  source: string;
}

export interface SosProtocol {
  id: string;
  title: string;
  trigger: string;
  immediatePhysicalAction: string;
  exactScript: string;
  planB: string;
  preventionForTomorrow: string;
  source: string;
}

export interface ScreenAgeRule {
  ageRange: string;
  dailyLimit: string;
  allowedUse: string;
  hardNoRules: string[];
  source: string;
}

export interface FunctionalSkillStage {
  ageRange: string;
  focusAreas: string[];
  realisticHomeTasks: string[];
  redFlagsToConsult: string[];
  source: string;
}

export interface ScreenAndSkillsGuide {
  screenRules: ScreenAgeRule[];
  skillsByStage: FunctionalSkillStage[];
}

export const MASTER_ROUTINES: MasterRoutine[] = [
  {
    id: "routine-baby-core",
    category: "baby",
    title: "Rutina Maestra: Bebe (0-12 meses)",
    targetContext: "Recien nacido conviviendo con Mariana y mascotas.",
    goldenRule: "Ritmo predecible basado en senales: Comer -> Despierto -> Dormir.",
    source: "OMS / AAP / AVSAB",
    steps: [
      {
        order: 1,
        timeOrCue: "Al despertar",
        action: "Alimentacion a libre demanda en un lugar tranquilo.",
        safetyOrBoundaryNote: "Mariana puede tener una caja especial disponible solo durante la lactancia.",
        source: "OMS / AAP Responsive Feeding",
      },
      {
        order: 2,
        timeOrCue: "Despues de eructar",
        action: "Tummy time supervisado, empezando con 3-5 minutos varias veces al dia.",
        safetyOrBoundaryNote: "Mantener barrera fisica respecto a Mara y Arya.",
        source: "AAP / AVSAB",
      },
      {
        order: 3,
        timeOrCue: "Primer bostezo",
        action: "Acostar boca arriba en cuna propia, superficie firme y plana.",
        safetyOrBoundaryNote: "Sin mantas sueltas, peluches ni colecho en sofa o sillon.",
        source: "AAP Safe Sleep",
      },
      {
        order: 4,
        timeOrCue: "Una vez al dia",
        action: "Reservar 10-15 minutos de tiempo uno-a-uno exclusivo con Mariana.",
        safetyOrBoundaryNote: "Anunciar inicio y fin con calma.",
        source: "CDC Essentials for Parenting",
      },
    ],
  },
  {
    id: "routine-sleep-master",
    category: "sleep",
    title: "Rutina Maestra: Sueño",
    targetContext: "Transicion nocturna predecible de 25-30 minutos.",
    goldenRule: "Misma secuencia cada noche: Brush, Book, Bed.",
    source: "AAP HealthyChildren",
    steps: [
      {
        order: 1,
        timeOrCue: "60 minutos antes",
        action: "Apagar pantallas y bajar la intensidad de las luces.",
        safetyOrBoundaryNote: "Evitar TV, celular y tablet en la ultima hora.",
        source: "AAP Media & Sleep",
      },
      {
        order: 2,
        timeOrCue: "30 minutos antes",
        action: "Bano breve, pijama y cepillado supervisado.",
        safetyOrBoundaryNote: "Usar elecciones cerradas sin perder el limite.",
        source: "AAP Brush, Book, Bed",
      },
      {
        order: 3,
        timeOrCue: "15 minutos antes",
        action: "Uno o dos cuentos cortos en voz baja.",
        safetyOrBoundaryNote: "Definir el numero de cuentos antes de empezar.",
        source: "AAP Healthy Sleep Habitats",
      },
      {
        order: 4,
        timeOrCue: "Hora de dormir",
        action: "Despedida breve y consistente; luz tenue o apagada.",
        safetyOrBoundaryNote: "Acompanarla de vuelta a la cama sin sermones.",
        source: "AAP / CDC",
      },
    ],
  },
  {
    id: "routine-home-reset-15m",
    category: "home_reset_15m",
    title: "Rutina Maestra: Aseo del hogar en 15 minutos",
    targetContext: "Cierre diario en pareja antes de la manana.",
    goldenRule: "Temporizador estricto de 15 minutos. Funcionalidad antes que perfeccion.",
    source: "AAP / AVSAB / CDC",
    steps: [
      {
        order: 1,
        timeOrCue: "Minutos 0-5",
        action: "Despejar mesones y cargar loza critica.",
        safetyOrBoundaryNote: "Sin restos de comida al alcance de mascotas.",
        source: "AVSAB",
      },
      {
        order: 2,
        timeOrCue: "Minutos 5-10",
        action: "Recoleccion rapida de juguetes y barrido de zona de juego.",
        safetyOrBoundaryNote: "Retirar piezas pequenas.",
        source: "AAP Home Safety",
      },
      {
        order: 3,
        timeOrCue: "Minutos 10-13",
        action: "Revisar agua, arenero y barreras nocturnas.",
        safetyOrBoundaryNote: "Arenero fuera del alcance de Mariana y el bebe.",
        source: "AVSAB / CDC",
      },
      {
        order: 4,
        timeOrCue: "Minutos 13-15",
        action: "Preparar panalera, ropa basica o llaves.",
        safetyOrBoundaryNote: "Reduce el estres de la manana.",
        source: "CDC",
      },
    ],
  },
];

export const SOS_PROTOCOLS: SosProtocol[] = [
  {
    id: "sos-videocall",
    title: "Videollamada familiar sin berrinche",
    trigger: "Mariana quiere manipular el celular o llora al colgar.",
    immediatePhysicalAction: "Sostener el telefono fuera de su alcance y sentarse a su lado.",
    exactScript: "\"El celular lo sostengo yo. En dos minutos vamos a decir chao y guardar el telefono.\"",
    planB: "Si intenta arrebatarlo, terminar rapido y ofrecer un objeto tactil real.",
    preventionForTomorrow: "Pactar una llamada breve y una senal clara de despedida.",
    source: "AAP Media & Video Chatting",
  },
  {
    id: "sos-overstimulation",
    title: "Sobreestimulación",
    trigger: "Llanto inconsolable, taparse los oidos o tirarse al piso.",
    immediatePhysicalAction: "Salir del entorno ruidoso y reducir palabras al minimo.",
    exactScript: "\"Hay mucho ruido. Vamos a un lugar tranquilo. Estoy contigo.\"",
    planB: "Sentarse cerca en silencio si no tolera abrazo.",
    preventionForTomorrow: "Acortar salidas cerca de siesta o comida.",
    source: "AAP / CDC",
  },
  {
    id: "sos-car-seat",
    title: "Resistencia a la silla del carro",
    trigger: "Arquea la espalda o se niega a dejarse abrochar.",
    immediatePhysicalAction: "Mantener calma y no arrancar sin arnes ajustado.",
    exactScript: "\"El carro no se mueve hasta que el cinturon haga clic. ¿Te subes o te ayudo?\"",
    planB: "Entregar un juguete exclusivo del carro y cantar.",
    preventionForTomorrow: "Salir con cinco minutos de margen.",
    source: "AAP Car Seat Safety",
  },
  {
    id: "sos-hand-street",
    title: "Soltar la mano en la calle",
    trigger: "Intenta correr cerca de carros o andenes.",
    immediatePhysicalAction: "Detenerse, agacharse y tomar su mano con firmeza segura.",
    exactScript: "\"En la calle damos la mano. Puedes caminar conmigo o te cargo.\"",
    planB: "Cargarla sin negociacion hasta llegar a zona segura.",
    preventionForTomorrow: "Recordar la regla antes de salir.",
    source: "AAP / CDC",
  },
  {
    id: "sos-dog-warning",
    title: "Mascota con señal de tensión",
    trigger: "Arya o Mara se congela, gruñe o muestra rigidez.",
    immediatePhysicalAction: "Llamar al perro a su espacio y retirar a Mariana; cerrar barrera.",
    exactScript: "\"Arya necesita espacio. Vamos a dejarla tranquila.\"",
    planB: "Lanzar premio de alto valor lejos de Mariana.",
    preventionForTomorrow: "Mantener camas, platos y masticables inaccesibles.",
    source: "AVSAB",
  },
  {
    id: "sos-food-refusal",
    title: "Rechazo o lanzar comida",
    trigger: "Tira comida o dice que no quiere comer.",
    immediatePhysicalAction: "No insistir ni sobornar. Retirar el plato con calma si tira comida.",
    exactScript: "\"La comida se queda en la mesa. Si la tiras, ya terminaste.\"",
    planB: "Esperar hasta la siguiente comida o merienda sin sustitutos inmediatos.",
    preventionForTomorrow: "Servir porciones pequenas e incluir un alimento seguro.",
    source: "Ellyn Satter Institute",
  },
  {
    id: "sos-hitting-biting",
    title: "Golpes o mordidas",
    trigger: "Frustracion o celos terminan en golpe o mordida.",
    immediatePhysicalAction: "Bloquear la mano con suavidad; atender primero al hijo lesionado.",
    exactScript: "\"No te dejo pegar. Pegar duele. Puedes golpear este cojin.\"",
    planB: "Separar fisicamente unos minutos sin castigo.",
    preventionForTomorrow: "Supervision cercana y anticipar hambre o cansancio.",
    source: "AAP / CDC",
  },
  {
    id: "sos-screen-off",
    title: "Berrinche al apagar la pantalla",
    trigger: "Llora o se niega cuando termina el tiempo pactado.",
    immediatePhysicalAction: "Apagar sin ceder y ofrecer una transicion fisica inmediata.",
    exactScript: "\"El tiempo termino. Vamos a elegir con que jugamos ahora.\"",
    planB: "Validar brevemente y no dar explicaciones largas.",
    preventionForTomorrow: "Usar temporizador visual y avisar dos minutos antes.",
    source: "AAP Family Media Plan",
  },
  {
    id: "sos-night-waking",
    title: "Despertar nocturno",
    trigger: "Llama llorando o sale buscando compania.",
    immediatePhysicalAction: "Acudir con luz minima y voz susurrada.",
    exactScript: "\"Es de noche. Estas segura. Te acompano un minuto.\"",
    planB: "Sentarse cerca hasta que se calme y retirarse sin juego.",
    preventionForTomorrow: "Revisar siesta y eliminar pantalla antes de dormir.",
    source: "AAP Healthy Sleep",
  },
  {
    id: "sos-dressing-rush",
    title: "Resistencia al pañal o vestido",
    trigger: "Se niega cuando hay prisa para salir.",
    immediatePhysicalAction: "Bajar a su nivel y ofrecer una eleccion cerrada.",
    exactScript: "\"¿Te acuestas aquí o prefieres que te ayude yo?\"",
    planB: "Realizar la accion con calma firme y rapida.",
    preventionForTomorrow: "Reservar un objeto seguro solo para el cambiador.",
    source: "CDC Essentials for Parenting",
  },
];

export const SCREEN_AND_SKILLS_GUIDE: ScreenAndSkillsGuide = {
  screenRules: [
    {
      ageRange: "0-18 meses",
      dailyLimit: "0 minutos",
      allowedUse: "Solo videollamada breve con acompañamiento adulto.",
      hardNoRules: ["Cero TV de fondo.", "Nunca usar pantalla para calmar o alimentacion."],
      source: "OMS / AAP",
    },
    {
      ageRange: "18-24 meses",
      dailyLimit: "Idealmente 0; solo bloques breves co-visualizados",
      allowedUse: "Contenido lento y educativo junto a un adulto.",
      hardNoRules: ["Cero uso en solitario.", "Cero pantallas en comidas o 60 min antes de dormir."],
      source: "OMS / AAP",
    },
    {
      ageRange: "2-5 años",
      dailyLimit: "Maximo 60 minutos al dia",
      allowedUse: "Contenido de alta calidad con co-visualizacion.",
      hardNoRules: ["Cero pantallas en habitaciones o como moneda emocional.", "Desactivar autoplay."],
      source: "OMS / AAP",
    },
  ],
  skillsByStage: [
    {
      ageRange: "0-12 meses",
      focusAreas: ["Control cefalico", "Intercambio vocal", "Alimentacion complementaria desde señales de madurez"],
      realisticHomeTasks: ["Explorar texturas seguras", "Sostener cuchara o vaso con ayuda"],
      redFlagsToConsult: ["No responde a sonidos fuertes", "No sostiene la cabeza", "Pierde habilidades"],
      source: "CDC / AAP",
    },
    {
      ageRange: "12-24 meses",
      focusAreas: ["Marcha autonoma", "Senalar para pedir", "Vocabulario funcional"],
      realisticHomeTasks: ["Guardar juguetes", "Botar pañal o papel", "Ayudar a quitarse prendas"],
      redFlagsToConsult: ["No camina a los 18 meses", "No señala ni imita", "No combina palabras"],
      source: "CDC / AAP",
    },
  ],
};
