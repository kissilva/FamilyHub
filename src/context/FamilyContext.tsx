"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import {
  loadLocalFamilyState,
  saveLocalFamilyState,
  getPersistenceMode,
  PersistenceMode,
  resetLocalFamilyState,
} from "@/lib/storage";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  getCurrentSyncSession,
  pullCloudFamilyState,
  pushCloudFamilyState,
  SupabaseSyncSession,
} from "@/lib/supabaseSync";
import {
  AdvisorConsultation,
  ChildAllergy,
  ChildGrowthLog,
  ChildHealthProfile,
  ChildProfile,
  FamilyLibraryItem,
  FamilyState,
  JournalEntry,
  LibraryItemStatus,
  ManualSectionSlug,
  MarianaStimulationState,
  ParentAuthor,
  PetClinicalTimeline,
  PetHealthRecord,
  QuarterlyReview,
} from "@/types/family";

export type CloudSyncStatus = "local_only" | "unauthenticated" | "needs_family" | "synced" | "syncing";

interface FamilyContextValue {
  state: FamilyState;
  hydrated: boolean;
  persistenceMode: PersistenceMode;
  cloudSession: SupabaseSyncSession | null;
  cloudSyncStatus: CloudSyncStatus;
  refreshCloudSession: () => Promise<void>;
  forcePushToCloud: () => Promise<void>;
  setActiveParent: (parent: ParentAuthor) => void;
  updateChild: (childId: string, patch: Partial<ChildProfile>) => void;
  updateChildHealthMeta: (
    childId: string,
    patch: Partial<Pick<ChildHealthProfile, "bloodType" | "epsOrInsurance" | "pediatrician" | "emergencyNotes">>
  ) => void;
  toggleChildVaccine: (childId: string, vaccineId: string) => void;
  updateChildVaccineDetails: (
    childId: string,
    vaccineId: string,
    patch: { appliedDate?: string; notes?: string }
  ) => void;
  addChildGrowthLog: (childId: string, log: Omit<ChildGrowthLog, "id">) => void;
  addChildAllergy: (childId: string, allergy: Omit<ChildAllergy, "id">) => void;
  deleteChildAllergy: (childId: string, allergyId: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, "id" | "createdAt">) => void;
  deleteJournalEntry: (id: string) => void;
  updateManualSection: (slug: ManualSectionSlug, contentMarkdown: string) => void;
  addPetHealthRecord: (petId: string, record: Omit<PetHealthRecord, "id" | "petId">) => void;
  addPetTimelineEntry: (
    petId: string,
    entry: Omit<PetClinicalTimeline, "id" | "petId">
  ) => void;
  togglePetPendingCheck: (petId: string, checkId: string) => void;
  updatePetPendingCheckNote: (petId: string, checkId: string, answerNote: string) => void;
  toggleSeniorPainItem: (petId: string, indicatorId: string) => void;
  updatePetWeight: (petId: string, weightKg: number) => void;
  toggleQuarterlyItem: (reviewId: string, itemId: string) => void;
  updateQuarterlyItemDetails: (
    reviewId: string,
    itemId: string,
    patch: { score?: 1 | 2 | 3 | 4 | 5; note?: string }
  ) => void;
  updateQuarterlyAgreements: (reviewId: string, agreements: string) => void;
  createQuarterlyReview: (quarterLabel: string) => void;
  addAdvisorConsultation: (consultation: Omit<AdvisorConsultation, "id" | "createdAt">) => void;
  toggleRoutineHabit: (frequency: "daily" | "weekly", habitId: string) => void;
  resetRoutines: (frequency: "daily" | "weekly") => void;
  updateWeeklyReflection: (patch: { feelings?: string; needs?: string }) => void;
  updateMarianaStimulation: (patch: Partial<MarianaStimulationState>) => void;
  incrementMarianaStory: (storyId: string) => void;
  addMarianaStory: (title: string) => void;
  cycleLibraryItemStatus: (itemId: string) => void;
  updateLibraryItemNote: (itemId: string, personalNote: string) => void;
  addLibraryItem: (item: Omit<FamilyLibraryItem, "id" | "status">) => void;
  cyclePetCommandStatus: (commandId: string) => void;
  cyclePetGoalStatus: (goalId: string) => void;
  togglePetGroomingTask: (taskId: string) => void;
  resetDemoData: () => void;
}

