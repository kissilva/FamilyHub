# Datos, interfaces e IA

## Persistencia
- **Local:** `src/lib/storage.ts` guarda el objeto completo `FamilyState` bajo `nucleo_familiar_state_v4` en IndexedDB (`nucleo_familiar_offline_db`, store `kv_store`) y lo respalda en `localStorage`. Al migrar desde claves v1–v3, normaliza el estado y lo copia a IndexedDB.
- **Supabase:** con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` se habilita autenticación y sincronización. El estado local se mantiene; el estado cloud sincroniza cuando hay sesión y familia vinculada. `family_sync_state.state_json` almacena el `FamilyState` completo como JSONB. La biblioteca también puede leer `mastery.parenting_reading_view` en modo de solo lectura.
- **Juego en familia:** `FamilyState.familyPlay` guarda los checks diarios, las observaciones de desarrollo (`not_tried`, `practicing`, `observed`) y `skillPlaybookChecks` para el progreso de Habilidades y Juegos. El nuevo campo se inicializa vacío en estados antiguos; el progreso de playbooks se conserva entre días.
- **Protocolos familiares:** `src/data/auditedFamilyProtocols.ts` contiene rutinas maestras, `BATTLE_MATRIX` (Matriz de Batallas con regla de 3 segundos), 17 protocolos SOS filtrables por contexto y guías de pantallas/habilidades; se presentan en la pestaña Protocolos de `/rutinas` y enlazan con el asesor en `/asesor`. Son contenido estático offline y nunca quedan vacíos por estados previos.
- **Ficha de emergencias:** `FamilyState.emergencyContacts` (campo opcional retrocompatible) guarda los teléfonos y direcciones editables de pediatra, EPS/urgencias y veterinaria 24h; se fusiona siempre con los 3 registros base en `normalizeFamilyState()` y se abre con 1 tap desde la cabecera (`EmergencyDrawer`, que incluye RCP canino de 7 pasos offline).
- **Recursos curados y Hogar en Pareja:** `src/data/curatedResources.ts` concentra de forma estática y 100% offline la **Ruta Hijos** (exclusiva en Núcleo Familiar), **Bienestar Animal** (RCP canino 7 pasos, kit viajero 10 ítems y correa larga para Arya) y **Pareja/Hogar** (7 preguntas trimestrales, Llamados de Unión Gottman y limpieza natural). El campo opcional retrocompatible `FamilyState.homeOps` persiste tareas rotativas (tipo Tody), agenda compartida (tipo TimeTree), lista de compras (tipo Bring!) y checks del kit viajero sin alterar datos históricos.
- **Academia Familiar y Continuidad Multi-Dispositivo:** `src/data/familyAcademy.ts` contiene 8 módulos guiados (24–36 meses, Dummy → Experto) con `deepGuide`, `resources` (`deviceTarget`, `estimatedMinutes`, `activeTask`), enlace al Laboratorio de Juego (`skillPlaybooks.ts`) y simuladores `scenarioDrill`. El hook `src/hooks/useDeviceContext.ts` adapta la experiencia entre `iPhone` (acción/movimiento) y `Mac` (estudio/planeación). El campo opcional retrocompatible `FamilyState.academyProgress` guarda módulos completados, simuladores practicados, guiones favoritos SOS y tracker de hábitos sin culpa (fusionado con `mergeAcademyProgress()`).
- **Nutrición Fénix:** el cliente consulta solo `/api/fenix-nutrition`; la función del servidor espera que Fénix exponga `GET ${FENIX_API_BASE_URL}/api/v1/nutrition/summary` y lo consume con `FENIX_NUTRITION_TOKEN`. El último contrato válido se guarda en IndexedDB bajo `nucleo_familiar_fenix_nutrition_v1`. Ningún token se envía al cliente.
- **Esquema `nucleo_familiar`** (definido en `supabase/schema.sql`):
  - `families`: nombre, código de invitación y creador.
  - `family_members`: vínculo entre familia y usuario autenticado, rol y nombre visible.
  - `family_sync_state`: un estado JSONB por familia, autor y fecha de actualización.
  - RPC `create_family_and_join` y `join_family_by_code` para crear/unirse a familias.
- **RLS:** el SQL activa RLS en las tres tablas y define políticas para acceso autenticado de miembros; las funciones auxiliares verifican membresía. Revoca acceso de `anon`/`public` y concede permisos de tabla a `authenticated` y `service_role`. Esto describe el esquema versionado; no confirma el estado de despliegue remoto.

## Interfaces principales
Definiciones en `src/types/family.ts`; `FamilyState` es el estado agregado persistido.
- **Dashboard:** `FamilyState`, `ChildProfile`, `ChildHealthProfile`.
- **Asesor Situacional:** `AdvisorConsultation`, `AdvisorStructuredResponse`, `AdvisorContext`.
- **Bitácora:** `JournalEntry`, `JournalCategory`, `ParentAuthor`.
- **Manual Vivo:** `ManualSection`, `ManualSectionSlug`.
- **Bienestar Animal:** `Pet`, `PetHealthLog`, `PetClinicalTimeline`, `PetClinicalAlert`, `PetPendingCheck`.
- **Revisión Trimestral:** `QuarterlyReview`, `QuarterlyReviewItem`, `ReviewPillar`.
- **Juego en familia:** `FamilyPlayProgress`, `DevelopmentObservation`.

## Gemini
- Las funciones API del servidor son `api/advisor.ts` (`POST /api/advisor`) y `api/analyze-patterns.ts` (`POST /api/analyze-patterns`); las consumen las páginas de asesor y bitácora.
- Modelo: `GEMINI_MODEL`, con valor predeterminado `gemini-2.5-flash`.
- La clave `GEMINI_API_KEY` se lee de `process.env` en los endpoints; no usa prefijo `VITE_`. Si falta la clave, la API responde con error o no hay texto generado, usan resultados de respaldo; las respuestas exitosas identifican `sourceMode` como `fallback` o `gemini`. Las excepciones no controladas devuelven HTTP 500.
