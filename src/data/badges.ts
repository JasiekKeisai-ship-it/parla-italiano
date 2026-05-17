import { Badge } from '@/types';

export const BADGES: Badge[] = [
  { id: 'b-day1', title: 'Primo passo', description: 'Ukończ pierwszy dzień', emoji: '👣', unlockKey: 'days>=1' },
  { id: 'b-week1', title: 'Tydzień w Rzymie', description: 'Ukończ Tydzień 1 (Roma)', emoji: '🏛️', unlockKey: 'days>=7' },
  { id: 'b-week2', title: 'Costiera!', description: 'Ukończ Tydzień 2 (Amalfi)', emoji: '🌊', unlockKey: 'days>=14' },
  { id: 'b-week3', title: 'Toskanka', description: 'Ukończ Tydzień 3 (Firenze)', emoji: '🎨', unlockKey: 'days>=21' },
  { id: 'b-week4', title: 'Płynność', description: 'Ukończ Tydzień 4 (Venezia)', emoji: '🚣', unlockKey: 'days>=28' },
  { id: 'b-diploma', title: 'Diploma!', description: 'Skończ pełne 30 dni', emoji: '🎓', unlockKey: 'days>=30' },
  { id: 'b-streak3', title: 'Trzy dni z rzędu', description: 'Streak 3 dni', emoji: '🔥', unlockKey: 'streak>=3' },
  { id: 'b-streak7', title: 'Tygodniowy streak', description: 'Streak 7 dni', emoji: '🔥', unlockKey: 'streak>=7' },
  { id: 'b-xp100', title: '100 XP', description: 'Zdobądź 100 XP', emoji: '⭐', unlockKey: 'xp>=100' },
  { id: 'b-xp500', title: '500 XP', description: 'Zdobądź 500 XP', emoji: '🌟', unlockKey: 'xp>=500' },
];
