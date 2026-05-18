import React from 'react';
import { JourneyDay } from '@/types';
import { cityGradients, colors, radius, shadow, spacing, typography } from '@/theme';

type Status = 'locked' | 'available' | 'completed' | 'today';

interface DayCardProps {
  day: JourneyDay;
  status: Status;
  onPress?: () => void;
  style?: React.CSSProperties;
}

function statusIcon(s: Status, emoji: string) {
  if (s === 'completed') return '✓';
  if (s === 'locked') return '🔒';
  return emoji;
}

export const DayCard: React.FC<DayCardProps> = ({ day, status, onPress, style }) => {
  const grad = cityGradients[day.city] ?? cityGradients.default;
  const locked = status === 'locked';

  return (
    <div className="anim-fadeIn">
      <button
        disabled={locked}
        onClick={onPress}
        style={{
          display: 'block', width: '100%',
          borderRadius: radius.xl,
          overflow: 'hidden',
          backgroundColor: colors.white,
          marginBottom: spacing.md,
          opacity: locked ? 0.55 : 1,
          cursor: locked ? 'default' : 'pointer',
          border: 'none', padding: 0,
          ...shadow.card,
          transition: 'transform 0.1s',
          ...style,
        }}
        onMouseDown={(e) => { if (!locked) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.98)'; }}
        onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
      >
        <div style={{
          background: `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`,
          padding: spacing.lg,
          display: 'flex', flexDirection: 'row', alignItems: 'center',
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            backgroundColor: 'rgba(255,255,255,0.18)',
            border: '1px solid rgba(255,255,255,0.3)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            marginRight: spacing.md, flexShrink: 0,
          }}>
            <span style={{ fontSize: 9, fontWeight: '800', color: 'rgba(255,255,255,0.7)', letterSpacing: 1 }}>DZIEŃ</span>
            <span style={{ ...typography.h2, color: colors.white, fontSize: 22, lineHeight: '26px' }}>{day.day}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
            <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.6)' }}>{day.city.toUpperCase()}</div>
            <div style={{ ...typography.h3, color: colors.white, marginTop: 2 }}>{day.title}</div>
            <div style={{ ...typography.small, color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>{day.goal}</div>
            <div style={{ display: 'flex', flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm }}>
              <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.55)' }}>⏱ {day.estimatedMinutes} min</span>
              <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.55)' }}>+{day.xpReward} XP</span>
            </div>
          </div>
          <span style={{ fontSize: 28, marginLeft: spacing.sm }}>{statusIcon(status, day.emoji)}</span>
        </div>
      </button>
    </div>
  );
};
