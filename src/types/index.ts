import { CityName, IllustrationKey } from '@/theme';

export type CEFRLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type LearningGoal =
  | 'travel'
  | 'work'
  | 'conversation'
  | 'beginner'
  | 'culture';

export type SkillArea =
  | 'vocabulary'
  | 'grammar'
  | 'reading'
  | 'tenses'
  | 'conversation'
  | 'pronunciation';

export type ExerciseType =
  | 'multiple_choice'
  | 'translation'
  | 'fill_blank'
  | 'word_order'
  | 'open_answer';

export interface Vocabulary {
  id: string;
  italian: string;
  polish: string;
  example?: string;
  exampleTranslation?: string;
  category?: string;
}

export interface Phrase {
  italian: string;
  polish: string;
  /** Krótka wskazówka kontekstowa, np. „mówisz wchodząc do baru" */
  context?: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  promptTranslation?: string;
  options?: string[];
  correctAnswer: string;
  words?: string[];
  hint?: string;
  skillArea: SkillArea;
}

export interface ConversationLine {
  id: string;
  speaker: 'npc' | 'user';
  italian: string;
  polish: string;
  userOptions?: { italian: string; polish: string; correct: boolean }[];
  expectedAnswer?: string;
}

export interface Conversation {
  id: string;
  title: string;
  scenario: string;
  emoji: string;
  /** Klucz ilustracji hero (z theme/illustrations) */
  heroImage?: IllustrationKey;
  city?: CityName;
  /** Wymagany dzień, od którego rozmowa jest dostępna */
  unlockedAtDay?: number;
  lines: ConversationLine[];
}

export interface JourneyDay {
  day: number; // 1..30
  week: 1 | 2 | 3 | 4 | 5;
  city: CityName;
  title: string;
  /** Co użytkownik UMIE po tym dniu — jedna konkretna umiejętność */
  goal: string;
  heroImage?: IllustrationKey;
  emoji: string;
  estimatedMinutes: number;
  /** Jednozdaniowy „tip" gramatyczny — opcjonalny */
  grammarTip?: string;
  vocabulary: Vocabulary[]; // ≤ 8 słów
  phrases: Phrase[]; // 4–8 zdań
  miniDialog: ConversationLine[]; // krótki dialog do posłuchania
  practice: Exercise[]; // 3–5 mikro-ćwiczeń
  finalConversation: Conversation; // jedna pełna rozmowa
  /** Dodatkowe rozmowy odgrywane po finalConversation (opcjonalne) */
  bonusConversations?: Conversation[];
  xpReward: number;
}

export interface PlacementQuestion {
  id: string;
  level: CEFRLevel;
  skillArea: SkillArea;
  prompt: string;
  options: string[];
  correctIndex: number;
  weight: number;
}

export interface PlacementResult {
  recommendedStartDay: number; // 1, 5, 10 lub 15
  level: CEFRLevel;
  percentage: number;
  strengths: SkillArea[];
  weaknesses: SkillArea[];
  estimatedWeeksToFluency: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlockKey: string;
}

export interface ReviewWord extends Vocabulary {
  difficulty: number;
  lastReviewedAt?: number;
  nextReviewAt?: number;
  timesSeen: number;
  timesCorrect: number;
}

export interface UserState {
  name: string;
  goal: LearningGoal | null;
  /** Dzień, który użytkownik aktualnie ma rozpoczynać (1..30, 31 = ukończone) */
  currentDay: number;
  /** Dni faktycznie ukończone */
  completedDays: number[];
  /** Backward-compat — wciąż liczone, ale nie używane do nawigacji */
  currentLevel: CEFRLevel;
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  /** Czy użytkownik dziś zaliczył jakąkolwiek aktywność */
  todayXp: number;
  weakAreas: SkillArea[];
  reviewWords: ReviewWord[];
  dailyGoalMinutes: number;
  unlockedBadgeIds: string[];
  hasCompletedOnboarding: boolean;
  hasCompletedPlacement: boolean;
}

export interface AIResponse {
  rating: 'correct' | 'almost' | 'incorrect';
  correctedAnswer: string;
  explanation: string;
  scoreDelta: number;
}
