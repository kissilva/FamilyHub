export type ParentAuthor = "Andrés" | "Viviana" | "Ambos";

export type AdvisorContext =
  | "Mariana"
  | "Segundo Bebé"
  | "Pareja/Yo"
  | "Mascotas"
  | "Familia Extensa";

export interface ChildVaccine {
  id: string;
  ageStage: string; // ej. "Recién nacido", "2 meses", "18 meses"
  name: string;
  protectsAgainst: string;
  applied: boolean;
  appliedDate?: string; // ISO YYYY-MM-DD
  notes?: string;
}

export interface ChildGrowthLog {
  id: string;
  date: string; // ISO YYYY-MM-DD
  ageLabel: string; // ej. "18 meses"
  weightKg?: number;
  heightCm?: number;
  headCircumferenceCm?: number;
  weightPercentile?: string; // ej. "P50 (OMS)"
  heightPercentile?: string; // ej. "P60 (OMS)"
  notes?: string;
}

export interface ChildAllergy {
  id: string;
  allergen: string;
  category: "alimento" | "medicamento" | "ambiental" | "otro";
  severity: "leve" | "moderada" | "severa";
  reactionNotes: string;
}

export interface ChildHealthProfile {
  bloodType?: string;
  epsOrInsurance?: string;
  pediatrician?: string;
  emergencyNotes?: string;
  allergies: ChildAllergy[];
  vaccines: ChildVaccine[];
  growthLogs: ChildGrowthLog[];
}

export interface ChildProfile {
  id: string;
  name: string;
  nickname?: string;
  birthDate?: string; // ISO YYYY-MM-DD (cuando ya nació)
  dueDate?: string; // ISO YYYY-MM-DD (FPP configurable para Segundo Bebé)
  status: "born" | "expecting";
  notes?: string;
  avatarEmoji: string;
  healthProfile?: ChildHealthProfile;
}

export type PetSpecies = "dog" | "cat";

export interface PetHealthLog {
  id: string;
  petId: string;
  type: "weight" | "vaccine" | "deworming" | "vet_visit" | "pain_check";
  date: string; // ISO YYYY-MM-DD
  title: string;
  value?: string; // e.g. "26 kg"
  nextDueDate?: string; // ISO YYYY-MM-DD
  notes?: string;
}

export type PetHealthRecord = PetHealthLog;

export type ClinicalTimelineType =
  | "lab"
  | "imaging"
  | "histopathology"
  | "surgery"
  | "exam"
  | "vet_visit";

export interface PetClinicalTimeline {
  id: string;
  petId: string;
  date: string; // ISO YYYY-MM-DD o referencia aproximada
  type: ClinicalTimelineType;
  title: string;
  summary: string;
  keyMetrics?: string[];
  weightAtDate?: string;
}

export interface PetClinicalAlert {
  id: string;
  category: string;
  title: string;
  priority: "high" | "medium" | "low";
  dateLabel?: string;
  summary: string;
  actionRequired?: string;
  urgentBanner?: boolean;
}

export interface PetPendingCheck {
  id: string;
  petId: string;
  prompt: string;
  completed: boolean;
  answerNote: string;
}

export interface SeniorPainIndicator {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  severity: "low" | "medium" | "high";
}

export interface PetCoexistenceProtocol {
  summary: string;
  points: {
    title: string;
    detail: string;
  }[];
}

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  sex: "Hembra" | "Macho";
  sterilized: "si" | "no" | "pendiente_confirmar";
  birthDate: string; // ISO YYYY-MM-DD
  approximateAgeYears: number;
  birthYearEstimate: number;
  isSenior: boolean;
  weightKg: number;
  weightDisplay: string;
  breedOrType: string;
  temperament: string;
  childSafetyNotes: string;
  activeAlerts: PetClinicalAlert[];
  clinicalTimeline: PetClinicalTimeline[];
  pendingChecks: PetPendingCheck[];
  coexistenceProtocol: PetCoexistenceProtocol;
  healthRecords: PetHealthLog[];
  seniorPainChecklist?: SeniorPainIndicator[];
}

export type PetProfile = Pet;

export type JournalCategory =
  | "rabieta_regulacion"
  | "hito_autonomia"
  | "conflicto_familiar"
  | "autoevaluacion_parental"
  | "sueno_alimentacion"
  | "bienestar_animal"
  | "pareja";

export interface JournalEntry {
  id: string;
  createdAt: string; // ISO datetime
  author: ParentAuthor;
  context: AdvisorContext;
  category: JournalCategory;
  title: string;
  description: string;
  parentalCalmLevel: 1 | 2 | 3 | 4 | 5; // 1 = desbordado, 5 = calma firme
  screenTimeCheck?: boolean; // true = celular estuvo presente/distrayendo
  tags: string[];
}

