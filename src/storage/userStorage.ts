import { UserState } from '@/types';

const STORAGE_KEY = 'parla_italiano:user_v2';

export const DEFAULT_USER: UserState = {
  name: '',
  goal: null,
  currentDay: 1,
  completedDays: [],
  currentLevel: 'A0',
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  todayXp: 0,
  weakAreas: [],
  reviewWords: [],
  dailyGoalMinutes: 10,
  unlockedBadgeIds: [],
  hasCompletedOnboarding: false,
  hasCompletedPlacement: false,
};

export async function loadUser(): Promise<UserState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_USER };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_USER, ...parsed };
  } catch (e) {
    console.warn('loadUser error', e);
    return { ...DEFAULT_USER };
  }
}

export async function saveUser(user: UserState): Promise<void> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch (e) {
    console.warn('saveUser error', e);
  }
}

export async function resetUser(): Promise<void> {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('resetUser error', e);
  }
}
