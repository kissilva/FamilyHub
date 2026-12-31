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

export type SosContextTag =
  | "crisis_golpes"
  | "calle_salidas"
  | "fiestas_dic"
  | "sueno"
  | "rutina_comida";

export interface SosProtocol {
  id: string;
  contextTag: SosContextTag;
  title: string;
  trigger: string;
  immediatePhysicalAction: string;
  exactScript: string;
  planB: string;
  preventionForTomorrow: string;
  source: string;
}

export interface BattleMatrixItem {
  id: string;
  title: string;
  detail: string;
  source: string;
}

export interface BattleMatrix {
  quickRule3Seconds: string;
  nonNegotiables: BattleMatrixItem[];
  unnecessaryBattles: BattleMatrixItem[];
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

export const BATTLE_MATRIX: BattleMatrix = {
  quickRule3Seconds:
    "¿Hay riesgo físico, daño a otros o quiebre de rutina crítica? Si NO → suelta o da 2 opciones.",
  nonNegotiables: [
    {
      id: "battle-safety",
      title: "Seguridad física",
      detail: "Calle, enchufes, fuego, altura y respeto al espacio de Mara, Arya y Micaela.",
      source: "AAP HealthyChildren / AVSAB",
    },
    {
      id: "battle-no-hitting",
      title: "No pegar, empujar ni morder",
      detail: "Bloqueo físico suave inmediato y frase neutra sin gritos.",
      source: "AAP HealthyChildren / CDC",
    },
    {
      id: "battle-car-seat",
      title: "Silla del carro",
      detail: "El carro no se mueve sin arnés ajustado, sin negociación.",
      source: "AAP Car Seat Safety",
    },
    {
      id: "battle-hygiene",
      title: "Higiene básica crítica",
      detail: "Cambio de pañal necesario, lavado de manos tras calle/baño y cepillado nocturno.",
      source: "AAP HealthyChildren / CDC",
    },
    {
      id: "battle-no-pacifier-screens",
      title: "Cero pantallas como calmante",
      detail: "No usar celular ni TV para frenar una pataleta o sustituir la comida.",
      source: "OMS / AAP Family Media Plan",
    },
  ],
  unnecessaryBattles: [
    {
      id: "letgo-outfit",
      title: "Ropa descombinada",
      detail: "Si es segura para el clima, dejarla elegir entre 2 prendas.",
      source: "CDC Essentials for Parenting",
    },
    {
      id: "letgo-cup",
      title: "Qué vaso o cuchara usar",
      detail: "Ofrecer 2 opciones seguras para darle sentido de control.",
      source: "CDC Essentials for Parenting",
    },
    {
      id: "letgo-walk-safe",
      title: "Caminar sola en zona segura",
      detail: "En parques, pasillos seguros o casa, permitir ritmo autónomo.",
      source: "OMS / CDC",
    },
    {
      id: "letgo-plate-order",
      title: "Orden de la comida en el plato",
      detail: "El adulto decide qué y cuándo; ella decide en qué orden y cuánto.",
      source: "Ellyn Satter Institute",
    },
    {
      id: "letgo-shoes",
      title: "Zapatos al revés un rato",
      detail: "Si no hay riesgo de caída en superficie lisa, dejar que explore y note incomodidad.",
      source: "AAP HealthyChildren",
    },
  ],
};

export const SOS_PROTOCOLS: SosProtocol[] = [
  {
    id: "sos-opposition-no",
    contextTag: "crisis_golpes",
    title: "Etapa «No me digas nada» / Oposición constante",
    trigger: "Dice «no» a todo, se opone a órdenes directas o quiere hacerlo sola.",
    immediatePhysicalAction:
      "Bajar a su altura, pausar 3 segundos y cambiar la orden por 2 opciones cerradas o un juego breve.",
    exactScript:
      "\"¿Caminamos al baño como oso o saltando como rana? Tú eliges.\"",
    planB:
      "Si sigue en «no» en una batalla no negociable, actuar con calma firme: \"Veo que no quieres; te ayudo yo con cuidado.\"",
    preventionForTomorrow:
      "Dar 3–4 micro-elecciones válidas en la mañana (vaso, cuento, camiseta) para llenar su tanque de autonomía.",
    source: "CDC Essentials for Parenting / AAP HealthyChildren",
  },
  {
    id: "sos-hitting-biting",
    contextTag: "crisis_golpes",
    title: "Cuando pega, empuja o lanza objetos",
    trigger: "Frustración, celos o impulso terminan en golpe, empujón o lanzamiento.",
    immediatePhysicalAction:
      "Bloqueo físico suave e inmediato de la mano (sin apretar ni gritar) y retirar el objeto duro; atender primero al lesionado.",
    exactScript:
      "\"No te dejo pegar. Las manos no son para golpear. Puedes empujar la pared o golpear este cojín.\"",
    planB:
      "Si vuelve a golpear o lanzar, separar físicamente 1–2 minutos a un espacio seguro acompañándola en calma, sin sermones.",
    preventionForTomorrow:
      "Practicar en calma qué hacer con manos enojadas (apretar plastilina, empujar pared) y anticipar hambre o sueño.",
    source: "AAP HealthyChildren / CDC",
  },
  {
    id: "sos-intense-tantrum",
    contextTag: "crisis_golpes",
    title: "Pataletas intensas y enojo por todo",
    trigger: "Llanto explosivo, gritos, tirarse al piso o rechazo a cualquier propuesta.",
    immediatePhysicalAction:
      "Asegurar el entorno, bajar tu voz y quedarte cerca respirando lento (co-regulación). Cero lógica, sermones ni castigos en pico emocional.",
    exactScript:
      "\"Estás muy enojada. Estoy aquí contigo hasta que pase la ola.\"",
    planB:
      "Si rechaza contacto físico, sentarte a 1 metro en silencio tranquilo; al bajar la ola, ofrecer agua, abrazo y 1 frase de cierre.",
    preventionForTomorrow:
      "Revisar si faltó sueño, comida o tiempo de conexión 1-a-1 antes de la hora crítica.",
    source: "AAP HealthyChildren / CDC",
  },
  {
    id: "sos-clear-boundary",
    contextTag: "crisis_golpes",
    title: "Quiere hacer algo que NO debe (límites claros)",
    trigger: "Intenta tocar la estufa, enchufes, objetos peligrosos o entrar a zona prohibida.",
    immediatePhysicalAction:
      "Interponer tu cuerpo suavemente o retirar el objeto de inmediato, sin debate ni enojo.",
    exactScript:
      "\"Quieres tocar la estufa; quema y no se toca. Puedes revolver esto frío aquí conmigo.\"",
    planB:
      "Si insiste llorando, sostener el límite moviéndola a un área segura y repetir una sola vez la alternativa concreta.",
    preventionForTomorrow:
      "Preparar el entorno con «sí» seguro (bloqueos físicos y 1 cajón/zona permitida cerca de ti).",
    source: "AAP HealthyChildren / CDC",
  },
  {
    id: "sos-december-holidays",
    contextTag: "fiestas_dic",
    title: "24 y 31 de diciembre (Fiesta, trasnocho, pólvora y regalos)",
    trigger: "Sobreestimulación por ruido, visitas, demasiados regalos, pólvora o presión familiar.",
    immediatePhysicalAction:
      "Abrir regalos por bloques (1–2 a la vez), llevarla a un rincón de descompresión de 5 min con un adulto y cerrar zona segura/ruido blanco para Mara, Arya y Micaela.",
    exactScript:
      "\"Hay mucha fiesta y ruido. Vamos 5 minutos al cuarto tranquilo a tomar agua y respirar.\" (A familiares: \"Gracias, hoy preferimos cuidar su descanso y abrir regalos de a pocos.\")",
    planB:
      "Si ya está desbordada por trasnocho, activar plan de salida/acostada anticipada por turnos entre Andrés y Viviana sin debatir con visitas.",
    preventionForTomorrow:
      "Proteger la siesta previa ese día, pasear y cansar a las perras antes del atardecer (AVSAB) y pactar de antemano cómo responder comentarios.",
    source: "AAP HealthyChildren / AVSAB / OMS",
  },
  {
    id: "sos-bedtime-overstimulation",
    contextTag: "sueno",
    title: "Sobreestimulación antes de dormir",
    trigger: "Corre sin parar, ríe descontrolada o pelea justo al acercarse la hora de dormir.",
    immediatePhysicalAction:
      "Activar secuencia de aterrizaje de 15 min: bajar luces, apagar pantallas/juegos bruscos, presión propioceptiva suave (abrazo firme o masaje lento) y cuento repetitivo con voz baja.",
    exactScript:
      "\"Bajamos las luces; tu cuerpo ya necesita descansar. Vamos a leer tu cuento despacito.\"",
    planB:
      "Si sigue agitada, 2 minutos de «empujar la pared» o «tortuga en la cama» antes de acostarse para descargar energía sin juego brusco.",
    preventionForTomorrow:
      "Cortar pantallas y juego físico intenso al menos 60 min antes de dormir y mantener la secuencia Brush, Book, Bed.",
    source: "AAP HealthyChildren / OMS",
  },
  {
    id: "sos-outings-public",
    contextTag: "calle_salidas",
    title: "Salidas: Restaurantes, Calle y Visitas familiares",
    trigger: "Inquietud en mesa, intento de correr en calle o escalada emocional frente a terceros.",
    immediatePhysicalAction:
      "Sacar 1 ítem del kit de bolsillo sin pantallas (3 ítems rotativos: stickers, libro pequeño, crayolas/imán). En calle: mano o coche sin negociación. Si escala, salir 2 min afuera.",
    exactScript:
      "\"Vamos 2 minutos afuera a tomar aire y mirar los árboles; cuando estés lista volvemos.\"",
    planB:
      "Turnarse cada 10 min entre adultos para caminar con ella afuera y no esperar que permanezca sentada 1 hora seguida.",
    preventionForTomorrow:
      "Llevar siempre el kit rotativo (guardarlo solo para salidas) y pedir comida de la niña apenas llegan al restaurante.",
    source: "AAP HealthyChildren / CDC",
  },
  {
    id: "sos-hard-transitions",
    contextTag: "rutina_comida",
    title: "Transiciones difíciles (parque, dejar de jugar, baño)",
    trigger: "Llora, se tira al suelo o se niega cuando hay que cambiar de actividad o irse.",
    immediatePhysicalAction:
      "Dar aviso visual/auditivo de 2 minutos (temporizador o canción), acercarse y despedirse del juego/lugar juntos.",
    exactScript:
      "\"En 2 minutos nos vamos. Vamos a decirle chao al tobogán. ¿Caminas o te llevo a caballito?\"",
    planB:
      "Permitir llevar 1 juguete pequeño de transición al carro/baño y sostener la salida con calma sin alargar «5 minutos más».",
    preventionForTomorrow:
      "Anticipar la secuencia antes de empezar (\"primero parque, después casa y almuerzo\") y usar siempre el mismo aviso de 2 min.",
    source: "CDC Essentials for Parenting / AAP HealthyChildren",
  },
  {
    id: "sos-food-refusal",
    contextTag: "rutina_comida",
    title: "Rechazo de comida o «solo quiero X»",
    trigger: "Rechaza el plato, pide otro alimento o tira comida buscando menú paralelo.",
    immediatePhysicalAction:
      "Aplicar División de Responsabilidades (Ellyn Satter): no rogar, no premiar ni cocinar menú paralelo. Retirar el plato con calma si tira comida.",
    exactScript:
      "\"Hoy la cena es esto; no tienes que comer si no tienes hambre. En la próxima merienda habrá fruta.\"",
    planB:
      "Mantener siempre 1 alimento familiar/seguro dentro del mismo plato (sin preparar algo extra aparte) y cerrar la comida sin drama.",
    preventionForTomorrow:
      "Servir porciones pequeñas, espaciar meriendas 2–3 horas antes de comidas principales y comer en mesa sin pantallas.",
    source: "Ellyn Satter Institute / AAP HealthyChildren",
  },
  {
    id: "sos-videocall",
    contextTag: "rutina_comida",
    title: "Videollamada familiar sin berrinche",
    trigger: "Mariana quiere manipular el celular o llora al colgar.",
    immediatePhysicalAction: "Sostener el teléfono fuera de su alcance y sentarse a su lado.",
    exactScript: "\"El celular lo sostengo yo. En dos minutos vamos a decir chao y guardar el teléfono.\"",
    planB: "Si intenta arrebatarlo, terminar rápido y ofrecer un objeto táctil real.",
    preventionForTomorrow: "Pactar una llamada breve y una señal clara de despedida.",
    source: "AAP Media & Video Chatting",
  },
  {
    id: "sos-overstimulation",
    contextTag: "fiestas_dic",
    title: "Sobreestimulación general",
    trigger: "Llanto inconsolable, taparse los oídos o tirarse al piso.",
    immediatePhysicalAction: "Salir del entorno ruidoso y reducir palabras al mínimo.",
    exactScript: "\"Hay mucho ruido. Vamos a un lugar tranquilo. Estoy contigo.\"",
    planB: "Sentarse cerca en silencio si no tolera abrazo.",
    preventionForTomorrow: "Acortar salidas cerca de siesta o comida.",
    source: "AAP / CDC",
  },
  {
    id: "sos-car-seat",
    contextTag: "calle_salidas",
    title: "Resistencia a la silla del carro",
    trigger: "Arquea la espalda o se niega a dejarse abrochar.",
    immediatePhysicalAction: "Mantener calma y no arrancar sin arnés ajustado.",
    exactScript: "\"El carro no se mueve hasta que el cinturón haga clic. ¿Te subes o te ayudo?\"",
    planB: "Entregar un juguete exclusivo del carro y cantar.",
    preventionForTomorrow: "Salir con cinco minutos de margen.",
    source: "AAP Car Seat Safety",
  },
  {
    id: "sos-hand-street",
    contextTag: "calle_salidas",
    title: "Soltar la mano en la calle",
    trigger: "Intenta correr cerca de carros o andenes.",
    immediatePhysicalAction: "Detenerse, agacharse y tomar su mano con firmeza segura.",
    exactScript: "\"En la calle damos la mano. Puedes caminar conmigo o te cargo.\"",
    planB: "Cargarla sin negociación hasta llegar a zona segura.",
    preventionForTomorrow: "Recordar la regla antes de salir.",
    source: "AAP / CDC",
  },
  {
    id: "sos-dog-warning",
    contextTag: "crisis_golpes",
    title: "Mascota con señal de tensión",
    trigger: "Arya o Mara se congela, gruñe o muestra rigidez.",
    immediatePhysicalAction: "Llamar al perro a su espacio y retirar a Mariana; cerrar barrera.",
    exactScript: "\"Arya necesita espacio. Vamos a dejarla tranquila.\"",
    planB: "Lanzar premio de alto valor lejos de Mariana.",
    preventionForTomorrow: "Mantener camas, platos y masticables inaccesibles.",
    source: "AVSAB",
  },
  {
    id: "sos-screen-off",
    contextTag: "rutina_comida",
    title: "Berrinche al apagar la pantalla",
    trigger: "Llora o se niega cuando termina el tiempo pactado.",
    immediatePhysicalAction: "Apagar sin ceder y ofrecer una transición física inmediata.",
    exactScript: "\"El tiempo terminó. Vamos a elegir con qué jugamos ahora.\"",
    planB: "Validar brevemente y no dar explicaciones largas.",
    preventionForTomorrow: "Usar temporizador visual y avisar dos minutos antes.",
    source: "AAP Family Media Plan",
  },
  {
    id: "sos-night-waking",
    contextTag: "sueno",
    title: "Despertar nocturno",
    trigger: "Llama llorando o sale buscando compañía.",
    immediatePhysicalAction: "Acudir con luz mínima y voz susurrada.",
    exactScript: "\"Es de noche. Estás segura. Te acompaño un minuto.\"",
    planB: "Sentarse cerca hasta que se calme y retirarse sin juego.",
    preventionForTomorrow: "Revisar siesta y eliminar pantalla antes de dormir.",
    source: "AAP Healthy Sleep",
  },
  {
    id: "sos-dressing-rush",
    contextTag: "rutina_comida",
    title: "Resistencia al pañal o vestido",
    trigger: "Se niega cuando hay prisa para salir.",
    immediatePhysicalAction: "Bajar a su nivel y ofrecer una elección cerrada.",
    exactScript: "\"¿Te acuestas aquí o prefieres que te ayude yo?\"",
    planB: "Realizar la acción con calma firme y rápida.",
    preventionForTomorrow: "Reservar un objeto seguro solo para el cambiador.",
    source: "CDC Essentials for Parenting",
  },
];

export const SCREEN_AND_SKILLS_GUIDE: ScreenAndSkillsGuide = {
  screenRules: [
    {
      ageRange: "0-18 meses",
      dailyLimit: "0 minutos",
      allowedUse: "Solo videollamada breve en vivo con acompañamiento adulto (AAP).",
      hardNoRules: ["Cero TV de fondo.", "Nunca usar pantalla para calmar o durante alimentación."],
      source: "OMS (2019) / AAP",
    },
    {
      ageRange: "18-24 meses",
      dailyLimit: "0 minutos (OMS 2019)",
      allowedUse: "Sin pantallas recreativas; solo videollamadas breves en vivo con familia (AAP).",
      hardNoRules: ["Cero uso en solitario.", "Cero pantallas en comidas o antes de dormir."],
      source: "OMS (2019) / AAP",
    },
    {
      ageRange: "2-5 años",
      dailyLimit: "Máximo 1 hora al día (cuanto menos mejor)",
      allowedUse: "Solo contenido de alta calidad co-visualizado con un adulto (OMS 2019 / AAP).",
      hardNoRules: ["Cero pantallas en habitaciones o como calmante emocional.", "Desactivar autoplay."],
      source: "OMS (2019) / AAP",
    },
  ],
  skillsByStage: [
    {
      ageRange: "0-12 meses",
      focusAreas: ["Control cefálico", "Intercambio vocal", "Alimentación complementaria desde señales de madurez"],
      realisticHomeTasks: ["Explorar texturas seguras", "Sostener cuchara o vaso con ayuda"],
      redFlagsToConsult: ["No responde a sonidos fuertes", "No sostiene la cabeza", "Pierde habilidades"],
      source: "CDC / AAP",
    },
    {
      ageRange: "12-24 meses",
      focusAreas: ["Marcha autónoma", "Señalar para pedir", "Vocabulario funcional"],
      realisticHomeTasks: ["Guardar juguetes", "Botar pañal o papel", "Ayudar a quitarse prendas"],
      redFlagsToConsult: ["No camina a los 18 meses", "No señala ni imita", "No combina palabras"],
      source: "CDC / AAP",
    },
    {
      ageRange: "24-36 meses",
      focusAreas: ["Frases de 2–3 palabras", "Juego simbólico y turnos", "Regulación con co-regulación adulta"],
      realisticHomeTasks: ["Llevar su plato", "Elegir entre 2 prendas", "Guardar cuentos con ayuda"],
      redFlagsToConsult: ["Pérdida de habilidades previas", "No usa frases de 2 palabras", "Falta de contacto visual o juego imitativo"],
      source: "CDC / AAP",
    },
  ],
};