export interface AdvisorStructuredResponse {
  stageDiagnosis: {
    summary: string;
    exactAgeContext: string;
  };
  evidence: {
    facts: string[];
    mythsToAvoid: string[];
    sources: string[];
  };
  actionPlan: {
    whatToDo: string[];
    exactScript: string;
    whatToAvoid: string[];
  };
  parentalSelfCheck: string[];
  redFlags: {
    specialist:
      | "Pediatra"
      | "Psicólogo infantil / familiar"
      | "Veterinario / Etólogo clínico"
      | "Profesional de salud";
    signals: string[];
  };
  sourceMode: "gemini" | "fallback";
}

export interface AdvisorConsultation {
  id: string;
  createdAt: string;
  author: ParentAuthor;
  context: AdvisorContext;
  situation: string;
  response: AdvisorStructuredResponse;
}

export interface PatternAnalysisResult {
  periodLabel: string;
  entryCount: number;
  trends: string[];
  recurringTriggers: string[];
  progressHighlights: string[];
  recommendedAdjustments: string[];
  averageCalmLevel: number;
  sourceMode: "gemini" | "fallback";
}

export type ManualSectionSlug =
  | "filosofia_valores"
  | "tecnologia"
  | "alimentacion_sueno"
  | "disciplina"
  | "prevencion_autonomia"
  | "familia_extensa";

export interface ManualSection {
  id: string;
  slug: ManualSectionSlug;
  title: string;
  subtitle: string;
  contentMarkdown: string;
  updatedAt: string;
  updatedBy: ParentAuthor;
}

export type ReviewPillar = "hijos" | "padres" | "pareja" | "mascotas";

export interface QuarterlyReviewItem {
  id: string;
  pillar: ReviewPillar;
  prompt: string;
  completed: boolean;
  score?: 1 | 2 | 3 | 4 | 5;
  note?: string;
}

export interface QuarterlyReview {
  id: string;
  quarterLabel: string; // e.g., "2026 Q4"
  createdAt: string;
  updatedAt: string;
  items: QuarterlyReviewItem[];
  nextQuarterAgreements: string;
}

export interface RoutineHabit {
  id: string;
  frequency: "daily" | "weekly";
  title: string;
  category: string;
  completed: boolean;
}

export interface FlexibleRoutinesState {
  lastDailyResetDate: string; // YYYY-MM-DD
  lastWeeklyResetDate: string; // YYYY-MM-DD
  dailyHabits: RoutineHabit[];
  weeklyHabits: RoutineHabit[];
  weeklyReflectionFeelings: string;
  weeklyReflectionNeeds: string;
}

export type DevelopmentObservationStatus =
  | "not_tried"
  | "practicing"
  | "observed";

export interface DevelopmentObservation {
  status: DevelopmentObservationStatus;
  notes: string;
}

export interface FamilyPlayProgress {
  lastDailyResetDate: string;
  animalMovementDone: boolean;
  complementaryGameDone: boolean;
  completedRoutineAnchorIds: string[];
  developmentObservations: Record<string, DevelopmentObservation>;
  skillPlaybookChecks: Record<string, boolean>;
}

export interface MarianaStoryItem {
  id: string;
  title: string;
  readCount: number;
  favorite?: boolean;
}

export interface MarianaStimulationState {
  currentCategory: string; // ej. "Inteligencia Musical (ciclo 2 semanas)"
  smartcardDoneToday: boolean;
  expresoLeoDoneToday: boolean;
  leoConLeoDoneToday: boolean;
  stories: MarianaStoryItem[];
  notes: string;
}

export type LibraryItemStatus = "por_leer" | "en_curso" | "completado";

export interface FamilyLibraryItem {
  id: string;
  kind: "book" | "movie";
  stageOrCategory: string;
  title: string;
  authorOrDirector?: string;
  discussionPrompt?: string;
  status: LibraryItemStatus;
  personalNote?: string;
}

export interface PetCommandItem {
  id: string;
  name: string;
  purpose: string;
  status: "logrado" | "en_curso" | "pendiente";
}

export interface PetTrainingGoal {
  id: string;
  petNames: string;
  objective: string;
  technique: string;
  status: "logrado" | "en_curso" | "pendiente";
  notes?: string;
}

export interface PetGroomingTask {
  id: string;
  petId: string;
  label: string;
  frequency: string;
  doneThisWeek: boolean;
}

export interface PetTrainingState {
  commands: PetCommandItem[];
  goals: PetTrainingGoal[];
  groomingTasks: PetGroomingTask[];
}

