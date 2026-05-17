import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  LearningGoal,
  PlacementResult,
  UserState,
  Vocabulary,
} from '@/types';
import { DEFAULT_USER, loadUser, resetUser, saveUser } from '@/storage/userStorage';
import { evaluateBadges } from '@/utils/badges';
import { todayISO } from '@/utils/helpers';
import { getDayByNumber, TOTAL_DAYS } from '@/data/journeyDays';

interface UserContextValue {
  user: UserState;
  loading: boolean;
  setName: (name: string) => Promise<void>;
  setGoal: (goal: LearningGoal) => Promise<void>;
  setDailyGoal: (mins: number) => Promise<void>;
  finishOnboarding: () => Promise<void>;
  applyPlacementResult: (r: PlacementResult) => Promise<void>;
  /** Wywołaj po ukończeniu dnia — odblokowuje następny, dodaje XP, słowa, odznaki */
  completeDay: (dayNumber: number) => Promise<{ newBadges: string[] }>;
  addXp: (amount: number) => Promise<void>;
  addReviewWord: (w: Vocabulary) => Promise<void>;
  removeReviewWord: (id: string) => Promise<void>;
  isReviewWord: (id: string) => boolean;
  markReviewWord: (id: string, correct: boolean) => Promise<void>;
  resetAll: () => Promise<void>;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserState>(DEFAULT_USER);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const loaded = await loadUser();
      setUser(rolloverDay(loaded));
      setLoading(false);
    })();
  }, []);

  const persist = useCallback(async (next: UserState) => {
    setUser(next);
    await saveUser(next);
  }, []);

  const setName = async (name: string) => persist({ ...user, name });
  const setGoal = async (goal: LearningGoal) => persist({ ...user, goal });
  const setDailyGoal = async (mins: number) => persist({ ...user, dailyGoalMinutes: mins });
  const finishOnboarding = async () => persist({ ...user, hasCompletedOnboarding: true });

  const applyPlacementResult = async (r: PlacementResult) => {
    persist({
      ...user,
      currentDay: r.recommendedStartDay,
      currentLevel: r.level,
      hasCompletedPlacement: true,
      weakAreas: r.weaknesses,
    });
  };

  const completeDay = async (dayNumber: number) => {
    const day = getDayByNumber(dayNumber);
    if (!day) return { newBadges: [] };

    const alreadyDone = user.completedDays.includes(dayNumber);
    const completedDays = alreadyDone
      ? user.completedDays
      : [...user.completedDays, dayNumber];

    // Słówka NIE są już dodawane automatycznie — użytkownik sam zaznacza
    // co jest dla niego trudne (przycisk „Trudne" w trakcie lekcji).
    const xp = alreadyDone ? Math.floor(day.xpReward / 2) : day.xpReward;

    let next: UserState = {
      ...user,
      completedDays,
      xp: user.xp + xp,
      todayXp: user.todayXp + xp,
      currentDay: alreadyDone
        ? user.currentDay
        : Math.min(TOTAL_DAYS + 1, Math.max(user.currentDay, dayNumber + 1)),
    };

    next = applyStreak(next);

    const newBadgeIds = evaluateBadges(next).filter(
      (id) => !next.unlockedBadgeIds.includes(id),
    );
    next.unlockedBadgeIds = [...next.unlockedBadgeIds, ...newBadgeIds];

    await persist(next);
    return { newBadges: newBadgeIds };
  };

  const addXp = async (amount: number) => {
    let next: UserState = {
      ...user,
      xp: user.xp + amount,
      todayXp: user.todayXp + amount,
    };
    next = applyStreak(next);
    persist(next);
  };

  const addReviewWord = async (w: Vocabulary) => {
    if (user.reviewWords.find((rw) => rw.id === w.id)) return;
    // Trudne słowa zaczynają z wysoką difficulty (3) — pokażą się na początku kolejki
    persist({
      ...user,
      reviewWords: [...user.reviewWords, { ...w, difficulty: 3, timesSeen: 0, timesCorrect: 0 }],
    });
  };

  const removeReviewWord = async (id: string) => {
    persist({
      ...user,
      reviewWords: user.reviewWords.filter((rw) => rw.id !== id),
    });
  };

  const isReviewWord = (id: string): boolean =>
    !!user.reviewWords.find((rw) => rw.id === id);

  const markReviewWord = async (id: string, correct: boolean) => {
    const reviewWords = user.reviewWords.map((rw) => {
      if (rw.id !== id) return rw;
      const timesSeen = rw.timesSeen + 1;
      const timesCorrect = rw.timesCorrect + (correct ? 1 : 0);
      let difficulty = rw.difficulty + (correct ? -0.5 : 1);
      difficulty = Math.max(0.5, Math.min(5, difficulty));
      return { ...rw, timesSeen, timesCorrect, difficulty, lastReviewedAt: Date.now() };
    });
    persist({ ...user, reviewWords });
  };

  const resetAll = async () => {
    await resetUser();
    setUser({ ...DEFAULT_USER });
  };

  const value = useMemo<UserContextValue>(
    () => ({
      user, loading, setName, setGoal, setDailyGoal, finishOnboarding,
      applyPlacementResult, completeDay, addXp,
      addReviewWord, removeReviewWord, isReviewWord, markReviewWord, resetAll,
    }),
    [user, loading],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}

// === helpers ===
function rolloverDay(state: UserState): UserState {
  const today = todayISO();
  if (state.lastActiveDate === today) return state;
  return { ...state, todayXp: 0 };
}

function applyStreak(state: UserState): UserState {
  const today = todayISO();
  if (state.lastActiveDate === today) return state;

  if (state.lastActiveDate) {
    const diff = Math.round(
      (new Date(today).getTime() - new Date(state.lastActiveDate).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    if (diff === 1) return { ...state, streak: state.streak + 1, lastActiveDate: today };
    if (diff > 1) return { ...state, streak: 1, lastActiveDate: today };
  }
  return { ...state, streak: Math.max(1, state.streak), lastActiveDate: today };
}
