import React from 'react';
import { colors, radius, spacing, typography } from '@/theme';

interface MascotProps {
  message?: string;
  emoji?: string;
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

export const Mascot: React.FC<MascotProps> = ({
  message,
  emoji = '🐺',
  size = 'md',
  style,
}) => {
  const sizeMap = { sm: 48, md: 72, lg: 110 };
  const fontMap = { sm: 28, md: 44, lg: 64 };
  const dim = sizeMap[size];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...style }}>
      <div
        className="anim-mascot"
        style={{
          width: dim, height: dim, borderRadius: dim / 2,
          backgroundColor: colors.cream,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: `3px solid ${colors.terracotta}`,
        }}
      >
        <span style={{ fontSize: fontMap[size] }}>{emoji}</span>
      </div>
      {message && (
        <div style={{
          marginTop: spacing.md,
          backgroundColor: colors.white,
          borderRadius: radius.lg,
          paddingLeft: spacing.lg, paddingRight: spacing.lg,
          paddingTop: spacing.md, paddingBottom: spacing.md,
          maxWidth: 320,
          border: `1px solid ${colors.sand}`,
        }}>
          <p style={{ ...typography.body, textAlign: 'center', color: colors.ink, margin: 0 }}>
            {message}
          </p>
        </div>
      )}
    </div>
  );
};
