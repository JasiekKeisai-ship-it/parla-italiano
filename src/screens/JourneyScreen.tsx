import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DayCard, ScreenContainer } from '@/components';
import { JOURNEY_DAYS, WEEKS } from '@/data/journeyDays';
import { useUser } from '@/context/UserContext';
import { colors, spacing, typography } from '@/theme';

export const JourneyScreen: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const isCompleted = (day: number) => user.completedDays.includes(day);
  const isAvailable = (day: number) => day <= user.currentDay;

  return (
    <ScreenContainer scroll padded>
      <div className="anim-fadeIn">
        <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>30 DNI · 4 MIASTA</div>
        <div style={{ ...typography.h1, color: colors.ink, marginTop: 4, marginBottom: 4 }}>Twoja włoska podróż</div>
        <div style={{ ...typography.body, color: colors.inkSoft }}>
          Każdy dzień to mała przygoda. Trzymaj się rytmu i zobaczysz, jak płynnie zaczniesz mówić.
        </div>
      </div>

      {WEEKS.map((week) => {
        const weekDays = JOURNEY_DAYS.filter((d) => d.week === week.number);
        return (
          <div key={week.number} style={{ marginTop: spacing.xl }}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingTop: spacing.md, paddingBottom: spacing.md, marginBottom: spacing.sm }}>
              <span style={{ fontSize: 30, marginRight: spacing.md }}>{week.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ ...typography.h2, color: colors.ink }}>Tydzień {week.number}</div>
                <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2 }}>{week.title} · {week.subtitle}</div>
              </div>
            </div>

            {weekDays.map((day) => {
              const completed = isCompleted(day.day);
              const available = isAvailable(day.day);
              const isToday = day.day === user.currentDay && !completed;
              const status = completed ? 'completed' : isToday ? 'today' : available ? 'available' : 'locked';
              return (
                <DayCard
                  key={day.day}
                  day={day}
                  status={status}
                  onPress={() => available && navigate('/day/' + day.day)}
                />
              );
            })}
          </div>
        );
      })}

      <div style={{ height: spacing.xxl }} />
    </ScreenContainer>
  );
};
