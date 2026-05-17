import React from 'react';
import { colors, radius, spacing, typography } from '@/theme';

interface PillProps {
  label: string;
  bg?: string;
  fg?: string;
  style?: React.CSSProperties;
}

export const Pill: React.FC<PillProps> = ({
  label,
  bg = colors.terracottaLight,
  fg = colors.terracottaDark,
  style,
}) => (
  <div style={{
    paddingLeft: spacing.md,
    paddingRight: spacing.md,
    paddingTop: 4,
    paddingBottom: 4,
    borderRadius: radius.pill,
    display: 'inline-flex',
    backgroundColor: bg,
    ...style,
  }}>
    <span style={{ ...typography.tiny, fontWeight: '800', color: fg }}>{label}</span>
  </div>
);