const FamilyContext = createContext<FamilyContextValue | null>(null);

export function FamilyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FamilyState>(INITIAL_FAMILY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [cloudSession, setCloudSession] = useState<SupabaseSyncSession | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>(
    isSupabaseConfigured ? "unauthenticated" : "local_only"
  );

  const persistenceMode = getPersistenceMode();
  const skipNextCloudPushRef = useRef(false);
  const pushTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refreshCloudSession = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setCloudSession(null);
      setCloudSyncStatus("local_only");
      return;
    }

    const session = await getCurrentSyncSession();
    setCloudSession(session);

    if (!session) {
      setCloudSyncStatus("unauthenticated");
      return;
    }

    if (!session.familyId) {
      setCloudSyncStatus("needs_family");
      return;
    }

    setCloudSyncStatus("syncing");
    const remoteState = await pullCloudFamilyState(session.familyId);
    if (remoteState) {
      skipNextCloudPushRef.current = true;
      setState((prev) => ({
        ...remoteState,
        activeParent:
          session.displayName === "Andrés" || session.displayName === "Viviana"
            ? session.displayName
            : prev.activeParent,
      }));
    }
    setCloudSyncStatus("synced");
  }, []);

  useEffect(() => {
    const loaded = loadLocalFamilyState();
    setState(loaded);
    setHydrated(true);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    refreshCloudSession().catch(() => {});
  }, [refreshCloudSession]);

  // Subscribe to Supabase Realtime updates when connected to a family
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase || !cloudSession?.familyId) return;

    const channel = supabase
      .channel(`family-sync-${cloudSession.familyId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "family_sync_state",
          filter: `family_id=eq.${cloudSession.familyId}`,
        },
        (payload) => {
          const updatedBy = (payload.new as { updated_by?: string })?.updated_by;
          if (updatedBy && updatedBy === cloudSession.userId) return;
          const incoming = (payload.new as { state_json?: FamilyState })?.state_json;
          if (incoming) {
            skipNextCloudPushRef.current = true;
            setState((prev) => ({
              ...incoming,
              activeParent: prev.activeParent,
            }));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [cloudSession?.familyId, cloudSession?.userId]);

  // Save locally + debounced push to Supabase when authenticated
  useEffect(() => {
    if (!hydrated) return;
    saveLocalFamilyState(state);

    if (!cloudSession?.familyId) return;
    if (skipNextCloudPushRef.current) {
      skipNextCloudPushRef.current = false;
      return;
    }

    if (pushTimeoutRef.current) {
      clearTimeout(pushTimeoutRef.current);
    }

    setCloudSyncStatus("syncing");
    pushTimeoutRef.current = setTimeout(() => {
      pushCloudFamilyState(cloudSession.familyId!, cloudSession.userId, state)
        .then(() => setCloudSyncStatus("synced"))
        .catch(() => setCloudSyncStatus("synced"));
    }, 650);

    return () => {
      if (pushTimeoutRef.current) clearTimeout(pushTimeoutRef.current);
    };
  }, [state, hydrated, cloudSession?.familyId, cloudSession?.userId]);

  const forcePushToCloud = useCallback(async () => {
    if (!cloudSession?.familyId) return;
    setCloudSyncStatus("syncing");
    await pushCloudFamilyState(cloudSession.familyId, cloudSession.userId, state);
    setCloudSyncStatus("synced");
  }, [cloudSession, state]);

  const setActiveParent = useCallback((parent: ParentAuthor) => {
    setState((prev) => ({ ...prev, activeParent: parent }));
  }, []);

  const updateChild = useCallback((childId: string, patch: Partial<ChildProfile>) => {
    setState((prev) => ({
      ...prev,
      children: prev.children.map((c) => (c.id === childId ? { ...c, ...patch } : c)),
    }));
  }, []);

  const updateChildHealthMeta = useCallback(
    (
      childId: string,
      patch: Partial<
        Pick<
          ChildHealthProfile,
          "bloodType" | "epsOrInsurance" | "pediatrician" | "emergencyNotes"
        >
      >
    ) => {
      setState((prev) => ({
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const base: ChildHealthProfile = c.healthProfile ?? {
            allergies: [],
            vaccines: [],
            growthLogs: [],
          };
          return { ...c, healthProfile: { ...base, ...patch } };
        }),
      }));
    },
    []
  );

  const toggleChildVaccine = useCallback((childId: string, vaccineId: string) => {
    setState((prev) => ({
      ...prev,
      children: prev.children.map((c) => {
        if (c.id !== childId || !c.healthProfile) return c;
        return {
          ...c,
          healthProfile: {
            ...c.healthProfile,
            vaccines: c.healthProfile.vaccines.map((v) =>
              v.id === vaccineId
                ? {
                    ...v,
                    applied: !v.applied,
                    appliedDate:
                      !v.applied && !v.appliedDate
                        ? new Date().toISOString().slice(0, 10)
                        : v.appliedDate,
                  }
                : v
            ),
          },
        };
      }),
    }));
  }, []);

  const updateChildVaccineDetails = useCallback(
    (
      childId: string,
      vaccineId: string,
      patch: { appliedDate?: string; notes?: string }
    ) => {
      setState((prev) => ({
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId || !c.healthProfile) return c;
          return {
            ...c,
            healthProfile: {
              ...c.healthProfile,
              vaccines: c.healthProfile.vaccines.map((v) =>
                v.id === vaccineId ? { ...v, ...patch } : v
              ),
            },
          };
        }),
      }));
    },
    []
  );

  const addChildGrowthLog = useCallback(
    (childId: string, log: Omit<ChildGrowthLog, "id">) => {
      const created: ChildGrowthLog = { ...log, id: `gr-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const base: ChildHealthProfile = c.healthProfile ?? {
            allergies: [],
            vaccines: [],
            growthLogs: [],
          };
          const nextLogs = [created, ...base.growthLogs].sort((a, b) =>
            b.date.localeCompare(a.date)
          );
          return { ...c, healthProfile: { ...base, growthLogs: nextLogs } };
        }),
      }));
    },
    []
  );

  const addChildAllergy = useCallback(
    (childId: string, allergy: Omit<ChildAllergy, "id">) => {
      const created: ChildAllergy = { ...allergy, id: `alg-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        children: prev.children.map((c) => {
          if (c.id !== childId) return c;
          const base: ChildHealthProfile = c.healthProfile ?? {
            allergies: [],
            vaccines: [],
            growthLogs: [],
          };
          return {
            ...c,
            healthProfile: { ...base, allergies: [created, ...base.allergies] },
          };
        }),
      }));
    },
    []
  );

  const deleteChildAllergy = useCallback((childId: string, allergyId: string) => {
    setState((prev) => ({
      ...prev,
      children: prev.children.map((c) => {
        if (c.id !== childId || !c.healthProfile) return c;
        return {
          ...c,
          healthProfile: {
            ...c.healthProfile,
            allergies: c.healthProfile.allergies.filter((a) => a.id !== allergyId),
          },
        };
      }),
    }));
  }, []);

  const addJournalEntry = useCallback(
    (entry: Omit<JournalEntry, "id" | "createdAt">) => {
      const newEntry: JournalEntry = {
        ...entry,
        id: `j-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        journalEntries: [newEntry, ...prev.journalEntries],
      }));
    },
    []
  );

  const deleteJournalEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.id !== id),
    }));
  }, []);

  const updateManualSection = useCallback(
    (slug: ManualSectionSlug, contentMarkdown: string) => {
      setState((prev) => ({
        ...prev,
        manualSections: prev.manualSections.map((s) =>
          s.slug === slug
            ? {
                ...s,
                contentMarkdown,
                updatedAt: new Date().toISOString(),
                updatedBy: prev.activeParent,
              }
            : s
        ),
      }));
    },
    []
  );

  const addPetHealthRecord = useCallback(
    (petId: string, record: Omit<PetHealthRecord, "id" | "petId">) => {
      const newRecord: PetHealthRecord = {
        ...record,
        id: `rec-${Date.now()}`,
        petId,
      };
      setState((prev) => ({
        ...prev,
        pets: prev.pets.map((p) => {
          if (p.id !== petId) return p;
          let updatedWeight = p.weightKg;
          if (record.type === "weight" && record.value) {
            const parsed = parseFloat(record.value.replace(",", "."));
            if (!Number.isNaN(parsed) && parsed > 0) {
              updatedWeight = parsed;
            }
          }
          return {
            ...p,
            weightKg: updatedWeight,
            healthRecords: [newRecord, ...p.healthRecords],
          };
        }),
      }));
    },
    []
  );

  const addPetTimelineEntry = useCallback(
    (petId: string, entry: Omit<PetClinicalTimeline, "id" | "petId">) => {
      const created: PetClinicalTimeline = {
        ...entry,
        id: `tl-${Date.now()}`,
        petId,
      };
      setState((prev) => ({
        ...prev,
        pets: prev.pets.map((p) => {
          if (p.id !== petId) return p;
          const nextTimeline = [created, ...p.clinicalTimeline].sort((a, b) =>
            b.date.localeCompare(a.date)
          );
          return { ...p, clinicalTimeline: nextTimeline };
        }),
      }));
    },
    []
  );

  const togglePetPendingCheck = useCallback((petId: string, checkId: string) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.map((p) => {
        if (p.id !== petId) return p;
        return {
          ...p,
          pendingChecks: p.pendingChecks.map((item) =>
            item.id === checkId ? { ...item, completed: !item.completed } : item
          ),
        };
      }),
    }));
  }, []);

  const updatePetPendingCheckNote = useCallback(
    (petId: string, checkId: string, answerNote: string) => {
      setState((prev) => ({
        ...prev,
        pets: prev.pets.map((p) => {
          if (p.id !== petId) return p;
          return {
            ...p,
            pendingChecks: p.pendingChecks.map((item) =>
              item.id === checkId ? { ...item, answerNote } : item
            ),
          };
        }),
      }));
    },
    []
  );

  const toggleSeniorPainItem = useCallback((petId: string, indicatorId: string) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.map((p) => {
        if (p.id !== petId || !p.seniorPainChecklist) return p;
        return {
          ...p,
          seniorPainChecklist: p.seniorPainChecklist.map((item) =>
            item.id === indicatorId ? { ...item, checked: !item.checked } : item
          ),
        };
      }),
    }));
  }, []);

  const updatePetWeight = useCallback((petId: string, weightKg: number) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.map((p) => (p.id === petId ? { ...p, weightKg } : p)),
    }));
  }, []);

  const toggleQuarterlyItem = useCallback((reviewId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      quarterlyReviews: prev.quarterlyReviews.map((rev) =>
        rev.id === reviewId
          ? {
              ...rev,
              updatedAt: new Date().toISOString(),
              items: rev.items.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
          : rev
      ),
    }));
  }, []);

  const updateQuarterlyItemDetails = useCallback(
    (
      reviewId: string,
      itemId: string,
      patch: { score?: 1 | 2 | 3 | 4 | 5; note?: string }
    ) => {
      setState((prev) => ({
        ...prev,
        quarterlyReviews: prev.quarterlyReviews.map((rev) =>
          rev.id === reviewId
            ? {
                ...rev,
                updatedAt: new Date().toISOString(),
                items: rev.items.map((item) =>
                  item.id === itemId ? { ...item, ...patch } : item
                ),
              }
            : rev
        ),
      }));
    },
    []
  );

  const updateQuarterlyAgreements = useCallback(
    (reviewId: string, agreements: string) => {
      setState((prev) => ({
        ...prev,
        quarterlyReviews: prev.quarterlyReviews.map((rev) =>
          rev.id === reviewId
            ? {
                ...rev,
                updatedAt: new Date().toISOString(),
                nextQuarterAgreements: agreements,
              }
            : rev
        ),
      }));
    },
    []
  );

  const createQuarterlyReview = useCallback((quarterLabel: string) => {
    setState((prev) => {
      const templateItems =
        prev.quarterlyReviews[0]?.items ?? INITIAL_FAMILY_STATE.quarterlyReviews[0].items;
      const newReview: QuarterlyReview = {
        id: `rev-${Date.now()}`,
        quarterLabel,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        nextQuarterAgreements: "",
        items: templateItems.map((it) => ({
          ...it,
          id: `${it.id}-${Date.now()}`,
          completed: false,
          score: undefined,
          note: "",
        })),
      };
      return {
        ...prev,
        quarterlyReviews: [newReview, ...prev.quarterlyReviews],
      };
    });
  }, []);

  const addAdvisorConsultation = useCallback(
    (consultation: Omit<AdvisorConsultation, "id" | "createdAt">) => {
      const created: AdvisorConsultation = {
        ...consultation,
        id: `adv-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        advisorHistory: [created, ...prev.advisorHistory].slice(0, 20),
      }));
    },
    []
  );

  const toggleRoutineHabit = useCallback(
    (frequency: "daily" | "weekly", habitId: string) => {
      setState((prev) => ({
        ...prev,
        routines: {
          ...prev.routines,
          dailyHabits:
            frequency === "daily"
              ? prev.routines.dailyHabits.map((h) =>
                  h.id === habitId ? { ...h, completed: !h.completed } : h
                )
              : prev.routines.dailyHabits,
          weeklyHabits:
            frequency === "weekly"
              ? prev.routines.weeklyHabits.map((h) =>
                  h.id === habitId ? { ...h, completed: !h.completed } : h
                )
              : prev.routines.weeklyHabits,
        },
      }));
    },
    []
  );

  const resetRoutines = useCallback((frequency: "daily" | "weekly") => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      routines: {
        ...prev.routines,
        lastDailyResetDate:
          frequency === "daily" ? today : prev.routines.lastDailyResetDate,
        lastWeeklyResetDate:
          frequency === "weekly" ? today : prev.routines.lastWeeklyResetDate,
        dailyHabits:
          frequency === "daily"
            ? prev.routines.dailyHabits.map((h) => ({ ...h, completed: false }))
            : prev.routines.dailyHabits,
        weeklyHabits:
          frequency === "weekly"
            ? prev.routines.weeklyHabits.map((h) => ({ ...h, completed: false }))
            : prev.routines.weeklyHabits,
      },
    }));
  }, []);

  const updateWeeklyReflection = useCallback(
    (patch: { feelings?: string; needs?: string }) => {
      setState((prev) => ({
        ...prev,
        routines: {
          ...prev.routines,
          weeklyReflectionFeelings:
            patch.feelings ?? prev.routines.weeklyReflectionFeelings,
          weeklyReflectionNeeds: patch.needs ?? prev.routines.weeklyReflectionNeeds,
        },
      }));
    },
    []
  );

  const updateMarianaStimulation = useCallback(
    (patch: Partial<MarianaStimulationState>) => {
      setState((prev) => ({
        ...prev,
        marianaStimulation: { ...prev.marianaStimulation, ...patch },
      }));
    },
    []
  );

  const incrementMarianaStory = useCallback((storyId: string) => {
    setState((prev) => ({
      ...prev,
      marianaStimulation: {
        ...prev.marianaStimulation,
        stories: prev.marianaStimulation.stories.map((s) =>
          s.id === storyId ? { ...s, readCount: s.readCount + 1 } : s
        ),
      },
    }));
  }, []);

  const addMarianaStory = useCallback((title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      marianaStimulation: {
        ...prev.marianaStimulation,
        stories: [
          ...prev.marianaStimulation.stories,
          { id: `st-${Date.now()}`, title: trimmed, readCount: 1 },
        ],
      },
    }));
  }, []);

  const cycleLibraryItemStatus = useCallback((itemId: string) => {
    const order: LibraryItemStatus[] = ["por_leer", "en_curso", "completado"];
    setState((prev) => ({
      ...prev,
      libraryItems: prev.libraryItems.map((it) => {
        if (it.id !== itemId) return it;
        const next = order[(order.indexOf(it.status) + 1) % order.length];
        return { ...it, status: next };
      }),
    }));
  }, []);

  const updateLibraryItemNote = useCallback(
    (itemId: string, personalNote: string) => {
      setState((prev) => ({
        ...prev,
        libraryItems: prev.libraryItems.map((it) =>
          it.id === itemId ? { ...it, personalNote } : it
        ),
      }));
    },
    []
  );

  const addLibraryItem = useCallback(
    (item: Omit<FamilyLibraryItem, "id" | "status">) => {
      setState((prev) => ({
        ...prev,
        libraryItems: [
          { ...item, id: `lib-${Date.now()}`, status: "por_leer" },
          ...prev.libraryItems,
        ],
      }));
    },
    []
  );

  const cyclePetCommandStatus = useCallback((commandId: string) => {
    const order = ["pendiente", "en_curso", "logrado"] as const;
    setState((prev) => ({
      ...prev,
      petTraining: {
        ...prev.petTraining,
        commands: prev.petTraining.commands.map((c) =>
          c.id === commandId
            ? { ...c, status: order[(order.indexOf(c.status) + 1) % order.length] }
            : c
        ),
      },
    }));
  }, []);

  const cyclePetGoalStatus = useCallback((goalId: string) => {
    const order = ["pendiente", "en_curso", "logrado"] as const;
    setState((prev) => ({
      ...prev,
      petTraining: {
        ...prev.petTraining,
        goals: prev.petTraining.goals.map((g) =>
          g.id === goalId
            ? { ...g, status: order[(order.indexOf(g.status) + 1) % order.length] }
            : g
        ),
      },
    }));
  }, []);

  const togglePetGroomingTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      petTraining: {
        ...prev.petTraining,
        groomingTasks: prev.petTraining.groomingTasks.map((t) =>
          t.id === taskId ? { ...t, doneThisWeek: !t.doneThisWeek } : t
        ),
      },
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = resetLocalFamilyState();
    setState(fresh);
  }, []);

  return (
    <FamilyContext.Provider
      value={{
        state,
        hydrated,
        persistenceMode,
        cloudSession,
        cloudSyncStatus,
        refreshCloudSession,
        forcePushToCloud,
        setActiveParent,
        updateChild,
        updateChildHealthMeta,
        toggleChildVaccine,
        updateChildVaccineDetails,
        addChildGrowthLog,
        addChildAllergy,
        deleteChildAllergy,
        addJournalEntry,
        deleteJournalEntry,
        updateManualSection,
        addPetHealthRecord,
        addPetTimelineEntry,
        togglePetPendingCheck,
        updatePetPendingCheckNote,
        toggleSeniorPainItem,
        updatePetWeight,
        toggleQuarterlyItem,
        updateQuarterlyItemDetails,
        updateQuarterlyAgreements,
        createQuarterlyReview,
        addAdvisorConsultation,
        toggleRoutineHabit,
        resetRoutines,
        updateWeeklyReflection,
        updateMarianaStimulation,
        incrementMarianaStory,
        addMarianaStory,
        cycleLibraryItemStatus,
        updateLibraryItemNote,
        addLibraryItem,
        cyclePetCommandStatus,
        cyclePetGoalStatus,
        togglePetGroomingTask,
        resetDemoData,
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
}

export function useFamily() {
  const ctx = useContext(FamilyContext);
  if (!ctx) {
    throw new Error("useFamily debe usarse dentro de FamilyProvider");
  }
  return ctx;
}
