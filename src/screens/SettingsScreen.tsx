import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, ScreenContainer } from '@/components';
import { useUser } from '@/context/UserContext';
import { colors, radius, spacing, typography } from '@/theme';

const GOAL_OPTIONS = [5, 10, 15, 20];

export const SettingsScreen: React.FC = () => {
  const { user, setName, setDailyGoal, resetAll } = useUser();
  const [nameDraft, setNameDraft] = useState(user.name);
  const [reminders, setReminders] = useState(true);
  const navigate = useNavigate();

  const onReset = async () => {
    if (window.confirm('Zresetować postęp?\n\nStracisz wszystkie XP, dni i wynik testu poziomującego.')) {
      await resetAll();
      navigate('/onboarding', { replace: true });
    }
  };

  return (
    <ScreenContainer scroll padded backButton>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <span style={{ fontSize: 28, color: colors.ink, cursor: 'pointer' }} onClick={() => navigate(-1)}>←</span>
        <div style={{ ...typography.h1, marginLeft: spacing.md }}>Ustawienia</div>
      </div>

      <Card style={{ marginTop: spacing.lg }}>
        <div style={{ ...typography.h3, color: colors.ink }}>Imię</div>
        <input
          value={nameDraft}
          onChange={(e) => setNameDraft(e.target.value)}
          onBlur={() => nameDraft.trim() && setName(nameDraft.trim())}
          placeholder="Twoje imię"
          style={{
            width: '100%', backgroundColor: colors.paper,
            borderRadius: radius.md,
            border: `1px solid ${colors.sand}`,
            padding: spacing.md,
            marginTop: spacing.sm,
            fontSize: 16, color: colors.ink,
            boxSizing: 'border-box',
          }}
        />
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <div style={{ ...typography.h3, color: colors.ink }}>Cel dzienny (minuty)</div>
        <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 4 }}>
          Aktualny: {user.dailyGoalMinutes} min
        </div>
        <div style={{ display: 'flex', flexDirection: 'row', gap: 8, marginTop: spacing.md, flexWrap: 'wrap' }}>
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g}
              onClick={() => setDailyGoal(g)}
              style={{
                paddingTop: spacing.sm, paddingBottom: spacing.sm,
                paddingLeft: spacing.lg, paddingRight: spacing.lg,
                borderRadius: radius.pill,
                border: `1px solid ${user.dailyGoalMinutes === g ? colors.terracotta : colors.sand}`,
                backgroundColor: user.dailyGoalMinutes === g ? colors.terracotta : colors.white,
                cursor: 'pointer',
                ...typography.body,
                color: user.dailyGoalMinutes === g ? colors.white : colors.ink,
                fontWeight: '700',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <div style={{ ...typography.h3, color: colors.ink }}>Przypomnienia</div>
            <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 4 }}>
              Codzienna notyfikacja o lekcji (mock)
            </div>
          </div>
          <label style={{ position: 'relative', display: 'inline-block', width: 46, height: 26, flexShrink: 0 }}>
            <input
              type="checkbox"
              checked={reminders}
              onChange={(e) => setReminders(e.target.checked)}
              style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }}
            />
            <span style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: reminders ? colors.terracotta : colors.sand,
              borderRadius: 13, cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}>
              <span style={{
                position: 'absolute',
                top: 3, left: reminders ? 23 : 3,
                width: 20, height: 20,
                borderRadius: 10,
                backgroundColor: colors.white,
                transition: 'left 0.2s',
              }} />
            </span>
          </label>
        </div>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <div style={{ ...typography.h3, color: colors.ink }}>O aplikacji</div>
        <div style={{ ...typography.small, color: colors.inkSoft, marginTop: spacing.sm }}>
          Parla Italiano · 30 giorni · v2.0
        </div>
        <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 4 }}>
          Dane przechowywane lokalnie. Architektura gotowa do podłączenia AI w przyszłości.
        </div>
      </Card>

      <div style={{ marginTop: spacing.xl }}>
        <Button label="Zresetuj postęp" variant="danger" onPress={onReset} />
      </div>
      <div style={{ height: spacing.xxl }} />
    </ScreenContainer>
  );
};
