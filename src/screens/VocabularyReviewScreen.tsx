import React, { useMemo, useState } from 'react';
import { AudioButton, Button, Card, Mascot, Pill, ScreenContainer } from '@/components';
import { useUser } from '@/context/UserContext';
import { colors, radius, spacing, typography } from '@/theme';

export const VocabularyReviewScreen: React.FC = () => {
  const { user, markReviewWord } = useUser();
  const [index, setIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);

  const queue = useMemo(
    () => [...user.reviewWords].sort((a, b) => b.difficulty - a.difficulty).slice(0, 20),
    [user.reviewWords],
  );

  if (queue.length === 0) {
    return (
      <ScreenContainer>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: spacing.xl }}>
          <Mascot size="lg" emoji="📚" message="Brak trudnych słówek do powtórki." />
          <div style={{ ...typography.h2, marginTop: spacing.xl, textAlign: 'center', color: colors.ink }}>
            Pusto w fiszkach
          </div>
          <p style={{ ...typography.body, color: colors.inkSoft, textAlign: 'center', marginTop: spacing.sm }}>
            Podczas lekcji stuknij „🃏 Oznacz jako trudne" przy słowie, którego nie chcesz zapomnieć — pojawi się tutaj.
          </p>
        </div>
      </ScreenContainer>
    );
  }

  if (index >= queue.length) {
    return (
      <ScreenContainer>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: spacing.xl }}>
          <Mascot size="lg" emoji="🎉" message="Powtórki zaliczone!" />
          <div style={{ ...typography.h2, marginTop: spacing.xl, textAlign: 'center', color: colors.ink }}>Bravissimo!</div>
          <div style={{ marginTop: spacing.xl, width: '100%' }}>
            <Button label="Jeszcze raz" onPress={() => { setIndex(0); setShowBack(false); }} />
          </div>
        </div>
      </ScreenContainer>
    );
  }

  const card = queue[index];

  const onResult = async (correct: boolean) => {
    await markReviewWord(card.id, correct);
    setShowBack(false);
    setIndex(index + 1);
  };

  return (
    <ScreenContainer scroll padded>
      <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>POWTÓRKI</div>
      <div style={{ ...typography.h1, color: colors.ink, marginTop: 4, marginBottom: 4 }}>Fiszki dnia</div>
      <div style={{ ...typography.body, color: colors.inkSoft }}>{index + 1} / {queue.length}</div>

      <button
        onClick={() => setShowBack(!showBack)}
        style={{ marginTop: spacing.xl, background: 'none', border: 'none', padding: 0, cursor: 'pointer', width: '100%' }}
      >
        <div
          key={`${card.id}-${showBack}`}
          className="anim-flipIn"
          style={{
            minHeight: 280,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            borderRadius: radius.xl,
            paddingTop: spacing.xxl, paddingBottom: spacing.xxl,
            paddingLeft: spacing.lg, paddingRight: spacing.lg,
            backgroundColor: colors.white,
            boxShadow: '0 2px 8px rgba(74,47,23,0.06)',
          }}
        >
          {!showBack ? (
            <>
              <Pill label="WŁOSKI" bg={colors.terracottaLight} fg={colors.terracottaDark} />
              <div style={{ ...typography.display, color: colors.terracottaDark, marginTop: spacing.lg, marginBottom: spacing.lg, textAlign: 'center', fontSize: 38 }}>
                {card.italian}
              </div>
              <div style={{ marginTop: spacing.md }}>
                <AudioButton text={card.italian} size="lg" />
              </div>
              <div style={{ ...typography.tiny, color: colors.inkLight, marginTop: spacing.lg }}>stuknij, aby odwrócić</div>
            </>
          ) : (
            <>
              <Pill label="POLSKI" bg={colors.sangriaLight} fg={colors.sangria} />
              <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.lg, marginBottom: spacing.lg, textAlign: 'center', fontSize: 32 }}>
                {card.polish}
              </div>
              {card.example && (
                <div style={{ ...typography.body, color: colors.inkSoft, fontStyle: 'italic', textAlign: 'center', paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
                  „{card.example}"{card.exampleTranslation ? ` — ${card.exampleTranslation}` : ''}
                </div>
              )}
            </>
          )}
        </div>
      </button>

      <div className="anim-fadeIn" style={{ marginTop: spacing.xl, display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
        <Button label="Trudne 🤔" onPress={() => onResult(false)} variant="danger" />
        <Button label="Umiem ✅" onPress={() => onResult(true)} variant="success" />
      </div>
    </ScreenContainer>
  );
};
