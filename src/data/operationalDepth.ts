export interface SosOperationalDepth {
  whatNotToSayOrDo: string;
  regulationStep: string;
  reparativeClosing: string;
}

/**
 * Profundidad operativa 1:1 para los 17 protocolos SOS 15s:
 * qué NO decir/hacer, paso de co-regulación y cierre reparador.
 */
export const SOS_OPERATIONAL_DEPTH: Record<string, SosOperationalDepth> = {
  "sos-opposition-no": {
    whatNotToSayOrDo:
      "No dar sermones largos, no repetir la orden 5 veces subiendo el volumen ni decir «siempre llevas la contraria».",
    regulationStep:
      "Exhala lento 4 segundos, baja a la altura de sus ojos y relaja hombros antes de ofrecer las 2 opciones.",
    reparativeClosing:
      "«Qué bien elegiste cómo hacerlo. Me gusta cuando lo resolvemos en equipo.»",
  },
  "sos-hitting-biting": {
    whatNotToSayOrDo:
      "No devolver el golpe, no gritar «¡eres mala!» ni forzar un «pide perdón ya» en pleno desborde.",
    regulationStep:
      "Sostén su mano con firmeza suave sin apretar, mantén voz grave y quieta, y respira junto a ella hasta que afloje el cuerpo.",
    reparativeClosing:
      "«Ya pasó el enojo. Las manos son para cuidar; vamos a revisar juntos si la otra persona necesita hielo o un abrazo.»",
  },
  "sos-intense-tantrum": {
    whatNotToSayOrDo:
      "No intentar razonar en pico emocional, no amenazar con irte ni entregar una pantalla para callar el llanto.",
    regulationStep:
      "Siéntate cerca en el piso con postura abierta, ofrece presencia silenciosa y ritmo respiratorio lento visible.",
    reparativeClosing:
      "«Fue una ola muy grande y ya bajó. Estoy aquí contigo; ¿tomamos agua y seguimos?»",
  },
  "sos-clear-boundary": {
    whatNotToSayOrDo:
      "No ceder por cansancio tras decir «no» ni convertir el límite en una negociación eterna.",
    regulationStep:
      "Bloquea físicamente el peligro con calma, valida el deseo en 5 palabras y dirige su atención a la alternativa.",
    reparativeClosing:
      "«Sé que querías tocarlo; mi trabajo es cuidarte. Gracias por usar la opción segura.»",
  },
  "sos-december-holidays": {
    whatNotToSayOrDo:
      "No forzar saludos/abrazos con familiares, no abrir todos los regalos a la vez ni discutir crianza frente a la niña.",
    regulationStep:
      "Llévala 5 minutos a un cuarto tranquilo con luz baja, agua y contacto físico calmado para bajar decibeles.",
    reparativeClosing:
      "«Había mucho ruido y luces; descansar un rato te ayudó. Cuando quieras volvemos juntos.»",
  },
  "sos-bedtime-overstimulation": {
    whatNotToSayOrDo:
      "No hacer juegos bruscos, cosquillas intensas ni poner videos para «cansarla» antes de dormir.",
    regulationStep:
      "Baja luces, habla en susurro y aplica presión propioceptiva suave (abrazo largo tipo «sándwich» o cuento repetitivo).",
    reparativeClosing:
      "«Tu cuerpo ya está bajando la velocidad. Aquí estoy mientras te duermes segura.»",
  },
  "sos-outings-public": {
    whatNotToSayOrDo:
      "No regañar por «qué dirá la gente», no prometer premios vacíos ni recurrir al celular como primer reflejo.",
    regulationStep:
      "Sal 2 minutos a un corredor o exterior tranquilo, caminen despacio y vuelve cuando su respiración se normalice.",
    reparativeClosing:
      "«Salir un momentico nos ayudó a recargar calma. Ahora probamos otra vez en la mesa.»",
  },
  "sos-hard-transitions": {
    whatNotToSayOrDo:
      "No cortar el juego en seco sin aviso previo ni cargar a la fuerza con prisa enojada.",
    regulationStep:
      "Usa temporizador visual/auditivo de 2 minutos y haz una despedida simbólica breve («chao columpio, volvemos pronto»).",
    reparativeClosing:
      "«Sé que cuesta dejar lo que nos gusta; lo lograste y ahora vamos a lo siguiente.»",
  },
  "sos-food-refusal": {
    whatNotToSayOrDo:
      "No rogar «una cucharadita por mamá», no sobornar con postre ni cocinar un menú paralelo distinto.",
    regulationStep:
      "Mantén rostro neutro, conversa de temas agradables sin comentar cuánto come y confía en su autorregulación.",
    reparativeClosing:
      "«Escuchaste a tu barriguita. En la próxima comida/merienda volveremos a sentarnos juntos.»",
  },
  "sos-videocall": {
    whatNotToSayOrDo:
      "No hacer gestos de desesperación en cámara ni entregar el celular para comprar silencio.",
    regulationStep:
      "Haz contacto visual de 10 segundos, pon tu mano en su espalda y entrégale la bandeja especial de reuniones.",
    reparativeClosing:
      "«Gracias por esperar mientras terminé la llamada. Ahora tienes 10 minutos completos conmigo.»",
  },
  "sos-overstimulation": {
    whatNotToSayOrDo:
      "No sumar más preguntas, juguetes ni música cuando ya muestra signos de saturación sensorial.",
    regulationStep:
      "Reduce estímulos al mínimo (silencio, luz tenue, abrazo firme o agua fresca) durante 3–5 minutos.",
    reparativeClosing:
      "«Tu cerebro necesitaba una pausa del ruido. Ya se siente más tranquilo.»",
  },
  "sos-car-seat": {
    whatNotToSayOrDo:
      "No arrancar el vehículo sin asegurar el arnés ni negociar «solo esta cuadra en las piernas».",
    regulationStep:
      "Acompaña el llanto con voz serena mientras ajustas el arnés firme y ofreces un juguete blando o canción fija del carro.",
    reparativeClosing:
      "«Ya estás segura en tu silla. Cantemos nuestra canción mientras llegamos.»",
  },
  "sos-hand-street": {
    whatNotToSayOrDo:
      "No soltar la mano en vía vehicular por evitar llanto ni correr gritando detrás de ella.",
    regulationStep:
      "Detente en el andén, agáchate con firmeza calmada y da solo dos opciones seguras: mano o coche/brazos.",
    reparativeClosing:
      "«En la calle siempre nos cuidamos de los carros. Gracias por darme la mano.»",
  },
  "sos-dog-warning": {
    whatNotToSayOrDo:
      "No regañar ni castigar a Mara o Arya por gruñir/apartarse (quitar el aviso aumenta el riesgo de mordida).",
    regulationStep:
      "Interponte suavemente con tu cuerpo entre la niña y la mascota, lleva a Mariana a otra actividad y protege la cama santuario.",
    reparativeClosing:
      "«Mara/Arya nos avisó que necesitaba espacio y supimos escucharla. Así cuidamos a toda la familia.»",
  },
  "sos-screen-off": {
    whatNotToSayOrDo:
      "No dar «5 minuticos más» tras decir que se acabó ni arrebatar el dispositivo bruscamente.",
    regulationStep:
      "Anticipa el cierre 2 minutos antes, permite que ella presione el botón de apagar y valida la frustración sin ceder.",
    reparativeClosing:
      "«Apagar cuesta un poquito y lo hiciste tú misma. Ahora vamos a jugar con tus bloques.»",
  },
  "sos-night-waking": {
    whatNotToSayOrDo:
      "No encender luces brillantes, no abrir conversaciones largas ni iniciar juego nocturno.",
    regulationStep:
      "Mantén luz cálida mínima, voz monótona y contacto físico predecible (mano en espalda o arrullo breve).",
    reparativeClosing:
      "«Es de noche, todos descansamos y estás segura en tu cama. Mañana jugamos.»",
  },
  "sos-dressing-rush": {
    whatNotToSayOrDo:
      "No vestirla con jalones bruscos ni descargar el estrés del horario diciendo «por tu culpa llegamos tarde».",
    regulationStep:
      "Respira 3 segundos, convierte una prenda en reto lúdico de 20 segundos («¿dónde se escondió tu pie?») y ofrece elegir 1 accesorio.",
    reparativeClosing:
      "«Lo logramos juntos y sin gritos. Listos para salir.»",
  },
};

