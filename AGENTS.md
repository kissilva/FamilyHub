# AGENTS.md — Núcleo Familiar

## 1. Stack y Comandos
- **Stack:** React 19, React Router 7, Vite 6, TypeScript 5.8 (strict), Tailwind CSS 4, Supabase JS 2, IndexedDB/localStorage, funciones API de Vercel y Gemini API. PWA habilitada mediante `vite-plugin-pwa`.
- **Verificación obligatoria:** `npm run check` (tsc + lint), `npm run test` y `npm run build` antes de cerrar cualquier tarea.

## 2. Mapa de Dominios (No escanees todo el repo)
- **Dashboard Familiar (Hoy):** `src/pages/DashboardPage.tsx` (ruta `/`) + continuidad multi-dispositivo `src/hooks/useDeviceContext.ts` (`iPhone` Acción vs `Mac` Estudio).
- **Academia Familiar (Dummy → Experto):** `src/pages/AcademyPage.tsx` (ruta `/academia`); 8 módulos 24–36m, recursos curados, simuladores `scenarioDrill`, filosofía y tracker en `src/data/familyAcademy.ts`.
- **Rutinas y Protocolos SOS 15s:** `src/pages/RoutinesPage.tsx` (rutas `/rutinas` y `/rutinas?tab=protocolos`); 17 protocolos SOS + `BATTLE_MATRIX` en `src/data/auditedFamilyProtocols.ts` y anclas en `src/data/fenixFamilyPlay.ts`.
- **Crianza, Ruta Hijos y Habilidades:** `src/pages/PlanPage.tsx` (rutas `/plan`, `/crianza`, `?tab=ruta_hijos`, `?tab=habilidades`); `src/components/RutaHijosSection.tsx`, `src/data/curatedResources.ts`, `src/data/skillPlaybooks.ts` y `src/data/familySystemContent.ts`.
- **Cuidados (Mascotas + Salud PAI):** `src/pages/CuidadosPage.tsx` (`/cuidados`), `src/pages/PetsPage.tsx` (`/mascotas`), `src/pages/SaludPage.tsx` (`/salud`) y `src/components/EmergencyDrawer.tsx` (botón fijo SOS 1-Tap + RCP canino 7 pasos).
- **Hogar en Pareja:** `src/pages/HogarPage.tsx` (`/hogar`, estilo Tody/TimeTree/Bring! + limpieza natural + `src/components/FenixNutritionCard.tsx` vía `api/fenix-nutrition.ts`).
- **Asesor Situacional y Bitácora:** `src/pages/AdvisorPage.tsx` (`/asesor`, `api/advisor.ts`, historial offline) y `src/pages/JournalPage.tsx` (`/bitacora`, `api/analyze-patterns.ts`).
- **Manual Vivo, Revisión y Hub Más:** `src/pages/ManualPage.tsx` (`/manual`, WhatsApp directo), `src/pages/RevisionPage.tsx` (`/revision`, nuevos trimestres + 7 preguntas pareja), `src/pages/MasPage.tsx` (`/mas`) y `src/pages/NubePage.tsx` (`/nube`).
- **Capa de datos:** `src/types/family.ts`, `src/context/FamilyContext.tsx`, `src/lib/storage.ts`, `src/lib/idb.ts`, `src/lib/supabase.ts`, `src/lib/supabaseSync.ts` y `supabase/schema.sql`.
- **Datos:** Lee `SCHEMA.md` antes de tocar esquemas, bitácoras, historiales o prompts de IA.

## 3. Reglas de Ahorro de Tokens y Código
- Lee únicamente los archivos del módulo afectado. No leas contenidos largos del Manual Vivo ni historiales estáticos completos (solo sus tipos/interfaces).
- Responde con diffs o bloques mínimos; no reescribas archivos completos.
- Prohibido `any` en TypeScript. Valida entradas y respuestas de Gemini con esquemas estrictos (Zod / JSON estructurado).

## 4. Guardrails de Privacidad, Datos e IA (HITL Obligatorio)
- **Privacidad y RLS:** Toda consulta o tabla en Supabase debe respetar RLS por núcleo/usuario. Nunca loguees datos sensibles en consola en producción.
- **Llamadas a Gemini:** Toda llamada al LLM debe ejecutarse desde el servidor (`api/*.ts`), nunca exponiendo la API key en el cliente. No cambies de modelo ni aumentes `max_tokens` sin consultarme.
- **Datos históricos:** Nunca hagas `DELETE` o migraciones destructivas sobre la Bitácora Familiar, el Manual Vivo o los registros de Bienestar Animal sin mostrarme primero el plan.
- **Integridad de FamilyState:** Todo el estado se sincroniza como un solo JSONB (**`family_sync_state.state_json`**) y se guarda en **`nucleo_familiar_state_v4`**. Cualquier cambio en **`src/types/family.ts`** debe ser retrocompatible y tolerar campos opcionales faltantes.
- **Aislamiento cross-schema:** **`mastery.parenting_reading_view`** es estrictamente de solo lectura; nunca escribas en el esquema **`mastery`** desde este repo.
- **Fallback de IA:** En **`api/advisor.ts`** y **`api/analyze-patterns.ts`**, mantén siempre el manejo de **`sourceMode: 'fallback' | 'gemini'`** y nunca expongas **`GEMINI_API_KEY`** ni **`FENIX_NUTRITION_TOKEN`** con prefijo **`VITE_`**.
