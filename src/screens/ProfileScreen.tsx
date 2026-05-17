import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Pill, ScreenContainer, StreakBadge } from '@/components';
import { useUser } from '@/context/UserContext';
import { skillAreaLabel } from '@/utils/levelCalculator';
import { colors, radius, shadow, spacing, typography } from '@/theme';
import { TOTAL_DAYS } from '@/data/journeyDays';

const GOAL_LABELS: Record<string, string> = {
  travel: 'Podróże ✈️',
  conversation: 'Rozmowa ☕',
  beginner: 'Od zera 🌱',
  work: 'Praca 💼',
  culture: 'Kultura 🎭',
};

export const ProfileScreen: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <ScreenContainer scroll padded>
      <div className="anim-fadeInDown">
        <div style={{
          backgroundColor: colors.white, borderRadius: radius.xl,
          padding: spacing.xl, display: 'flex', flexDirection: 'column', alignItems: 'center',
          ...shadow.card,
        }}>
          <div style={{
            width: 80, height: 80, borderRadius: 40,
            backgroundColor: colors.terracotta,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: spacing.md,
          }}>
            <span style={{ color: colors.white, fontSize: 36, fontWeight: '800' }}>
              {(user.name || 'S')[0].toUpperCase()}
            </span>
          </div>
          <div style={{ ...typography.h1, color: colors.ink }}>{user.name || 'Studente'}</div>
          <div style={{ display: 'flex', flexDirection: 'row', gap: 8, marginTop: spacing.sm }}>
            <Pill label={`DZIEŃ ${user.currentDay} / ${TOTAL_DAYS}`} bg={colors.terracottaLight} fg={colors.terracottaDark} />
            <Pill label={user.currentLevel} bg={colors.cream} fg={colors.ink} />
          </div>
          <div style={{ marginTop: spacing.lg }}>
            <StreakBadge streak={user.streak} xp={user.xp} />
          </div>
        </div>
      </div>

      <div className="anim-fadeInDown delay-100">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ ...typography.h3, color: colors.ink }}>Twój cel nauki</div>
          <div style={{ ...typography.h2, color: colors.terracotta, marginTop: spacing.sm }}>
            {user.goal ? GOAL_LABELS[user.goal] : 'Nie wybrano'}
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-150">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ ...typography.h3, color: colors.ink }}>Co poprawimy</div>
          <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.sm }}>
            {user.weakAreas.length === 0 ? (
              <span style={{ ...typography.small, color: colors.inkSoft, fontStyle: 'italic' }}>Wszystko gra!</span>
            ) : (
              user.weakAreas.map((s) => (
                <Pill key={s} label={skillAreaLabel(s)} bg={colors.sangriaLight} fg={colors.sangria} />
              ))
            )}
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-200">
        <button onClick={() => navigate('/progress')} style={{
          display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%',
          backgroundColor: colors.white, borderRadius: radius.lg,
          padding: spacing.lg, marginTop: spacing.md,
          border: 'none', cursor: 'pointer', textAlign: 'left',
          ...shadow.soft,
        }}>
          <span style={{ fontSize: 22, marginRight: spacing.md }}>📈</span>
          <span style={{ ...typography.body, color: colors.ink, fontWeight: '600', flex: 1 }}>Mój postęp</span>
          <span style={{ fontSize: 22, color: colors.inkSoft }}>›</span>
        </button>
      </div>

      <div className="anim-fadeInDown delay-250">
        <button onClick={() => navigate('/settings')} style={{
          display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%',
          backgroundColor: colors.white, borderRadius: radius.lg,
          padding: spacing.lg, marginTop: spacing.md,
          border: 'none', cursor: 'pointer', textAlign: 'left',
          ...shadow.soft,
        }}>
          <span style={{ fontSize: 22, marginRight: spacing.md }}>⚙️</span>
          <span style={{ ...typography.body, color: colors.ink, fontWeight: '600', flex: 1 }}>Ustawienia</span>
          <span style={{ fontSize: 22, color: colors.inkSoft }}>›</span>
        </button>
      </div>

      <div style={{ height: spacing.xxl }} />
    </ScreenContainer>
  );
};