/**
 * Criterios observables y verificables para considerar dominado cada uno
 * de los 8 módulos de la Academia 24–36 meses.
 */
export const ACADEMY_COMPLETION_CRITERIA: Record<string, string[]> = {
  "mod-opposition-no": [
    "Completar el simulador eligiendo la respuesta de 2 opciones cerradas.",
    "Reemplazar al menos 3 órdenes directas del día por opciones A/B sin lucha de poder.",
    "Practicar 1 juego de autonomía relacionado en el Laboratorio sin pantallas.",
  ],
  "mod-tantrums-hitting": [
    "Completar el simulador diferenciando bloqueo físico suave de castigo/sermón.",
    "Guardar el guion exacto de límite físico en favoritos SOS.",
    "Practicar un juego de descarga segura (soplar bola o respiración con peluche) en momento de calma.",
  ],
  "mod-clear-boundaries-battles": [
    "Aplicar la regla de 3 segundos de la Matriz de Batallas en al menos 2 decisiones del día.",
    "Sostener un límite de seguridad no negociable (calle/silla/estufa) sin gritar ni ceder.",
    "Completar el simulador y registrar el cierre reparador en Bitácora.",
  ],
  "mod-language-play-lab": [
    "Ejecutar 10–15 minutos de juego sin pantallas aplicando expansión de vocabulario.",
    "Completar el simulador de transición fuera de pantallas/videollamadas.",
    "Marcar al menos 2 juegos del banco de lenguaje o motricidad fina esta semana.",
  ],
  "mod-sleep-landing": [
    "Ejecutar la secuencia de aterrizaje de 15 minutos con luz baja y cero pantallas antes de dormir.",
    "Completar el simulador de sobreestimulación nocturna.",
    "Registrar 3 noches seguidas de cuento antes de dormir en el Tracker de Hábitos.",
  ],
  "mod-feeding-ellyn-satter": [
    "Aplicar la División de Responsabilidades en 3 comidas sin ruegos ni menú paralelo.",
    "Completar el simulador de rechazo de comida.",
    "Practicar un juego de motricidad fina con cuchara/trasvase fuera de la hora de comida.",
  ],
  "mod-outings-holidays": [
    "Armar el kit de bolsillo sin pantallas (3 ítems rotativos) antes de la siguiente salida.",
    "Definir con Viviana/Andrés el plan de descompresión de 5 minutos para visitas o fiestas.",
    "Completar el simulador de salidas y guardar el guion en favoritos SOS.",
  ],
  "mod-pets-coexistence": [
    "Verificar cama santuario de Mara, tapetes antideslizantes y escape escalonado de Micaela.",
    "Modelar con Mariana el saludo a distancia sin tocar zona posterior ni molestar descansos.",
    "Completar el simulador de convivencia y actualizar al menos 1 pendiente clínico en Mascotas.",
  ],
};

