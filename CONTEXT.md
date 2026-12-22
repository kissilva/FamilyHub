# Núcleo Familiar — contexto para auditoría externa

> Actualizado al 21-12-2026 con base en el repositorio `/Users/kissilva/dev/nucleo-familiar` (producción: `https://nucleo-familiar-phi.vercel.app`). No es una exportación del estado familiar activo: el estado editable vive en IndexedDB/localStorage y puede sincronizarse en Supabase (`nucleo_familiar`). Ver `SCHEMA.md`.

## Alcance y estructura
- Aplicación PWA offline-first (Vite 6 + React 19 + TypeScript + Tailwind v4) para Andrés y Viviana, con Mariana (`2025-01-29`) y un Segundo Bebé en camino; incluye las mascotas Mara, Arya y Micaela.
- Navegación Orgánica Calmada de 4 tabs en móvil (`Hoy | Crianza | Cuidados | Más`) + botón fijo **SOS 1-Tap** (`EmergencyDrawer`) + toggle multi-dispositivo **Modo iPhone (Acción) / Modo Mac (Estudio)** vía `useDeviceContext`.
- Todo el estado editable se persiste en `FamilyState` (`nucleo_familiar_state_v4`) con merges no destructivos (`mergeRoutines`, `mergeEmergencyContacts`, `mergeHomeOps`, `mergeAcademyProgress`).

## Cerebro determinista, Academia Familiar y Ruta Hijos (100% offline)
- **Academia Familiar (`src/data/familyAcademy.ts`, `/academia`):** 6 áreas y 8 módulos guiados (24–36 meses, `Dummy → Experto`) con `deepGuide`, recursos curados (`deviceTarget`, `estimatedMinutes`, `activeTask`), enlace al Laboratorio de Juego sin pantallas (`skillPlaybooks.ts`), simulador interactivo `scenarioDrill` (con guardado de guiones en favoritos SOS), Panel de Filosofía Familiar y Tracker de Hábitos/Cuentos sin culpa.
- **Protocolos SOS 15s y Matriz de Batallas (`src/data/auditedFamilyProtocols.ts`, `/rutinas?tab=protocolos`):** 3 rutinas maestras, `BATTLE_MATRIX` (regla de 3 segundos, 5 batallas NO negociables y 5 INNECESARIAS) y 17 protocolos SOS con buscador y filtros (`Crisis/Golpes`, `Calle/Salidas`, `Fiestas Dic`, `Sueño`, `Comida/Transiciones`, `Batallas`).
- **Ruta Hijos (`src/data/curatedResources.ts`, `/plan?tab=ruta_hijos`, exclusiva en Núcleo Familiar):** postura fisiológica en el baño, actividades sensoriales 0–3m, Montessori 0–6m, movimiento libre/tummy time 0–12m, kit sensorial Dollarcity + Mom Bag, juegos para papás cansados, 6 libros para bebés, 4 canciones infantiles, 5 podcasts bilingües + 5 tips de fonoaudiología, 4 canales de regulación emocional, lista blanca (*Aprende Peque*, *Homeschool Pop*, *Super Simple Songs*, *Bluey*, *Miss Vale*) y lista de alerta (*Cocomelon*, *Plim Plim*, *La Granja de Zenón*).
- **Habilidades, Juego y Anclas (`src/data/skillPlaybooks.ts`, `src/data/fenixFamilyPlay.ts`):** 6 planes prácticos, 12 juegos con propósito (`readinessCues`), Animal Movement (7 días), Juego complementario (7 días), 19 observaciones de desarrollo y 16 anclas diarias con Mariana.

## Hogar en Pareja, Manual Vivo y Nutrición Fénix
- **Hogar (`/hogar`):** tareas rotativas (estilo Tody), agenda compartida (estilo TimeTree), lista de compras (estilo Bring!), rutina mínima anti-burnout, 4 recetas de limpieza natural seguras para bebé y mascotas, y tarjeta de solo lectura `FenixNutritionCard` (`/api/fenix-nutrition`, caché offline `nucleo_familiar_fenix_nutrition_v1`).
- **Manual Vivo (`/manual`):** secciones editables en Markdown + botón directo **WhatsApp Cuidadores**.
- **Revisión Trimestral (`/revision`):** 4 pilares con creación de nuevos trimestres, puntuación `1–5`, notas por ítem y las **7 preguntas clave de pareja** + Llamados de Unión (Gottman).

## Salud Pediátrica, Bienestar Animal y Asesoría IA
- **Salud Pediátrica (`/salud` / `/cuidados?view=salud`):** esquema PAI Colombia (1-tap + Drawer fecha/lote), controles de crecimiento OMS (peso/talla), ficha médica y alergias.
- **Bienestar Animal (`/mascotas` / `/cuidados?view=mascotas`):** historial clínico real y registro de nuevas consultas/exámenes para Mara (senior 2012, alerta neurológica/cola Dic 2026, hepático crónico, artrosis, borde oral), Arya (miedo/guardia/correa larga + refuerzo positivo + dermatofitosis ene 2025) y Micaela (creatinina elevada ene 2025 + cirugía ligamentos); incluye **RCP canino (7 pasos offline)** y **Kit viajero (10 ítems)**.
- **Ficha de Emergencias 1-Tap (`EmergencyDrawer`):** líneas Colombia (`123`, `141`, `106`), contactos editables (Pediatra, EPS/Urgencias, Veterinaria 24h) y RCP canino.
- **Asesor Situacional (`/asesor`, `api/advisor.ts`) y Bitácora (`/bitacora`, `api/analyze-patterns.ts`):** respuestas en 5 bloques con Gemini o respaldo local (`sourceMode`), historial de consultas guardado y consultable offline, y guardado 1-tap en Bitácora.

## Puntos para auditoría
- Verificar vigencia clínica de citas (AAP HealthyChildren, OMS, CDC, AVSAB, WSAVA, ISFM, Ellyn Satter Institute) y distinguir datos seed/observaciones familiares de diagnósticos médicos o veterinarios.
- Fuentes principales en el repo: `AGENTS.md`, `SCHEMA.md`, `src/data/auditedFamilyProtocols.ts`, `src/data/familyAcademy.ts`, `src/data/curatedResources.ts`, `src/data/skillPlaybooks.ts`, `src/data/fenixFamilyPlay.ts`, `src/data/initialData.ts` y `api/*.ts`.
