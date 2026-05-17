import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Mascot, ProgressBar, ScreenContainer } from '@/components';
import { PLACEMENT_QUESTIONS } from '@/data/placementTest';
import { calculatePlacementResult } from '@/utils/levelCalculator';
import { useUser } from '@/context/UserContext';
import { colors, radius, spacing, typography } from '@/theme';
import { PlacementResult } from '@/types';

let lastResult: PlacementResult | null = null;
export const getLastPlacementResult = () => lastResult;

export const PlacementTestScreen: React.FC = () => {
  const [intro, setIntro] = useState(true);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ qIdx: number; selectedIndex: number }[]>([]);
  const navigate = useNavigate();
  const { applyPlacementResult } = useUser();

  const total = PLACEMENT_QUESTIONS.length;
  const progress = index / total;
  const current = PLACEMENT_QUESTIONS[index];

  const finish = async (ans: { qIdx: number; selectedIndex: number }[]) => {
    const result = calculatePlacementResult(
      ans.map((a) => ({ question: PLACEMENT_QUESTIONS[a.qIdx], selectedIndex: a.selectedIndex })),
    );
    lastResult = result;
    await applyPlacementResult(result);
    navigate('/placement-result', { replace: true });
  };

  const handleNext = async () => {
    if (selected === null) return;
    const newAnswers = [...answers, { qIdx: index, selectedIndex: selected }];
    setAnswers(newAnswers);
    setSelected(null);
    if (index + 1 < total) setIndex(index + 1);
    else await finish(newAnswers);
  };

  const handleDontKnow = async () => {
    const newAnswers = [...answers, { qIdx: index, selectedIndex: -1 }];
    setAnswers(newAnswers);
    setSelected(null);
    if (index + 1 < total) setIndex(index + 1);
    else await finish(newAnswers);
  };

  const skipToDay1 = async () => {
    const result = calculatePlacementResult([]);
    lastResult = result;
    await applyPlacementResult(result);
    navigate('/placement-result', { replace: true });
  };

  if (intro) {
    return (
      <ScreenContainer>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: spacing.lg, paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
          <Mascot size="lg" emoji="🎯" message={`Tylko 8 szybkich pytań.\nSprawdzimy, od którego dnia zaczniesz.`} />
          <div style={{ ...typography.h1, textAlign: 'center', color: colors.ink }}>Sprawdźmy gdzie jesteś</div>
          <div style={{ ...typography.body, color: colors.inkSoft, textAlign: 'center', paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
            Nie patrz w słownik — odpowiadaj intuicyjnie. Jeśli nie wiesz, wybierz cokolwiek.
          </div>
          <Button label="Zaczynamy!" onPress={() => setIntro(false)} size="lg" />
          <button onClick={skipToDay1} style={{ background: 'none', border: 'none', cursor: 'pointer', marginTop: spacing.md }}>
            <span style={{ ...typography.small, color: colors.terracottaDark, textDecoration: 'underline' }}>
              Pomiń test → zacznij od Dnia 1
            </span>
          </button>
        </div>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <div style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.md }}>
        <div style={{ marginBottom: spacing.sm }}>
          <span style={{ ...typography.eyebrow, color: colors.terracottaDark }}>Pytanie {index + 1} z {total}</span>
        </div>
        <ProgressBar value={progress} />
      </div>

      <div
        key={current.id}
        className="anim-slideInRight"
        style={{ flex: 1, paddingLeft: spacing.lg, paddingRight: spacing.lg, paddingTop: spacing.lg, overflowY: 'auto' }}
      >
        <div style={{ ...typography.h2, color: colors.ink, marginBottom: spacing.lg }}>{current.prompt}</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, marginTop: spacing.md }}>
          {current.options.map((opt, i) => {
            const isActive = selected === i;
            return (
              <button
                key={i}
                onClick={() => setSelected(i)}
                style={{
                  display: 'flex', flexDirection: 'row', alignItems: 'center',
                  backgroundColor: isActive ? colors.terracottaLight : colors.white,
                  borderRadius: radius.lg,
                  border: `2px solid ${isActive ? colors.terracotta : colors.sand}`,
                  padding: spacing.lg, cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{
                  width: 22, height: 22, borderRadius: 11,
                  border: `2px solid ${isActive ? colors.terracotta : colors.inkLight}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginRight: spacing.md, flexShrink: 0,
                }}>
                  {isActive && <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.terracotta }} />}
                </div>
                <span style={{ ...typography.body, color: isActive ? colors.terracottaDark : colors.ink, flex: 1, fontWeight: isActive ? '700' : '500' }}>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: spacing.lg, display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
        <Button
          label={index + 1 === total ? 'Zobacz wynik' : 'Następne pytanie'}
          onPress={handleNext}
          disabled={selected === null}
          size="lg"
        />
        <button onClick={handleDontKnow} style={{ alignSelf: 'center', padding: spacing.sm, background: 'none', border: 'none', cursor: 'pointer' }}>
          <span style={{ ...typography.small, color: colors.inkSoft, textDecoration: 'underline' }}>Nie umiem tego</span>
        </button>
      </div>
    </ScreenContainer>
  );
};
