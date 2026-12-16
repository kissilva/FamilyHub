# AGENTS.md — Núcleo Familiar

## 1. Stack y Comandos
- **Stack:** React 19, React Router 7, Vite 6, TypeScript 5.8 (strict), Tailwind CSS 4, Supabase JS 2, IndexedDB/localStorage, funciones API de Vercel y Gemini API. PWA habilitada mediante `vite-plugin-pwa`.
- **Verificación obligatoria:** `npm run check` (tsc + lint) y `npm run build` antes de cerrar cualquier tarea.

## 2. Mapa de Dominios (No escanees todo el repo)
- **Dashboard Familiar:** `src/pages/DashboardPage.tsx` (ruta `/`).
- **Asesor Situacional:** `src/pages/AdvisorPage.tsx` (ruta `/asesor`); endpoint Gemini `api/advisor.ts`.
- **Bitácora Familiar:** `src/pages/JournalPage.tsx` (ruta `/bitacora`); análisis Gemini `api/analyze-patterns.ts`.
- **Manual Vivo:** `src/pages/ManualPage.tsx` (ruta `/manual`); datos Markdown tipados en `ManualSection`.
- **Bienestar Animal:** `src/pages/PetsPage.tsx` (ruta `/mascotas`); tipos en `Pet` y modelos clínicos.
- **Revisión Trimestral:** `src/pages/RevisionPage.tsx` (ruta `/revision`).
- **Capa de datos:** `src/types/family.ts`, `src/context/FamilyContext.tsx`, `src/lib/storage.ts`, `src/lib/idb.ts`, `src/lib/supabase.ts`, `src/lib/supabaseSync.ts` y `supabase/schema.sql`.
- **Capa de IA:** `api/advisor.ts` y `api/analyze-patterns.ts`; invocación desde `src/pages/AdvisorPage.tsx` y `src/pages/JournalPage.tsx`.
- **Datos:** Lee `SCHEMA.md` antes de tocar esquemas, bitácoras, historiales o prompts de IA.

## 3. Reglas de Ahorro de Tokens y Código
- Lee únicamente los archivos del módulo afectado. No leas contenidos largos del Manual Vivo ni historiales estáticos completos (solo sus tipos/interfaces).
- Responde con diffs o bloques mínimos; no reescribas archivos completos.
- Prohibido `any` en TypeScript. Valida entradas y respuestas de Gemini con esquemas estrictos (Zod / JSON estructurado).

## 4. Guardrails de Privacidad, Datos e IA (HITL Obligatorio)
- **Privacidad y RLS:** Toda consulta o tabla en Supabase debe respetar RLS por núcleo/usuario. Nunca loguees datos sensibles en consola en producción.
- **Llamadas a Gemini:** Toda llamada al LLM debe ejecutarse desde el servidor (Route Handler / Server Action), nunca exponiendo la API key en el cliente. No cambies de modelo ni aumentes `max_tokens` sin consultarme.
- **Datos históricos:** Nunca hagas `DELETE` o migraciones destructivas sobre la Bitácora Familiar, el Manual Vivo o los registros de Bienestar Animal sin mostrarme primero el plan.
- **Integridad de FamilyState:** Todo el estado se sincroniza como un solo JSONB (**`family_sync_state.state_json`**) y se guarda en **`nucleo_familiar_state_v4`**. Cualquier cambio en **`src/types/family.ts`** debe ser retrocompatible y tolerar campos opcionales faltantes.
- **Aislamiento cross-schema:** **`mastery.parenting_reading_view`** es estrictamente de solo lectura; nunca escribas en el esquema **`mastery`** desde este repo.
- **Fallback de IA:** En **`api/advisor.ts`** y **`api/analyze-patterns.ts`**, mantén siempre el manejo de **`sourceMode: 'fallback' | 'gemini'`** y nunca expongas **`GEMINI_API_KEY`** con prefijo **`VITE_`**.
