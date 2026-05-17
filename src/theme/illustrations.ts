export type IllustrationKey =
  | 'journal'
  | 'cafe'
  | 'vespa'
  | 'menu'
  | 'hotel';

export const illustrations: Record<IllustrationKey, string | null> = {
  journal: null,
  cafe: null,
  vespa: null,
  menu: null,
  hotel: null,
};

export function getIllustration(key?: IllustrationKey | null): string | null {
  if (!key) return null;
  return illustrations[key] ?? null;
}
