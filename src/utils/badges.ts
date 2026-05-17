import { Badge, UserState } from '@/types';
import { BADGES } from '@/data/badges';

export function evaluateBadges(user: UserState): string[] {
  return BADGES.filter((b) => isBadgeUnlocked(b, user)).map((b) => b.id);
}

function isBadgeUnlocked(badge: Badge, user: UserState): boolean {
  return badge.unlockKey
    .split('&')
    .every((rule) => evaluateRule(rule.trim(), user));
}

function evaluateRule(rule: string, user: UserState): boolean {
  let m = rule.match(/^days>=(\d+)$/);
  if (m) return user.completedDays.length >= Number(m[1]);

  m = rule.match(/^streak>=(\d+)$/);
  if (m) return user.streak >= Number(m[1]);

  m = rule.match(/^xp>=(\d+)$/);
  if (m) return user.xp >= Number(m[1]);

  m = rule.match(/^day:(\d+)$/);
  if (m) return user.completedDays.includes(Number(m[1]));

  return false;
}
