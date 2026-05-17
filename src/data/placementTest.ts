import { PlacementQuestion } from '@/types';

/**
 * Krótki test poziomujący — 8 pytań.
 * Wynik decyduje, od którego dnia użytkownik zacznie:
 *  - 0–25% poprawnych → Dzień 1
 *  - 26–50%          → Dzień 5  (zna podstawowe powitania)
 *  - 51–75%          → Dzień 10 (zna restaurację)
 *  - 76–100%         → Dzień 15 (zna codzienność)
 */
export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'p1', level: 'A0', skillArea: 'vocabulary', weight: 1,
    prompt: 'Co znaczy „grazie"?',
    options: ['proszę', 'dziękuję', 'cześć', 'tak'],
    correctIndex: 1,
  },
  {
    id: 'p2', level: 'A1', skillArea: 'vocabulary', weight: 2,
    prompt: '„Vorrei un caffè" znaczy:',
    options: ['Mam kawę', 'Chciałbym kawę', 'Lubię kawę', 'Dziękuję za kawę'],
    correctIndex: 1,
  },
  {
    id: 'p3', level: 'A1', skillArea: 'grammar', weight: 2,
    prompt: 'Wybierz formę: „Io ____ italiano." (jestem)',
    options: ['ho', 'sei', 'sono', 'è'],
    correctIndex: 2,
  },
  {
    id: 'p4', level: 'A2', skillArea: 'conversation', weight: 3,
    prompt: 'Jak najgrzeczniej zapytać o cenę?',
    options: ['Quanto?', 'Costa?', 'Quanto costa, per favore?', 'Pago io.'],
    correctIndex: 2,
  },
  {
    id: 'p5', level: 'A2', skillArea: 'tenses', weight: 3,
    prompt: '„Ieri ho mangiato la pizza" znaczy:',
    options: ['Codziennie jem pizzę', 'Wczoraj zjadłem pizzę', 'Jutro zjem pizzę', 'Lubię pizzę'],
    correctIndex: 1,
  },
  {
    id: 'p6', level: 'B1', skillArea: 'grammar', weight: 4,
    prompt: '„Vorrei vivere in Italia" — to jest tryb:',
    options: ['Rozkazujący', 'Teraźniejszy', 'Warunkowy (chciałbym)', 'Przeszły'],
    correctIndex: 2,
  },
  {
    id: 'p7', level: 'B1', skillArea: 'conversation', weight: 4,
    prompt: 'Co odpowiesz na „In bocca al lupo!"?',
    options: ['Grazie!', 'Crepi!', 'Salute!', 'Prego!'],
    correctIndex: 1,
  },
  {
    id: 'p8', level: 'B2', skillArea: 'grammar', weight: 5,
    prompt: '„Penso che lui ____ ragione."',
    options: ['ha', 'abbia', 'avere', 'avesse'],
    correctIndex: 1,
  },
];

/** Mapuje % poprawnych na dzień startowy. */
export function calculateStartDay(percentage: number): number {
  if (percentage >= 76) return 15;
  if (percentage >= 51) return 10;
  if (percentage >= 26) return 5;
  return 1;
}
