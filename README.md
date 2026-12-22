# Núcleo Familiar — Sistema Operativo de Crianza, Academia y Bienestar

PWA offline-first construida en **React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + `vite-plugin-pwa`** con sincronización opcional en **Supabase (`nucleo_familiar`)**, puente de solo lectura con **Proyecto Fénix (Nutrición)** y **Mastery Hub (Lecturas)**, y soporte IA con **Gemini API** en Vercel Functions.

## Módulos principales

- **Hoy (`/`) + Continuidad Multi-Dispositivo (`iPhone` vs `Mac`):** Afirmación diaria, bloque de rutinas 1-tap sin culpa, pulso familiar (Mariana, Segundo Bebé con tamaño fetal semanal y mascotas) y accesos adaptados a modo iPhone (Acción) o Mac (Estudio).
- **Academia Familiar (`/academia`):** Ruta guiada `Dummy → Experto` (24–36 meses) con 8 módulos profundos, recursos curados, Laboratorio de Juego sin pantallas, Simulador de Crisis (`scenarioDrill`), Panel de Filosofía y Tracker de Hábitos/Cuentos.
- **Rutinas y SOS 15s (`/rutinas` y `/rutinas?tab=protocolos`):** Anclas con Mariana, rutinas maestras, Matriz de Batallas (regla de 3 s) y 17 protocolos SOS con buscador y filtros.
- **Crianza, Ruta Hijos y Habilidades (`/plan`):** Etapas 0–18 años, Espacio Mariana, **Ruta Hijos** (0–24m, libros, canciones, podcasts bilingües y lista blanca/alerta de pantallas), 6 planes prácticos, 12 juegos y lecturas federadas con Mastery Hub.
- **Cuidados (`/cuidados`, `/mascotas`, `/salud`):** Historial clínico, 16 pendientes, RCP canino (7 pasos), kit viajero (10 ítems) y protocolo de correa larga para Mara, Arya y Micaela + Salud Pediátrica PAI Colombia, crecimiento OMS y alergias.
- **Hogar en Pareja (`/hogar`):** Tareas rotativas (estilo Tody), agenda compartida (estilo TimeTree), lista de compras (estilo Bring!), limpieza natural y tarjeta de solo lectura de Nutrición Fénix (`/api/fenix-nutrition`).
- **Manual Vivo (`/manual`), Revisión Trimestral (`/revision`), Bitácora (`/bitacora`), Asesor IA (`/asesor`) y Nube (`/nube`):** Guías compartibles por WhatsApp, 7 preguntas de pareja, historial offline de consultas Gemini y botón fijo **SOS 1-Tap** (`EmergencyDrawer`).

## Arranque rápido

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:5173`.

## Verificación

```bash
npm run check   # tsc --noEmit && eslint src api
npm run test    # vitest run
npm run build   # tsc --noEmit && vite build (+ PWA sw.js y manifest)
```

## Variables de entorno (ver `.env.example`)
- `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`: sincronización autenticada con RLS en esquema `nucleo_familiar`.
- `GEMINI_API_KEY` y `GEMINI_MODEL` (solo servidor): Asesor Situacional (`api/advisor.ts`) y Análisis de Patrones (`api/analyze-patterns.ts`).
- `FENIX_API_BASE_URL` y `FENIX_NUTRITION_TOKEN` (solo servidor): puente de solo lectura `api/fenix-nutrition.ts`.
