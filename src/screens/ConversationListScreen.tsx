import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, IllustrationHero, ScreenContainer } from '@/components';
import { JOURNEY_DAYS } from '@/data/journeyDays';
import { useUser } from '@/context/UserContext';
import { colors, spacing, typography } from '@/theme';

export const ConversationListScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const conversations = JOURNEY_DAYS
    .filter((d) => import.meta.env.DEV || d.day <= user.currentDay || user.completedDays.includes(d.day))
    .map((d) => ({
      ...d.finalConversation,
      dayNumber: d.day,
      city: d.city,
      heroImage: d.heroImage ?? d.finalConversation.heroImage,
    }));

  return (
    <ScreenContainer scroll padded>
      <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>WSZYSTKIE ROZMOWY</div>
      <div style={{ ...typography.h1, color: colors.ink, marginTop: 4, marginBottom: 4 }}>Pogadaj po włosku 💬</div>
      <div style={{ ...typography.body, color: colors.inkSoft }}>
        Wszystkie scenariusze, które już odblokowałeś. Wracaj do nich, gdy chcesz utrwalić.
      </div>

      <div style={{ height: spacing.lg }} />

      {conversations.length === 0 && (
        <Card style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: spacing.xl }}>
          <span style={{ fontSize: 40 }}>🔒</span>
          <div style={{ ...typography.h3, marginTop: spacing.md, color: colors.ink, textAlign: 'center' }}>
            Rozmowy odblokują się po pierwszym dniu nauki.
          </div>
        </Card>
      )}

      {conversations.map((c, i) => (
        <div key={c.id} className="anim-fadeInDown" style={{ animationDelay: `${i * 60}ms`, marginBottom: spacing.md }}>
          <button
            onClick={() => navigate('/conversation/' + c.id)}
            style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            <IllustrationHero
              illustration={c.heroImage}
              city={c.city}
              emoji={c.emoji}
              eyebrow={`DZIEŃ ${c.dayNumber} · ${(c.city ?? '').toUpperCase()}`}
              title={c.title}
              subtitle={c.scenario}
              height={170}
            />
          </button>
        </div>
      ))}

      <div style={{ height: spacing.xxl }} />
    </ScreenContainer>
  );
};
