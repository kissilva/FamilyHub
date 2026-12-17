# Núcleo Familiar — contexto para auditoría externa

> Borrador basado en el contenido y los datos iniciales del repositorio al 16-12-2026. No es una exportación del estado familiar activo: el estado editable puede estar en IndexedDB/localStorage o sincronizado en Supabase. Ver `SCHEMA.md`.

## Alcance y estructura
- Aplicación familiar para Andrés y Viviana, con Mariana y un Segundo Bebé en camino; incluye las mascotas Mara, Arya y Micaela.
- El estado familiar se persiste como un `FamilyState` completo (`nucleo_familiar_state_v4`); el esquema describe RLS y sincronización, no acredita el despliegue remoto.
- Las secciones editables del Manual Vivo y registros activos pueden diferir de los valores iniciales en `src/data/initialData.ts`.

## Contenido, valores y guías
- Manual Vivo: filosofía/valores y finanzas; política tecnológica; alimentación y sueño; disciplina y reparación; prevención, intimidad y autonomía corporal; límites con familia extensa y guiones para cuidadores.
- Principios recurrentes: crianza firme y respetuosa, autonomía progresiva, consentimiento, cero castigo físico/amenazas, reparación adulta y límites flexibles sin culpa.
- Catálogo de seis pilares: desarrollo infantil; educación emocional/protección; padres/pareja; sistema familiar; bienestar animal; educación para la vida.
- Planes por etapas (0–12 meses, 12–24, 2–3, 3–5, 6–9 y 10–18 años): expectativas, habilidades, conversaciones, foco parental y señales a observar.
- Nueve guías temáticas: prevención de abuso y rutas de Colombia; intimidad/baño; normas según contexto; finanzas y consumismo; bullying; reeducación parental; sueño y transición de habitación; pareja/rutinas; conversaciones difíciles.
- Hay 11 actividades prácticas, por ejemplo autonomía doméstica, conexión antes del trabajo, riesgo razonable, límites con mascotas, autonomía corporal y conexión de pareja.
- La guía compartible para cuidadores recoge límites sobre trato, consentimiento, pantallas/alimentación, desacuerdos adultos y supervisión con mascotas.
- Las guías citan fuentes como OMS/OPS, UNICEF, AAP, ICBF y otras; este borrador no verifica sus citas, vigencia ni exactitud.

## Rutinas y seguimiento
- Rutinas flexibles personales: hábitos diarios (energía, gratitud, mascotas, crianza, estudio, ejercicio, trabajo, hogar, pantallas, lectura y sueño) y ocho hábitos semanales (disfrute, creatividad, familia, pareja, reflexión, hogar, alimentación y presupuesto).
- La pantalla de Rutinas incluye afirmaciones, reflexión emocional semanal —con opción de guardarla en Bitácora— y recordatorios privados de autocompasión/descanso.
- Rutina familiar diaria: 16 anclas desde despertar hasta dormir; cubre conexión, comidas, cepillado, paseo, pausas, juego y varias invitaciones al baño. Se presenta como adaptable, no como horario obligatorio.
- Plan semanal de juego familiar y movimiento: siete sesiones cada uno; juego motor, lenguaje, turnos, paseos y actividades con animales, con indicaciones de seguridad.
- Lista de observación del desarrollo: movimiento, lenguaje/pensamiento, social-emocional y preparación para el baño. Está descrita como observación/oportunidades de práctica, no como prueba diagnóstica.
- Bitácora registra eventos familiares, calma parental, contexto, etiquetas y posible presencia distractora del celular; incluye análisis de tendencias, detonantes y ajustes sugeridos.
- Revisión trimestral por hijos, padres, pareja y mascotas; permite marcar preguntas y anotar acuerdos. El valor inicial es 2026 Q4 y contiene puntuaciones/notas prellenadas.

## Asesoría y diagnósticos registrados
- El Asesor Situacional responde en cinco bloques: etapa/edad, evidencia y mitos, plan y guion, autoevaluación parental, y señales de alerta/especialista.
- Su “diagnóstico de etapa” es orientación generada por reglas/IA según contexto y edad; no es diagnóstico clínico. Los avisos pediátricos son motivos para consultar, no resultados de una evaluación.
- La salida puede ser de Gemini o respaldo local (`sourceMode`); el respaldo formula orientación general de primera infancia o convivencia con mascotas.
- No se identifican diagnósticos clínicos de Mariana en los datos iniciales. Salud Pediátrica sí contiene vacunas, perfil de alergias y registros de crecimiento, con campos pendientes; no reemplaza carné ni controles profesionales.
- Para Mara se registran alertas de movilidad/cola y control fecal que requieren valoración; alerta hepática crónica (nódulos, adrenal izquierda aumentada y albúmina baja); artrosis coxofemoral; y antecedente de fibroma odontogénico oral resecado con borde comprometido.
- Para Arya constan miedo/guardia y tirones de correa; también antecedente de dermatofitosis/alopecia traumática de enero de 2025, con resolución pendiente de confirmar.
- Para Micaela constan creatinina elevada, leucopenia/neutropenia e hiperproteinemia en enero de 2025, más cirugía ligamentaria de pata posterior derecha; hay controles y detalles pendientes.
- Estos son datos/alertas y antecedentes anotados en el seed, no una confirmación de estado clínico actual. El contexto del Asesor incluye historial, alertas y pendientes para no inventar diagnósticos.
- Bienestar Animal agrega alertas, cronología y pendientes clínicos, protocolos de convivencia, objetivos de entrenamiento, tareas de cuidado y rutina semanal.

## Puntos para auditoría
- Confirmar qué contenido inicial sigue vigente frente al estado guardado y quién lo revisó; las marcas de fecha/autores no prueban revisión clínica o científica.
- Verificar exactitud, referencias, jurisdicción y fecha de cada recomendación médica, pediátrica, veterinaria y de protección infantil; revisar protocolos de urgencia.
- Distinguir campos de ejemplo, observaciones familiares, antecedentes clínicos, hipótesis/alertas y diagnósticos profesionales; validar pendientes contra fuentes primarias.
- Revisar proporcionalidad de listas por edad, lenguaje no estigmatizante, privacidad de datos sensibles y límites de las salidas generadas por IA.
- Fuentes principales en el repo: `SCHEMA.md`, `src/data/initialData.ts`, `src/data/notionContent.ts`, `src/data/familySystemContent.ts`, `src/data/fenixFamilyPlay.ts`, `src/pages/RoutinesPage.tsx`, `src/pages/PlanPage.tsx`, `api/advisor.ts` y `api/analyze-patterns.ts`.
