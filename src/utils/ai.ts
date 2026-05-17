import { AIResponse } from '@/types';
import { looseEqual, similarity } from './helpers';

/**
 * Mockowy „AI" oceniający odpowiedź użytkownika.
 *
 * W przyszłości podmień implementację `evaluateAnswer` na wywołanie API
 * (np. /api/ai/evaluate) — interfejs `AIResponse` powinien pozostać taki sam,
 * dzięki czemu UI nie wymaga żadnych zmian.
 */
export async function evaluateAnswer(
  userAnswer: string,
  expectedAnswer: string,
): Promise<AIResponse> {
  const cleanedUser = userAnswer.trim();
  const cleanedExpected = expectedAnswer.trim();

  if (!cleanedUser) {
    return {
      rating: 'incorrect',
      correctedAnswer: cleanedExpected,
      explanation: 'Pusta odpowiedź. Spróbuj jeszcze raz — możesz skorzystać z podpowiedzi.',
      scoreDelta: 0,
    };
  }

  if (looseEqual(cleanedUser, cleanedExpected)) {
    return {
      rating: 'correct',
      correctedAnswer: cleanedExpected,
      explanation: 'Bravissimo! Odpowiedź jest poprawna.',
      scoreDelta: 10,
    };
  }

  const overlap = similarity(cleanedUser, cleanedExpected);

  if (overlap >= 0.6) {
    return {
      rating: 'almost',
      correctedAnswer: cleanedExpected,
      explanation:
        'Prawie! Sens jest bliski, ale brakuje kilku słów lub jest mała pomyłka. Porównaj z poprawioną wersją.',
      scoreDelta: 5,
    };
  }

  return {
    rating: 'incorrect',
    correctedAnswer: cleanedExpected,
    explanation:
      'Niezupełnie. Zwróć uwagę na kolejność słów i końcówki czasowników. Spójrz na poprawioną wersję.',
    scoreDelta: 1,
  };
}

/** Generuje podpowiedź — tu prosta heurystyka, w przyszłości AI. */
export function generateHint(expectedAnswer: string): string {
  const words = expectedAnswer.split(/\s+/);
  const masked = words.map((w, i) => (i === 0 ? w : '_'.repeat(Math.max(2, w.length))));
  return masked.join(' ');
}