export interface CareRedFlagGroup {
  id: "pediatric" | "mara" | "arya" | "micaela";
  title: string;
  callTarget: string;
  signals: string[];
  source: string;
}

/**
 * Señales de alerta roja estrictamente de observación y derivación profesional
 * (no contiene maniobras clínicas domésticas no validadas).
 */
export const CARE_RED_FLAGS: CareRedFlagGroup[] = [
  {
    id: "pediatric",
    title: "Alertas rojas infantiles (Mariana y Segundo Bebé)",
    callTarget: "Llamar al 123 o acudir a Urgencias EPS",
    signals: [
      "Dificultad para respirar (hundimiento de costillas, aleteo nasal, coloración azulada).",
      "Decaimiento extremo, somnolencia inusual o dificultad para despertar.",
      "Fiebre en bebé menor de 3 meses, convulsión o rigidez de cuello.",
      "Signos de deshidratación (sin orinar >6–8 h, llanto sin lágrimas, boca muy seca).",
      "Ingestión accidental de medicamentos, químicos o golpe fuerte en la cabeza con vómito/somnolencia.",
    ],
    source: "AAP HealthyChildren / OMS (orientación de derivación; confirmar con pediatra)",
  },
  {
    id: "mara",
    title: "Alertas rojas · Mara (Senior 14a)",
    callTarget: "Llamar de inmediato a Veterinaria 24h",
    signals: [
      "Pérdida de control urinario o imposibilidad súbita de levantarse / arrastre de patas traseras.",
      "Dolor agudo en lomo, caderas o base de la cola.",
      "Sangrado, mal olor intenso o crecimiento visible en encía/cavidad oral (borde comprometido).",
      "Vómito persistente, abdomen distendido o decaimiento marcado (antecedente hepático).",
    ],
    source: "Historial clínico Mara + WSAVA / AAHA",
  },
  {
    id: "arya",
    title: "Alertas rojas · Arya",
    callTarget: "Consultar Veterinario / Etólogo clínico",
    signals: [
      "Reaparición de lesiones circulares sin pelo, costras o rascado intenso (antecedente dermatofitosis).",
      "Escalada de conducta de guardia, rigidez extrema o intento de mordida cerca de Mariana.",
      "Vómitos repetidos, fiebre o letargo súbito.",
    ],
    source: "Historial clínico Arya + AVSAB",
  },
  {
    id: "micaela",
    title: "Alertas rojas · Micaela (Felina · Antecedente renal)",
    callTarget: "Llamar de inmediato a Veterinaria 24h",
    signals: [
      "Entra al arenero con esfuerzo repetido sin producir orina (urgencia vital).",
      "Más de 24 horas sin comer o vómitos repetidos.",
      "Respiración con la boca abierta o ocultamiento súbito con decaimiento.",
      "Cojera aguda o negativa a apoyar pata trasera derecha (cirugía de ligamentos).",
    ],
    source: "Historial clínico Micaela + ISFM",
  },
];
