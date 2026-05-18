import React from 'react';
import { cityPhotos } from '@/data/cityPhotos';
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
  photoUrl?: string;
}

export const IllustrationHero: React.FC<IllustrationHeroProps> = ({
  city = 'Roma', emoji, eyebrow, title, subtitle,
  height = 240, rounded = true, style, photoUrl,
}) => {
  const grad = cityGradients[city] ?? cityGradients.default;
  const resolvedPhoto = photoUrl ?? cityPhotos[city as string];

  return (
    <div style={{
      width: '100%', height, position: 'relative', overflow: 'hidden',
      borderRadius: rounded ? radius.xl : 0,
      background: `linear-gradient(160deg, ${grad[0]}, ${grad[1]})`,
      ...style,
    }}>
      {resolvedPhoto && (
        <img
          src={resolvedPhoto}
          alt={city}
          className="photo-hero-img"
          loading="lazy"
        />
      )}

      {/* dark gradient overlay — bottom heavy for text legibility */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.38) 50%, rgba(0,0,0,0.80) 100%)',
        zIndex: 1,
      }} />

      {emoji && (
        <div style={{
          position: 'absolute', top: spacing.xl, right: spacing.xl,
          width: 52, height: 52, borderRadius: 26,
          backgroundColor: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2,
          border: '1px solid rgba(255,255,255,0.25)',
        }}>
          <span style={{ fontSize: 28 }}>{emoji}</span>
        </div>
      )}

      <div style={{
        position: 'absolute', bottom: spacing.xl, left: spacing.xl, right: spacing.xl,
        zIndex: 2,
      }}>
        {eyebrow && (
          <div style={{
            ...typography.eyebrow,
            color: 'rgba(255,255,255,0.75)',
            marginBottom: spacing.xs,
            letterSpacing: 2,
          }}>
            {eyebrow}
          </div>
        )}
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 28,
          fontWeight: 800,
          lineHeight: '34px',
          color: colors.white,
          textShadow: '0 2px 8px rgba(0,0,0,0.4)',
        }}>
          {title}
        </div>
        {subtitle && (
          <div style={{
            ...typography.body,
            color: 'rgba(255,255,255,0.88)',
            marginTop: spacing.xs,
            textShadow: '0 1px 4px rgba(0,0,0,0.3)',
          }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
