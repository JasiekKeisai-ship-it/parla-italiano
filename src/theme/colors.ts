/**
 * Parla Italiano — paleta „Italian Summer".
 * Inspirowana terakotą Toskanii, ochrą Amalfi i kremową kawą Rzymu.
 */
export const colors = {
  // === Główne (terakota i ochra) ===
  terracotta: '#C66B3D',
  terracottaDark: '#A24F26',
  terracottaLight: '#F5D9C5',

  ochre: '#E8A93C',
  ochreDark: '#B98220',
  ochreLight: '#FBE9C0',

  olive: '#7A8B4F',
  oliveDark: '#5A6938',
  oliveLight: '#E1E8CC',

  sangria: '#A33B2A',
  sangriaLight: '#F4D2CC',

  skylight: '#9CC8D9',
  skylightLight: '#E0EEF4',

  // === Tła i tekst ===
  cream: '#FAF1E0',
  sand: '#F5E6CC',
  paper: '#FFFBF2',
  white: '#FFFFFF',

  ink: '#2A1F17',
  inkSoft: '#5B4A3B',
  inkMuted: '#8C7B6A',
  inkLight: '#BFAE9B',

  // === Semantic ===
  success: '#7A8B4F',
  successLight: '#E1E8CC',
  error: '#A33B2A',
  errorLight: '#F4D2CC',
  warning: '#E8A93C',
  warningLight: '#FBE9C0',

  // === Aliases (compat z v1 — żeby istniejące komponenty się renderowały)
  // Stopniowo wycinamy. Tymczasowo mapujemy na nową paletę.
  green: '#7A8B4F',
  greenDark: '#5A6938',
  greenLight: '#E1E8CC',
  red: '#A33B2A',
  redLight: '#F4D2CC',
  ivory: '#FAF1E0',
  background: '#FFFBF2',
  card: '#FFFFFF',
  text: '#2A1F17',
  textMuted: '#8C7B6A',
  textLight: '#BFAE9B',
  border: '#EADDC9',
  yellow: '#E8A93C',
  yellowLight: '#FBE9C0',
  blue: '#9CC8D9',
  blueLight: '#E0EEF4',
  purple: '#B07AB5',
  purpleLight: '#EDE0EF',

  shadow: 'rgba(74, 47, 23, 0.10)',

  // === Flaga włoska ===
  flagGreen: '#009246',
  flagGreenDark: '#006B33',
  flagGreenLight: '#D4EDDA',
  flagRed: '#CE2B37',
  flagRedDark: '#A01E28',
  flagRedLight: '#FADADD',
  flagWhite: '#FFFFFF',
} as const;

export type ColorName = keyof typeof colors;

/** Gradienty miast — fallback gdy zdjęcie nie jest dostępne */
export const cityGradients = {
  Roma: ['#2A1200', '#8B3A1A'],
  Napoli: ['#0D2B4A', '#1A5276'],
  Amalfi: ['#0A2540', '#006B33'],
  Firenze: ['#2C1A00', '#7D5A00'],
  Venezia: ['#0D1B3E', '#1A3A6B'],
  Milano: ['#1A1A2E', '#3D3D5C'],
  default: ['#1C1C1C', '#4A2318'],
} as const;

export type CityName = keyof typeof cityGradients;
