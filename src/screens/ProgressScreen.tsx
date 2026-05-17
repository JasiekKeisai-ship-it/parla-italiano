import React from 'react';
import { Card, Pill, ProgressRing, ScreenContainer } from '@/components';
import { useUser } from '@/context/UserContext';
import { BADGES } from '@/data/badges';
import { JOURNEY_DAYS, TOTAL_DAYS, WEEKS } from '@/data/journeyDays';
import { colors, radius, spacing, typography } from '@/theme';

export const ProgressScreen: React.FC = () => {
  const { user } = useUser();
  const completed = user.completedDays.length;

  const leaderboard = [
    { name: 'Sara', xp: 540 },
    { name: 'Luca', xp: 420 },
    { name: user.name || 'Ty', xp: user.xp, isMe: true },
    { name: 'Marco', xp: 230 },
    { name: 'Giulia', xp: 180 },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <ScreenContainer scroll padded backButton>
      <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>POSTĘP</div>
      <div style={{ ...typography.h1, color: colors.ink, marginTop: 4, marginBottom: 4 }}>Twoja podróż</div>

      <div className="anim-fadeInDown">
        <Card style={{ marginTop: spacing.lg, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <ProgressRing progress={completed / TOTAL_DAYS} size={200} centerTop={`${completed}`} centerBottom={`z ${TOTAL_DAYS} dni`} />
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.lg, alignSelf: 'stretch' }}>
            <Stat value={String(user.streak)} label="🔥 Streak" />
            <Stat value={String(user.xp)} label="⭐ XP" />
            <Stat value={String(user.unlockedBadgeIds.length)} label="🏆 Odznaki" />
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-100">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ ...typography.h3, color: colors.ink }}>Kalendarz 30 dni</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: spacing.md, justifyContent: 'space-between' }}>
            {JOURNEY_DAYS.map((d) => {
              const done = user.completedDays.includes(d.day);
              const isCurrent = d.day === user.currentDay;
              return (
                <div key={d.day} style={{
                  width: '14%', aspectRatio: '1',
                  borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backgroundColor: done ? colors.olive : isCurrent ? colors.terracotta : colors.sand,
                }}>
                  <span style={{ ...typography.small, fontWeight: '700', color: done || isCurrent ? colors.white : colors.inkSoft }}>
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', flexDirection: 'row', gap: spacing.lg, marginTop: spacing.md, flexWrap: 'wrap' }}>
            <LegendDot color={colors.olive} label="ukończone" />
            <LegendDot color={colors.terracotta} label="dziś" />
            <LegendDot color={colors.sand} label="w planie" />
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-200">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ ...typography.h3, color: colors.ink }}>Tygodnie</div>
          {WEEKS.map((w) => {
            const wDays = JOURNEY_DAYS.filter((d) => d.week === w.number);
            const wDone = wDays.filter((d) => user.completedDays.includes(d.day)).length;
            return (
              <div key={w.number} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingTop: spacing.sm, paddingBottom: spacing.sm }}>
                <span style={{ fontSize: 22, marginRight: spacing.sm }}>{w.emoji}</span>
                <span style={{ ...typography.body, flex: 1 }}>{w.title}</span>
                <Pill label={`${wDone}/${wDays.length}`} bg={colors.cream} fg={colors.ink} />
              </div>
            );
          })}
        </Card>
      </div>

      <div className="anim-fadeInDown delay-300">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ ...typography.h3, color: colors.ink }}>Odznaki</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md }}>
            {BADGES.map((b) => {
              const unlocked = user.unlockedBadgeIds.includes(b.id);
              return (
                <div key={b.id} style={{
                  width: '23%', aspectRatio: '1',
                  padding: spacing.sm,
                  borderRadius: radius.md,
                  backgroundColor: colors.paper,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${unlocked ? colors.terracotta : colors.sand}`,
                  opacity: unlocked ? 1 : 0.4,
                }}>
                  <span style={{ fontSize: 22 }}>{b.emoji}</span>
                  <span style={{ ...typography.tiny, color: colors.ink, marginTop: 4, textAlign: 'center', fontSize: 9 }}>{b.title}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-400">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ ...typography.h3, color: colors.ink }}>Ranking tygodniowy</div>
          <div style={{ ...typography.tiny, color: colors.inkSoft, marginBottom: spacing.md }}>
            (przykładowy, dla zabawy — w wersji online z prawdziwymi użytkownikami)
          </div>
          {leaderboard.map((p, i) => (
            <div key={i} style={{
              display: 'flex', flexDirection: 'row', alignItems: 'center',
              paddingTop: spacing.sm, paddingBottom: spacing.sm,
              paddingLeft: p.isMe ? spacing.sm : 0,
              paddingRight: p.isMe ? spacing.sm : 0,
              backgroundColor: p.isMe ? colors.terracottaLight : 'transparent',
              borderRadius: p.isMe ? radius.md : 0,
            }}>
              <span style={{ ...typography.h3, color: colors.ink, width: 36 }}>#{i + 1}</span>
              <span style={{ ...typography.body, flex: 1, color: colors.ink }}>{p.name}{p.isMe ? ' (Ty)' : ''}</span>
              <Pill label={`${p.xp} XP`} bg={colors.ochreLight} fg={colors.ochreDark} />
            </div>
          ))}
        </Card>
      </div>

      <div style={{ height: spacing.xxl }} />
    </ScreenContainer>
  );
};

const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
    <span style={{ ...typography.h1, color: colors.terracotta, fontSize: 26 }}>{value}</span>
    <span style={{ ...typography.tiny, color: colors.inkSoft, marginTop: 4 }}>{label}</span>
  </div>
);

const LegendDot: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
    <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
    <span style={{ ...typography.tiny }}>{label}</span>
  </div>
);
