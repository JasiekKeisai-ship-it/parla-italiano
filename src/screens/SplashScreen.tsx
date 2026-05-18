import React from 'react';
import { splashPhoto } from '@/data/cityPhotos';
import { colors, spacing, typography } from '@/theme';

export const SplashScreen: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden', backgroundColor: '#050d05' }}>
    {/* Background photo */}
    <img
      src={splashPhoto}
      alt="Italia"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', animation: 'heroKenBurns 10s ease both' }}
    />
    {/* Overlay */}
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.88) 100%)' }} />

    {/* Flag bar top */}
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', height: 6, zIndex: 10 }}>
      <div style={{ flex: 1, background: colors.flagGreen, animation: 'flagSlideIn 0.6s ease both' }} />
      <div style={{ flex: 1, background: '#ffffff', animation: 'flagSlideIn 0.6s 0.1s ease both' }} />
      <div style={{ flex: 1, background: colors.flagRed, animation: 'flagSlideIn 0.6s 0.2s ease both' }} />
    </div>

    {/* Content */}
    <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: `0 ${spacing.xl}px` }}>
      <div className="anim-fadeIn" style={{ fontSize: 80, marginBottom: spacing.lg, filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.6))' }}>
        🇮🇹
      </div>
      <div className="anim-fadeIn delay-100" style={{ display: 'flex', gap: 8, marginBottom: spacing.xl }}>
        {[colors.flagGreen, '#ffffffbb', colors.flagRed].map((c) => (
          <div key={c} style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: c }} />
        ))}
      </div>
      <div className="anim-fadeIn delay-100" style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.55)', letterSpacing: 3, marginBottom: spacing.sm }}>
        30 GIORNI · DALL'ITALIANO
      </div>
      <div className="anim-fadeIn delay-200" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 56, fontWeight: 800, color: '#fff', textAlign: 'center', lineHeight: '62px', textShadow: '0 4px 32px rgba(0,0,0,0.6)', marginBottom: spacing.md }}>
        Parla<br />Italiano
      </div>
      <div className="anim-fadeIn delay-350" style={{ ...typography.body, color: 'rgba(255,255,255,0.6)', textAlign: 'center', maxWidth: 260 }}>
        Twoja włoska wakacyjna podróż
      </div>
    </div>

    {/* Flag bar bottom */}
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}>
      <div style={{ ...typography.tiny, color: 'rgba(255,255,255,0.3)', textAlign: 'center', padding: `${spacing.sm}px`, letterSpacing: 2 }}>
        CARICAMENTO...
      </div>
      <div style={{ display: 'flex', height: 5 }}>
        <div style={{ flex: 1, background: colors.flagGreen }} />
        <div style={{ flex: 1, background: '#ffffff' }} />
        <div style={{ flex: 1, background: colors.flagRed }} />
      </div>
    </div>
  </div>
);
