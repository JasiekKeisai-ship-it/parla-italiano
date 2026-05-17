import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Confetti, IllustrationHero, Pill, ProgressRing, ScreenContainer } from '@/components';
import { useUser } from '@/context/UserContext';
import { skillAreaLabel } from '@/utils/levelCalculator';
import { colors, spacing, typography } from '@/theme';
import { getLastPlacementResult } from './PlacementTestScreen';
import { getDayByNumber, TOTAL_DAYS } from '@/data/journeyDays';

export const PlacementResultScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const result = getLastPlacementResult();
  const startDay = result?.recommendedStartDay ?? user.currentDay;
  const percentage = result?.percentage ?? 0;
  const strengths = result?.strengths ?? [];
  const weaknesses = result?.weaknesses ?? user.weakAreas;
  const weeks = result?.estimatedWeeksToFluency ?? 4;

  const dayInfo = getDayByNumber(startDay);

  return (
    <ScreenContainer padded={false}>
      <Confetti count={45} />
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 120 }}>
        <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: spacing.xl }}>
          <div style={{ ...typography.eyebrow, color: colors.terracottaDark, marginBottom: spacing.sm }}>TWÓJ START</div>
          <div style={{ ...typography.display, color: colors.ink, fontSize: 32, textAlign: 'center' }}>Witaj, {user.name}!</div>
          <div style={{ ...typography.body, color: colors.inkSoft, marginTop: spacing.sm, textAlign: 'center' }}>
            {percentage > 0 ? `Wynik testu: ${percentage}%` : 'Zaczynamy od podstaw — to świetny pomysł.'}
          </div>
          <div style={{ marginTop: spacing.xl }}>
            <ProgressRing
              progress={(startDay - 1) / TOTAL_DAYS}
              size={200}
              centerTop={`Dzień ${startDay}`}
              centerBottom={`z ${TOTAL_DAYS}`}
            />
          </div>
        </div>

        {dayInfo && (
          <div className="anim-fadeInDown delay-200" style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
            <div style={{ ...typography.eyebrow, color: colors.inkSoft, marginBottom: spacing.sm }}>ZACZYNASZ OD</div>
            <IllustrationHero
              illustration={dayInfo.heroImage}
              city={dayInfo.city}
              emoji={dayInfo.emoji}
              eyebrow={`${dayInfo.city.toUpperCase()} · DZIEŃ ${dayInfo.day}`}
              title={dayInfo.title}
              subtitle={dayInfo.goal}
              height={200}
            />
          </div>
        )}

        <div className="anim-fadeInDown delay-350" style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
          <Card style={{ marginTop: spacing.lg }}>
            <div style={{ ...typography.h3, color: colors.ink }}>Co już potrafisz 💪</div>
            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: spacing.md }}>
              {strengths.length === 0 ? (
                <span style={{ ...typography.small, color: colors.inkSoft, fontStyle: 'italic' }}>
                  Test był króciutki — zbudujemy fundamenty od zera.
                </span>
              ) : (
                strengths.map((s) => <Pill key={s} label={skillAreaLabel(s)} bg={colors.oliveLight} fg={colors.oliveDark} />)
              )}
            </div>
          </Card>
        </div>

        <div className="anim-fadeInDown delay-450" style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
          <Card style={{ marginTop: spacing.lg }}>
            <div style={{ ...typography.h3, color: colors.ink }}>Co poprawimy 🎯</div>
            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: spacing.md }}>
              {weaknesses.length === 0 ? (
                <span style={{ ...typography.small, color: colors.inkSoft, fontStyle: 'italic' }}>
                  Wszystko gra! Skupimy się na płynności.
                </span>
              ) : (
                weaknesses.map((s) => <Pill key={s} label={skillAreaLabel(s)} bg={colors.sangriaLight} fg={colors.sangria} />)
              )}
            </div>
          </Card>
        </div>

        <div className="anim-fadeInDown delay-500" style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
          <Card style={{ marginTop: spacing.lg, backgroundColor: colors.terracottaLight }}>
            <div style={{ ...typography.h3, color: colors.ink }}>Twój plan</div>
            <div style={{ ...typography.h2, color: colors.terracottaDark, marginTop: spacing.sm, marginBottom: spacing.sm }}>
              ≈ {weeks} tygodni do mety
            </div>
            <div style={{ ...typography.small, color: colors.ink, lineHeight: '22px' }}>
              10–15 minut dziennie. Każdy dzień to jedna mini-przygoda we Włoszech zakończona prawdziwą rozmową.
            </div>
          </Card>
        </div>
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: spacing.lg,
        backgroundColor: colors.paper,
        borderTop: `1px solid ${colors.sand}`,
      }}>
        <Button
          label={`Rozpocznij Dzień ${startDay} →`}
          onPress={() => navigate('/home', { replace: true })}
          size="lg"
        />
      </div>
    </ScreenContainer>
  );
};
