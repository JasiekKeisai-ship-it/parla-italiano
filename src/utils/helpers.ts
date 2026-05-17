import { CEFRLevel } from '@/types';

export const LEVEL_ORDER: CEFRLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

export function levelIndex(level: CEFRLevel): number {
  return LEVEL_ORDER.indexOf(level);
}

export function levelGTE(a: CEFRLevel, b: CEFRLevel): boolean {
  return levelIndex(a) >= levelIndex(b);
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function daysBetween(aISO: string, bISO: string): number {
  const a = new Date(aISO).getTime();
  const b = new Date(bISO).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function levelLabel(level: CEFRLevel): string {
  const labels: Record<CEFRLevel, string> = {
    A0: 'Zero',
    A1: 'Początkujący',
    A2: 'Podstawowy',
    B1: 'Średniozaawansowany',
    B2: 'Zaawansowany',
    C1: 'Biegły',
  };
  return labels[level];
}

/**
 * Usuwa znaki diakrytyczne z polskiego i włoskiego.
 * NFD rozkłada większość liter (à → a + ̀), regex usuwa kombinujące znaki.
 * `ł`/`Ł` nie rozkładają się przez NFD — replace ręcznie.
 */
export function stripDiacritics(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L');
}

/** Klasyczny Levenshtein (DP O(n·m)). */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const m = a.length, n = b.length;
  let prev = new Array(n + 1);
  let curr = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

const normalize = (s: string) =>
  stripDiacritics(
    s.toLowerCase().trim().replace(/[.,!?;:'"`]/g, '').replace(/\s+/g, ' ')
  );

/**
 * Loose comparison: ignoruje wielkość liter, interpunkcję, znaki diakrytyczne
 * oraz drobne literówki (Levenshtein ≤ 1 dla krótkich, ≤ 2 dla średnich, ≤ 3 dla długich).
 */
export function looseEqual(a: string, b: string): boolean {
  const na = normalize(a);
  const nb = normalize(b);
  if (na === nb) return true;
  // Tolerancja literówek skalowana z długością odpowiedzi.
  const len = Math.max(na.length, nb.length);
  const tolerance = len <= 8 ? 1 : len <= 20 ? 2 : 3;
  return levenshtein(na, nb) <= tolerance;
}

/** Token overlap ratio for partial answers (też po strip diacritics). */
export function similarity(a: string, b: string): number {
  const tokens = (s: string) =>
    stripDiacritics(s.toLowerCase().replace(/[.,!?;:'"`]/g, ''))
      .split(/\s+/)
      .filter(Boolean);
  const aT = new Set(tokens(a));
  const bT = tokens(b);
  if (bT.length === 0) return 0;
  let hit = 0;
  for (const t of bT) if (aT.has(t)) hit++;
  return hit / bT.length;
}
