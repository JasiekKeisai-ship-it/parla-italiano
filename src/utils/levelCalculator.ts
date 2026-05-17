import { CEFRLevel, PlacementQuestion, PlacementResult, SkillArea } from '@/types';
import { calculateStartDay } from '@/data/placementTest';

interface AnswerInput {
  question: PlacementQuestion;
  selectedIndex: number;
}

export function calculatePlacementResult(answers: AnswerInput[]): PlacementResult {
  const totalScore = answers.reduce(
    (sum, a) => sum + (a.selectedIndex === a.question.correctIndex ? a.question.weight : 0),
    0,
  );
  const maxScore = answers.reduce((sum, a) => sum + a.question.weight, 0);
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const recommendedStartDay = calculateStartDay(percentage);

  let level: CEFRLevel = 'A0';
  if (percentage >= 86) level = 'C1';
  else if (percentage >= 71) level = 'B2';
  else if (percentage >= 51) level = 'B1';
  else if (percentage >= 36) level = 'A2';
  else if (percentage >= 21) level = 'A1';

  const skillStats: Record<SkillArea, { hit: number; total: number }> = {
    vocabulary: { hit: 0, total: 0 },
    grammar: { hit: 0, total: 0 },
    reading: { hit: 0, total: 0 },
    tenses: { hit: 0, total: 0 },
    conversation: { hit: 0, total: 0 },
    pronunciation: { hit: 0, total: 0 },
  };

  for (const a of answers) {
    const s = a.question.skillArea;
    skillStats[s].total += 1;
    if (a.selectedIndex === a.question.correctIndex) skillStats[s].hit += 1;
  }

  const strengths: SkillArea[] = [];
  const weaknesses: SkillArea[] = [];
  (Object.keys(skillStats) as SkillArea[]).forEach((s) => {
    const stat = skillStats[s];
    if (stat.total === 0) return;
    const ratio = stat.hit / stat.total;
    if (ratio >= 0.7) strengths.push(s);
    else if (ratio < 0.5) weaknesses.push(s);
  });

  const remainingDays = 31 - recommendedStartDay;
  const estimatedWeeksToFluency = Math.ceil(remainingDays / 7);

  return {
    recommendedStartDay,
    level,
    percentage,
    strengths,
    weaknesses,
    estimatedWeeksToFluency,
  };
}

export function skillAreaLabel(s: SkillArea): string {
  const labels: Record<SkillArea, string> = {
    vocabulary: 'Słownictwo',
    grammar: 'Gramatyka',
    reading: 'Rozumienie',
    tenses: 'Czasy',
    conversation: 'Rozmowa',
    pronunciation: 'Wymowa',
  };
  return labels[s];
}