export type EmergencyContactKind = "pediatrician" | "eps_er" | "vet_24h";

export interface EmergencyContact {
  id: string;
  kind: EmergencyContactKind;
  label: string;
  name: string;
  phone: string;
  address: string;
  notes?: string;
}

export interface HomeChoreItem {
  id: string;
  area: string;
  title: string;
  frequencyDays: number;
  lastDoneDate: string; // YYYY-MM-DD
  assignedTo: "Andrés" | "Viviana" | "Ambos";
}

export type SharedEventCategory =
  | "Pediatra"
  | "Veterinaria"
  | "Pareja"
  | "Hogar"
  | "Trabajo";

export interface SharedFamilyEvent {
  id: string;
  date: string; // YYYY-MM-DD
  time?: string;
  category: SharedEventCategory;
  title: string;
  owner: "Andrés" | "Viviana" | "Ambos";
}

export type ShoppingCategory =
  | "Mercado"
  | "Bebé"
  | "Mascotas"
  | "Aseo natural"
  | "Otro";

export interface ShoppingListItem {
  id: string;
  category: ShoppingCategory;
  name: string;
  bought: boolean;
  addedBy: ParentAuthor;
}

export interface HomeOpsState {
  chores: HomeChoreItem[];
  sharedEvents: SharedFamilyEvent[];
  shoppingList: ShoppingListItem[];
  petTravelKitChecks: Record<string, boolean>;
}

export type DeviceMode = "iphone" | "mac";
export type DeviceTarget = "iphone" | "mac" | "any";

export type AcademyAreaId =
  | "regulacion_limites"
  | "lenguaje_juego"
  | "sueno_rutinas"
  | "alimentacion"
  | "fiestas_salidas"
  | "mascotas";

export type AcademyResourceKind =
  | "book_reading"
  | "podcast"
  | "music_rhyme"
  | "video"
  | "webinar"
  | "online_course"
  | "official_guide";

export interface AcademyResource {
  id: string;
  kind: AcademyResourceKind;
  title: string;
  creatorOrSource: string;
  deviceTarget: DeviceTarget;
  estimatedMinutes: number;
  whyItHelps: string;
  activeTask: string;
}

export interface AcademyDeepGuide {
  whatIsHappening: string;
  familyPhilosophy: string;
  stepByStepPlaybook: {
    before: string;
    during: string;
    after: string;
  };
  whatNotToDo: string[];
  battleRule: {
    kind: "non_negotiable" | "unnecessary_offer_choices";
    explanation: string;
  };
  source: string;
}

export interface ScenarioDrillOption {
  id: string;
  label: string;
  isRecommended: boolean;
  evidenceFeedback: string;
}

export interface ScenarioDrill {
  id: string;
  prompt: string;
  options: ScenarioDrillOption[];
  sosScriptToSave: string;
  source: string;
}

export interface AcademyModule {
  id: string;
  areaId: AcademyAreaId;
  stageLabel: string;
  level: "Dummy" | "Intermedio" | "Experto";
  title: string;
  subtitle: string;
  deviceTarget: DeviceTarget;
  estimatedMinutes: number;
  linkedSosProtocolIds: string[];
  linkedPlayIds: string[];
  deepGuide: AcademyDeepGuide;
  resources: AcademyResource[];
  scenarioDrill: ScenarioDrill;
}

export interface FavoriteSosScript {
  id: string;
  moduleId: string;
  title: string;
  script: string;
  savedAt: string;
}

export interface AcademyProgressState {
  completedModuleIds: string[];
  completedDrillIds: string[];
  favoriteSosScripts: FavoriteSosScript[];
  habitTrackerDates: Record<string, string[]>; // habitId -> YYYY-MM-DD[]
}

export interface FamilySyncMeta {
  revision: number;
  updatedAt: string; // ISO datetime
}

export interface FamilyState {
  familyName: string;
  parents: ["Andrés", "Viviana"];
  activeParent: ParentAuthor;
  children: ChildProfile[];
  pets: Pet[];
  journalEntries: JournalEntry[];
  manualSections: ManualSection[];
  quarterlyReviews: QuarterlyReview[];
  advisorHistory: AdvisorConsultation[];
  routines: FlexibleRoutinesState;
  marianaStimulation: MarianaStimulationState;
  familyPlay: FamilyPlayProgress;
  libraryItems: FamilyLibraryItem[];
  petTraining: PetTrainingState;
  emergencyContacts?: EmergencyContact[];
  homeOps?: HomeOpsState;
  academyProgress?: AcademyProgressState;
  syncMeta?: FamilySyncMeta;
}
