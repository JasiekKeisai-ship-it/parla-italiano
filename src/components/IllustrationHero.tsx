import React from 'react';
import { CityName, cityGradients, colors, IllustrationKey, radius, spacing, typography } from '@/theme';

interface IllustrationHeroProps {
  illustration?: IllustrationKey | null;
  city?: CityName;
  emoji?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  height?: number;
  rounded?: boolean;
  style?: React.CSSProperties;
}

export const IllustrationHero: React.FC<IllustrationHeroProps> = ({
  city = 'Roma', emoji, eyebrow, title, subtitle,
  height = 240, rounded = true, style,
}) => {
  const grad = cityGradients[city] ?? cityGradients.default;

  return (
    <div style={{
      width: '100%', height, position: 'relative', overflow: 'hidden',
      borderRadius: rounded ? radius.xl : 0,
      background: `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`,
      ...style,
    }}>
      {/* overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to bottom, transparent 30%, rgba(42,31,23,0.55) 70%, rgba(42,31,23,0.85) 100%)',
      }} />

      {emoji && (
        <div style={{
          position: 'absolute', top: spacing.xl, right: spacing.xl,
          width: 64, height: 64, borderRadius: 32,
          backgroundColor: 'rgba(255,255,255,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 36 }}>{emoji}</span>
        </div>
      )}

      <div style={{
        position: 'absolute', bottom: spacing.xl, left: spacing.xl, right: spacing.xl,
      }}>
        {eyebrow && (
          <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.85)', marginBottom: spacing.xs }}>
            {eyebrow}
          </div>
        )}
        <div style={{ ...typography.h1, color: colors.white, fontSize: 28, lineHeight: '32px' }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ ...typography.body, color: 'rgba(255,255,255,0.92)', marginTop: spacing.xs }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
