import React from 'react';
import { colors, radius, spacing, typography } from '@/theme';

interface StreakBadgeProps {
  streak: number;
  xp: number;
}

export const StreakBadge: React.FC<StreakBadgeProps> = ({ streak, xp }) => (
  <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'row', gap: spacing.sm }}>
    <div style={{
      display: 'flex', flexDirection: 'row', alignItems: 'center',
      paddingLeft: spacing.md, paddingRight: spacing.md,
      paddingTop: 6, paddingBottom: 6,
      borderRadius: radius.pill,
      backgroundColor: colors.sangriaLight,
    }}>
      <span style={{ fontSize: 14, marginRight: 4 }}>🔥</span>
      <span style={{ ...typography.small, fontWeight: '800', color: colors.sangria }}>{streak}</span>
    </div>
    <div style={{
      display: 'flex', flexDirection: 'row', alignItems: 'center',
      paddingLeft: spacing.md, paddingRight: spacing.md,
      paddingTop: 6, paddingBottom: 6,
      borderRadius: radius.pill,
      backgroundColor: colors.ochreLight,
    }}>
      <span style={{ fontSize: 14, marginRight: 4 }}>⭐</span>
      <span style={{ ...typography.small, fontWeight: '800', color: colors.ochreDark }}>{xp}</span>
    </div>
  </div>
);
