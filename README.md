# Núcleo Familiar — Sistema Operativo de Crianza y Bienestar

PWA mobile-first construida en **Next.js (App Router, TypeScript, Tailwind CSS)** y diseñada para uso con una mano desde el celular por **Andrés y Viviana**.

## Módulos incluidos en el MVP

1. **Dashboard Familiar Dinámico (`/`)**: Cálculo automático de edad exacta de **Mariana** (nacida `2025-01-29`), cuenta regresiva configurable o modo posparto para el **Segundo Bebé**, resumen de mascotas (**Mara**, **Arya**, **Micaela**) y foco mensual según etapa evolutiva.
2. **Asesor Situacional (`/asesor`)**: Selector de contexto (`Mariana | Segundo Bebé | Pareja/Yo | Mascotas | Familia Extensa`) + respuesta estructurada en 5 bloques vía Gemini API (`POST /api/advisor`) citando consenso de OMS, AAP, UNICEF y asociaciones veterinarias (WSAVA, AAHA, AVSAB, ISFM).
3. **Bitácora de Evolución (`/bitacora`)**: Registro rápido de eventos, nivel de calma parental (1–5), control de distracción por celular, filtros y botón **"Analizar patrones del mes"** (`POST /api/analyze-patterns`).
4. **Manual Vivo de Acuerdos (`/manual`)**: Secciones editables en Markdown (Tecnología, Alimentación y Sueño, Disciplina, Prevención y Autonomía Corporal, Límites con Familia Extensa con guiones copiables).
5. **Bienestar Animal (`/mascotas`)**: Fichas de Mara (~13 años senior), Arya (~5 años) y Micaela (~5 años) con peso, vacunas, desparasitación, alertas de dolor senior de Mara y protocolos de convivencia segura niños–mascotas.
6. **Revisión Trimestral (`/revision`)**: Checklist guiado cada 3 meses en 4 pilares (hijos, hábitos de padres, pareja y mascotas) + acuerdos del próximo trimestre.

## Arranque rápido

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`.

- **Sin llaves configuradas:** funciona inmediatamente con almacenamiento local (`localStorage`) y respuestas guiadas de respaldo en el Asesor y Análisis de Patrones.
- **Activar Gemini API:** define `GEMINI_API_KEY` en `.env.local`.
- **Activar Supabase:** ejecuta `supabase/schema.sql` en el SQL Editor de tu proyecto Supabase y agrega `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `.env.local`.
