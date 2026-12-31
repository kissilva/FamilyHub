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
  loadOfflineFamilyState,
  mergeLocalAndCloudFamilyState,
  saveOfflineFamilyState,
  getPersistenceMode,
  type PersistenceMode,
  resetOfflineFamilyState,
} from "@/lib/storage";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  fetchFederatedParentingReading,
  getCurrentSyncSession,
  pullCloudFamilyState,
  pushCloudFamilyState,
  type SupabaseSyncSession,
} from "@/lib/supabaseSync";
import type {
  AdvisorConsultation,
  ChildAllergy,
  ChildGrowthLog,
  ChildHealthProfile,
  ChildProfile,
  DevelopmentObservation,
  EmergencyContact,
  FamilyLibraryItem,
  FamilyState,
  HomeChoreItem,
  JournalEntry,
  ManualSectionSlug,
  MarianaStimulationState,
  ParentAuthor,
  PetClinicalTimeline,
  PetHealthRecord,
  QuarterlyReview,
  SharedFamilyEvent,
  ShoppingCategory,
} from "@/types/family";

export type CloudSyncStatus =
  | "local_only"
  | "unauthenticated"
  | "needs_family"
  | "synced"
  | "syncing"
  | "sync_error";

interface FamilyContextValue {
  state: FamilyState;
  hydrated: boolean;
  persistenceMode: PersistenceMode;
  cloudSession: SupabaseSyncSession | null;
  cloudSyncStatus: CloudSyncStatus;
  federatedReadingItems: FamilyLibraryItem[];
  federatedReadingSource: "mastery" | "offline_fallback";
  refreshCloudSession: () => Promise<void>;
  forcePushToCloud: () => Promise<void>;
  setActiveParent: (parent: ParentAuthor) => void;
  updateChild: (childId: string, patch: Partial<ChildProfile>) => void;
  updateChildHealthMeta: (
    childId: string,
    patch: Partial<
      Pick<
        ChildHealthProfile,
        "bloodType" | "epsOrInsurance" | "pediatrician" | "emergencyNotes"
      >
    >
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
  addPetHealthRecord: (
    petId: string,
    record: Omit<PetHealthRecord, "id" | "petId">
  ) => void;
  addPetTimelineEntry: (
    petId: string,
    entry: Omit<PetClinicalTimeline, "id" | "petId">
  ) => void;
  togglePetPendingCheck: (petId: string, checkId: string) => void;
  updatePetPendingCheckNote: (
    petId: string,
    checkId: string,
    answerNote: string
  ) => void;
  toggleSeniorPainItem: (petId: string, indicatorId: string) => void;
  toggleQuarterlyItem: (reviewId: string, itemId: string) => void;
  updateQuarterlyItemDetails: (
    reviewId: string,
    itemId: string,
    patch: { score?: 1 | 2 | 3 | 4 | 5; note?: string }
  ) => void;
  updateQuarterlyAgreements: (reviewId: string, agreements: string) => void;
  createQuarterlyReview: (quarterLabel: string) => void;
  addAdvisorConsultation: (
    consultation: Omit<AdvisorConsultation, "id" | "createdAt">
  ) => void;
  toggleRoutineHabit: (frequency: "daily" | "weekly", habitId: string) => void;
  resetRoutines: (frequency: "daily" | "weekly") => void;
  updateWeeklyReflection: (patch: { feelings?: string; needs?: string }) => void;
  updateMarianaStimulation: (patch: Partial<MarianaStimulationState>) => void;
  toggleFamilyPlayBlock: (
    block: "animalMovement" | "complementaryGame"
  ) => void;
  toggleSkillPlaybookCheck: (itemId: string) => void;
  toggleFamilyRoutineAnchor: (anchorId: string) => void;
  updateDevelopmentObservation: (
    itemId: string,
    observation: DevelopmentObservation
  ) => void;
  incrementMarianaStory: (storyId: string) => void;
  addMarianaStory: (title: string) => void;
  cyclePetCommandStatus: (commandId: string) => void;
  cyclePetGoalStatus: (goalId: string) => void;
  togglePetGroomingTask: (taskId: string) => void;
  updateEmergencyContact: (
    contactId: string,
    patch: Partial<Pick<EmergencyContact, "name" | "phone" | "address" | "notes">>
  ) => void;
  completeHomeChore: (choreId: string) => void;
  addHomeChore: (chore: Omit<HomeChoreItem, "id" | "lastDoneDate">) => void;
  addSharedEvent: (event: Omit<SharedFamilyEvent, "id">) => void;
  deleteSharedEvent: (eventId: string) => void;
  addShoppingItem: (name: string, category: ShoppingCategory) => void;
  toggleShoppingItem: (itemId: string) => void;
  clearBoughtShoppingItems: () => void;
  togglePetTravelKitItem: (itemId: string) => void;
  toggleAcademyModuleComplete: (moduleId: string) => void;
  markAcademyDrillComplete: (drillId: string) => void;
  saveFavoriteSosScript: (payload: {
    moduleId: string;
    title: string;
    script: string;
  }) => void;
  removeFavoriteSosScript: (scriptId: string) => void;
  toggleAcademyHabitToday: (habitId: string) => void;
  resetDemoData: () => Promise<void>;
}

const FamilyContext = createContext<FamilyContextValue | null>(null);

export function FamilyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FamilyState>(INITIAL_FAMILY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [cloudSession, setCloudSession] = useState<SupabaseSyncSession | null>(
    null
  );
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>(
    isSupabaseConfigured ? "unauthenticated" : "local_only"
  );
  const [federatedReadingItems, setFederatedReadingItems] = useState<
    FamilyLibraryItem[]
  >(INITIAL_FAMILY_STATE.libraryItems);
  const [federatedReadingSource, setFederatedReadingSource] = useState<
    "mastery" | "offline_fallback"
  >("offline_fallback");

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

    // Federated read-only fetch from mastery.parenting_reading_view
    const reading = await fetchFederatedParentingReading();
    if (reading.source === "mastery" && reading.items.length > 0) {
      setFederatedReadingItems(reading.items);
      setFederatedReadingSource("mastery");
    }

    if (!session.familyId) {
      setCloudSyncStatus("needs_family");
      return;
    }

    setCloudSyncStatus("syncing");
    const remoteState = await pullCloudFamilyState(session.familyId);
    if (remoteState) {
      skipNextCloudPushRef.current = true;
      setState((prev) => {
        const merged = mergeLocalAndCloudFamilyState(prev, remoteState);
        return {
          ...merged,
          activeParent:
            session.displayName === "Andrés" || session.displayName === "Viviana"
              ? session.displayName
              : prev.activeParent,
        };
      });
    }
    setCloudSyncStatus("synced");
  }, []);

  useEffect(() => {
    let mounted = true;
    loadOfflineFamilyState()
      .then((loaded) => {
        if (!mounted) return;
        setState(loaded);
        setHydrated(true);
      })
      .catch(() => {
        if (mounted) setHydrated(true);
      });

    refreshCloudSession().catch(() => {});
    return () => {
      mounted = false;
    };
  }, [refreshCloudSession]);

  // Supabase Realtime on schema nucleo_familiar
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase || !cloudSession?.familyId) return;

    const channel = supabase
      .channel(`nf-sync-${cloudSession.familyId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "nucleo_familiar",
          table: "family_sync_state",
          filter: `family_id=eq.${cloudSession.familyId}`,
        },
        (payload) => {
          const updatedBy = (payload.new as { updated_by?: string })?.updated_by;
          if (updatedBy && updatedBy === cloudSession.userId) return;
          const incoming = (payload.new as { state_json?: FamilyState })
            ?.state_json;
          if (incoming) {
            skipNextCloudPushRef.current = true;
            setState((prev) => mergeLocalAndCloudFamilyState(prev, incoming));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [cloudSession?.familyId, cloudSession?.userId]);

  useEffect(() => {
    if (!hydrated) return;
    void saveOfflineFamilyState(state);

    if (!cloudSession?.familyId) return;
    if (skipNextCloudPushRef.current) {
      skipNextCloudPushRef.current = false;
      return;
    }

    if (pushTimeoutRef.current) clearTimeout(pushTimeoutRef.current);
    setCloudSyncStatus("syncing");
    const stampedState: FamilyState = {
      ...state,
      syncMeta: {
        revision: (state.syncMeta?.revision ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      },
    };
    pushTimeoutRef.current = setTimeout(() => {
      pushCloudFamilyState(
        cloudSession.familyId!,
        cloudSession.userId,
        stampedState
      )
        .then((res) => setCloudSyncStatus(res.ok ? "synced" : "sync_error"))
        .catch(() => setCloudSyncStatus("sync_error"));
    }, 650);

    return () => {
      if (pushTimeoutRef.current) clearTimeout(pushTimeoutRef.current);
    };
  }, [state, hydrated, cloudSession?.familyId, cloudSession?.userId]);

  const forcePushToCloud = useCallback(async () => {
    if (!cloudSession?.familyId) return;
    setCloudSyncStatus("syncing");
    const stampedState: FamilyState = {
      ...state,
      syncMeta: {
        revision: (state.syncMeta?.revision ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      },
    };
    const res = await pushCloudFamilyState(
      cloudSession.familyId,
      cloudSession.userId,
      stampedState
    );
    setCloudSyncStatus(res.ok ? "synced" : "sync_error");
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
            if (!Number.isNaN(parsed) && parsed > 0) updatedWeight = parsed;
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
        prev.quarterlyReviews[0]?.items ??
        INITIAL_FAMILY_STATE.quarterlyReviews[0].items;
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
      familyPlay:
        frequency === "daily"
          ? {
              ...prev.familyPlay,
              lastDailyResetDate: today,
              animalMovementDone: false,
              complementaryGameDone: false,
              completedRoutineAnchorIds: [],
            }
          : prev.familyPlay,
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
          weeklyReflectionNeeds:
            patch.needs ?? prev.routines.weeklyReflectionNeeds,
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

  const toggleFamilyPlayBlock = useCallback(
    (block: "animalMovement" | "complementaryGame") => {
      const field =
        block === "animalMovement"
          ? "animalMovementDone"
          : "complementaryGameDone";
      setState((prev) => ({
        ...prev,
        familyPlay: {
          ...prev.familyPlay,
          [field]: !prev.familyPlay[field],
        },
      }));
    },
    []
  );

  const toggleSkillPlaybookCheck = useCallback((itemId: string) => {
    setState((prev) => ({
      ...prev,
      familyPlay: {
        ...prev.familyPlay,
        skillPlaybookChecks: {
          ...prev.familyPlay.skillPlaybookChecks,
          [itemId]: !prev.familyPlay.skillPlaybookChecks[itemId],
        },
      },
    }));
  }, []);

  const toggleFamilyRoutineAnchor = useCallback((anchorId: string) => {
    setState((prev) => {
      const completed = prev.familyPlay.completedRoutineAnchorIds;
      return {
        ...prev,
        familyPlay: {
          ...prev.familyPlay,
          completedRoutineAnchorIds: completed.includes(anchorId)
            ? completed.filter((id) => id !== anchorId)
            : [...completed, anchorId],
        },
      };
    });
  }, []);

  const updateDevelopmentObservation = useCallback(
    (itemId: string, observation: DevelopmentObservation) => {
      setState((prev) => ({
        ...prev,
        familyPlay: {
          ...prev.familyPlay,
          developmentObservations: {
            ...prev.familyPlay.developmentObservations,
            [itemId]: observation,
          },
        },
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

  const updateEmergencyContact = useCallback(
    (
      contactId: string,
      patch: Partial<Pick<EmergencyContact, "name" | "phone" | "address" | "notes">>
    ) => {
      setState((prev) => {
        const current =
          prev.emergencyContacts ?? INITIAL_FAMILY_STATE.emergencyContacts ?? [];
        return {
          ...prev,
          emergencyContacts: current.map((contact) =>
            contact.id === contactId ? { ...contact, ...patch } : contact
          ),
        };
      });
    },
    []
  );

  const completeHomeChore = useCallback((choreId: string) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
      return {
        ...prev,
        homeOps: {
          ...ops,
          chores: ops.chores.map((c) =>
            c.id === choreId ? { ...c, lastDoneDate: todayIso } : c
          ),
        },
      };
    });
  }, []);

  const addHomeChore = useCallback(
    (chore: Omit<HomeChoreItem, "id" | "lastDoneDate">) => {
      const todayIso = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
        return {
          ...prev,
          homeOps: {
            ...ops,
            chores: [
              ...ops.chores,
              { ...chore, id: `chore-${Date.now()}`, lastDoneDate: todayIso },
            ],
          },
        };
      });
    },
    []
  );

  const addSharedEvent = useCallback((event: Omit<SharedFamilyEvent, "id">) => {
    setState((prev) => {
      const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
      const next = [...ops.sharedEvents, { ...event, id: `ev-${Date.now()}` }].sort(
        (a, b) => a.date.localeCompare(b.date)
      );
      return {
        ...prev,
        homeOps: { ...ops, sharedEvents: next },
      };
    });
  }, []);

  const deleteSharedEvent = useCallback((eventId: string) => {
    setState((prev) => {
      const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
      return {
        ...prev,
        homeOps: {
          ...ops,
          sharedEvents: ops.sharedEvents.filter((e) => e.id !== eventId),
        },
      };
    });
  }, []);

  const addShoppingItem = useCallback(
    (name: string, category: ShoppingCategory) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      setState((prev) => {
        const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
        return {
          ...prev,
          homeOps: {
            ...ops,
            shoppingList: [
              {
                id: `shop-${Date.now()}`,
                name: trimmed,
                category,
                bought: false,
                addedBy: prev.activeParent,
              },
              ...ops.shoppingList,
            ],
          },
        };
      });
    },
    []
  );

  const toggleShoppingItem = useCallback((itemId: string) => {
    setState((prev) => {
      const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
      return {
        ...prev,
        homeOps: {
          ...ops,
          shoppingList: ops.shoppingList.map((it) =>
            it.id === itemId ? { ...it, bought: !it.bought } : it
          ),
        },
      };
    });
  }, []);

  const clearBoughtShoppingItems = useCallback(() => {
    setState((prev) => {
      const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
      return {
        ...prev,
        homeOps: {
          ...ops,
          shoppingList: ops.shoppingList.filter((it) => !it.bought),
        },
      };
    });
  }, []);

  const togglePetTravelKitItem = useCallback((itemId: string) => {
    setState((prev) => {
      const ops = prev.homeOps ?? INITIAL_FAMILY_STATE.homeOps!;
      return {
        ...prev,
        homeOps: {
          ...ops,
          petTravelKitChecks: {
            ...ops.petTravelKitChecks,
            [itemId]: !ops.petTravelKitChecks[itemId],
          },
        },
      };
    });
  }, []);

  const toggleAcademyModuleComplete = useCallback((moduleId: string) => {
    setState((prev) => {
      const ap = prev.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
      const exists = ap.completedModuleIds.includes(moduleId);
      return {
        ...prev,
        academyProgress: {
          ...ap,
          completedModuleIds: exists
            ? ap.completedModuleIds.filter((id) => id !== moduleId)
            : [...ap.completedModuleIds, moduleId],
        },
      };
    });
  }, []);

  const markAcademyDrillComplete = useCallback((drillId: string) => {
    setState((prev) => {
      const ap = prev.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
      if (ap.completedDrillIds.includes(drillId)) return prev;
      return {
        ...prev,
        academyProgress: {
          ...ap,
          completedDrillIds: [...ap.completedDrillIds, drillId],
        },
      };
    });
  }, []);

  const saveFavoriteSosScript = useCallback(
    (payload: { moduleId: string; title: string; script: string }) => {
      setState((prev) => {
        const ap = prev.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
        const exists = ap.favoriteSosScripts.some(
          (item) => item.script === payload.script
        );
        if (exists) return prev;
        return {
          ...prev,
          academyProgress: {
            ...ap,
            favoriteSosScripts: [
              {
                id: `fav-sos-${Date.now()}`,
                moduleId: payload.moduleId,
                title: payload.title,
                script: payload.script,
                savedAt: new Date().toISOString(),
              },
              ...ap.favoriteSosScripts,
            ],
          },
        };
      });
    },
    []
  );

  const removeFavoriteSosScript = useCallback((scriptId: string) => {
    setState((prev) => {
      const ap = prev.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
      return {
        ...prev,
        academyProgress: {
          ...ap,
          favoriteSosScripts: ap.favoriteSosScripts.filter(
            (item) => item.id !== scriptId
          ),
        },
      };
    });
  }, []);

  const toggleAcademyHabitToday = useCallback((habitId: string) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const ap = prev.academyProgress ?? INITIAL_FAMILY_STATE.academyProgress!;
      const existing = ap.habitTrackerDates[habitId] ?? [];
      const hasToday = existing.includes(todayIso);
      const nextDates = hasToday
        ? existing.filter((d) => d !== todayIso)
        : [todayIso, ...existing].slice(0, 60);
      return {
        ...prev,
        academyProgress: {
          ...ap,
          habitTrackerDates: {
            ...ap.habitTrackerDates,
            [habitId]: nextDates,
          },
        },
      };
    });
  }, []);

  const resetDemoData = useCallback(async () => {
    const fresh = await resetOfflineFamilyState();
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
        federatedReadingItems,
        federatedReadingSource,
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
        toggleQuarterlyItem,
        updateQuarterlyItemDetails,
        updateQuarterlyAgreements,
        createQuarterlyReview,
        addAdvisorConsultation,
        toggleRoutineHabit,
        resetRoutines,
        updateWeeklyReflection,
        updateMarianaStimulation,
        toggleFamilyPlayBlock,
        toggleSkillPlaybookCheck,
        toggleFamilyRoutineAnchor,
        updateDevelopmentObservation,
        incrementMarianaStory,
        addMarianaStory,
        cyclePetCommandStatus,
        cyclePetGoalStatus,
        togglePetGroomingTask,
        updateEmergencyContact,
        completeHomeChore,
        addHomeChore,
        addSharedEvent,
        deleteSharedEvent,
        addShoppingItem,
        toggleShoppingItem,
        clearBoughtShoppingItems,
        togglePetTravelKitItem,
        toggleAcademyModuleComplete,
        markAcademyDrillComplete,
        saveFavoriteSosScript,
        removeFavoriteSosScript,
        toggleAcademyHabitToday,
        resetDemoData,
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
}

export function useFamily() {
  const ctx = useContext(FamilyContext);
  if (!ctx) throw new Error("useFamily debe usarse dentro de FamilyProvider");
  return ctx;
}
