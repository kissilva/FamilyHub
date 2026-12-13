export interface PregnancyWeekInfo {
  week: number;
  emoji: string;
  sizeComparison: string;
  lengthCm: string;
  weightGrams: string;
  milestone: string;
}

const PREGNANCY_WEEKS: PregnancyWeekInfo[] = [
  { week: 4, emoji: "🌱", sizeComparison: "Semilla de amapola", lengthCm: "0,2 cm", weightGrams: "< 1 g", milestone: "Implantación y formación inicial del tubo neural." },
  { week: 5, emoji: "🫘", sizeComparison: "Semilla de sésamo", lengthCm: "0,3 cm", weightGrams: "< 1 g", milestone: "Comienza a formarse el corazón y el sistema circulatorio." },
  { week: 6, emoji: "🫛", sizeComparison: "Lenteja", lengthCm: "0,6 cm", weightGrams: "< 1 g", milestone: "Primeros latidos cardíacos y esbozos de brazos y piernas." },
  { week: 7, emoji: "🫐", sizeComparison: "Arándano", lengthCm: "1,3 cm", weightGrams: "< 1 g", milestone: "Rápido crecimiento cerebral y formación facial temprana." },
  { week: 8, emoji: "🫒", sizeComparison: "Frambuesa / Aceituna", lengthCm: "1,6 cm", weightGrams: "1 g", milestone: "Se diferencian dedos, párpados y estructuras del oído interno." },
  { week: 9, emoji: "🍒", sizeComparison: "Cereza", lengthCm: "2,3 cm", weightGrams: "2 g", milestone: "Todos los órganos principales ya iniciaron su desarrollo." },
  { week: 10, emoji: "🍓", sizeComparison: "Fresa pequeña", lengthCm: "3,1 cm", weightGrams: "4 g", milestone: "Termina la etapa embrionaria; comienzan movimientos espontáneos." },
  { week: 11, emoji: "🍋", sizeComparison: "Higo / Limón pequeño", lengthCm: "4,1 cm", weightGrams: "7 g", milestone: "Las manos ya pueden abrirse y cerrarse; folículos pilosos activos." },
  { week: 12, emoji: "🥝", sizeComparison: "Ciruela / Kiwi pequeño", lengthCm: "5,4 cm", weightGrams: "14 g", milestone: "Reflejos tempranos presentes y cierre del primer trimestre." },
  { week: 13, emoji: "🍑", sizeComparison: "Durazno pequeño", lengthCm: "7,4 cm", weightGrams: "23 g", milestone: "Se forman huellas dactilares y cuerdas vocales." },
  { week: 14, emoji: "🍋", sizeComparison: "Limón grande", lengthCm: "8,7 cm", weightGrams: "43 g", milestone: "Puede hacer gestos faciales y practicar movimientos de succión." },
  { week: 15, emoji: "🍎", sizeComparison: "Manzana pequeña", lengthCm: "10,1 cm", weightGrams: "70 g", milestone: "Sensible a cambios de luz y fortalecimiento óseo." },
  { week: 16, emoji: "🥑", sizeComparison: "Aguacate", lengthCm: "11,6 cm", weightGrams: "100 g", milestone: "Comienza a percibir sonidos internos y latidos de Viviana." },
  { week: 17, emoji: "🍐", sizeComparison: "Pera", lengthCm: "13,0 cm", weightGrams: "140 g", milestone: "Desarrollo de grasa corporal inicial y mayor coordinación motora." },
  { week: 18, emoji: "🫑", sizeComparison: "Pimentón", lengthCm: "14,2 cm", weightGrams: "190 g", milestone: "Mielinización nerviosa activa; sus pataditas pueden empezar a sentirse." },
  { week: 19, emoji: "🍅", sizeComparison: "Tomate grande", lengthCm: "15,3 cm", weightGrams: "240 g", milestone: "Desarrollo acelerado de los cinco sentidos en el cerebro." },
  { week: 20, emoji: "🍌", sizeComparison: "Banano", lengthCm: "25,6 cm*", weightGrams: "300 g", milestone: "Mitad del embarazo (*medido de cabeza a talón); traga líquido amniótico." },
  { week: 21, emoji: "🥕", sizeComparison: "Zanahoria", lengthCm: "26,7 cm", weightGrams: "360 g", milestone: "Movimientos más fuertes y papilas gustativas activas." },
  { week: 22, emoji: "🥭", sizeComparison: "Papaya pequeña / Mango", lengthCm: "27,8 cm", weightGrams: "430 g", milestone: "Reconoce voces familiares (Andrés, Viviana y Mariana) al hablar cerca." },
  { week: 23, emoji: "🥭", sizeComparison: "Mango grande", lengthCm: "28,9 cm", weightGrams: "500 g", milestone: "Práctica de movimientos respiratorios y maduración pulmonar." },
  { week: 24, emoji: "🌽", sizeComparison: "Mazorca de maíz", lengthCm: "30,0 cm", weightGrams: "600 g", milestone: "Desarrollo del equilibrio en oído interno y ciclos sueño-vigilia." },
  { week: 25, emoji: "🥦", sizeComparison: "Coliflor / Brócoli grande", lengthCm: "34,6 cm", weightGrams: "660 g", milestone: "Responde a la música y a la voz con movimientos." },
  { week: 26, emoji: "🥬", sizeComparison: "Lechuga crespa", lengthCm: "35,6 cm", weightGrams: "760 g", milestone: "Empieza a abrir los ojos y maduran los alvéolos pulmonares." },
  { week: 27, emoji: "🥦", sizeComparison: "Repollo pequeño", lengthCm: "36,6 cm", weightGrams: "875 g", milestone: "Inicia fase de sueño REM y ondas cerebrales más complejas." },
  { week: 28, emoji: "🍆", sizeComparison: "Berenjena grande", lengthCm: "37,6 cm", weightGrams: "1.000 g", milestone: "Inicio del tercer trimestre; parpadea y gana peso rápidamente." },
  { week: 29, emoji: "🎃", sizeComparison: "Calabacín / Ahuyama pequeña", lengthCm: "38,6 cm", weightGrams: "1.150 g", milestone: "Músculos y pulmones siguen madurando; patadas firmes." },
  { week: 30, emoji: "🥬", sizeComparison: "Repollo grande", lengthCm: "39,9 cm", weightGrams: "1.320 g", milestone: "El cerebro forma pliegues más profundos y regula mejor temperatura." },
  { week: 31, emoji: "🥥", sizeComparison: "Coco", lengthCm: "41,1 cm", weightGrams: "1.500 g", milestone: "Procesa múltiples estímulos sensoriales y gana grasa subcutánea." },
  { week: 32, emoji: "🍈", sizeComparison: "Melón pequeño", lengthCm: "42,4 cm", weightGrams: "1.700 g", milestone: "Practica respiración, succión y deglución todos los días." },
  { week: 33, emoji: "🍍", sizeComparison: "Piña", lengthCm: "43,7 cm", weightGrams: "1.920 g", milestone: "Huesos endurecidos (cráneo aún flexible para el parto)." },
  { week: 34, emoji: "🍈", sizeComparison: "Melón cantalupo", lengthCm: "45,0 cm", weightGrams: "2.150 g", milestone: "Sistema nervioso central y pulmones muy avanzados." },
  { week: 35, emoji: "🍈", sizeComparison: "Melón honeydew", lengthCm: "46,2 cm", weightGrams: "2.380 g", milestone: "Riñones completamente desarrollados; menos espacio para girar." },
  { week: 36, emoji: "🥬", sizeComparison: "Papaya grande", lengthCm: "47,4 cm", weightGrams: "2.620 g", milestone: "Suele acomodarse cabeza abajo preparándose para nacer." },
  { week: 37, emoji: "🍉", sizeComparison: "Sandía pequeña", lengthCm: "48,6 cm", weightGrams: "2.860 g", milestone: "A término temprano: practica succión firme y respiración." },
  { week: 38, emoji: "🎃", sizeComparison: "Ahuyama mediana", lengthCm: "49,8 cm", weightGrams: "3.080 g", milestone: "Órganos listos para vida extrauterina; acumula reservas." },
  { week: 39, emoji: "🍉", sizeComparison: "Sandía mediana", lengthCm: "50,7 cm", weightGrams: "3.290 g", milestone: "A término completo: piel más rosada y reflejo de agarre fuerte." },
  { week: 40, emoji: "🍉", sizeComparison: "Sandía completa", lengthCm: "51,2 cm", weightGrams: "3.460 g", milestone: "Listo para nacer y conocer a Viviana, Andrés y Mariana." },
];

export function getPregnancyWeekInfo(gestationalWeeks: number): PregnancyWeekInfo {
  const clamped = Math.max(4, Math.min(40, Math.round(gestationalWeeks)));
  return (
    PREGNANCY_WEEKS.find((w) => w.week === clamped) ??
    PREGNANCY_WEEKS[PREGNANCY_WEEKS.length - 1]
  );
}
