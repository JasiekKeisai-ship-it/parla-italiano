import React from 'react';
import { colors, spacing, typography } from '@/theme';

export const SplashScreen: React.FC = () => (
  <div style={{
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    height: '100%',
    background: `linear-gradient(135deg, ${colors.cream}, ${colors.terracottaLight}, ${colors.ochreLight})`,
    paddingLeft: spacing.xl, paddingRight: spacing.xl,
  }}>
    <div className="anim-fadeIn">
      <div className="anim-splash" style={{ fontSize: 110, textAlign: 'center', marginBottom: spacing.xl }}>
        🇮🇹
      </div>
    </div>
    <div className="anim-fadeIn delay-200" style={{ ...typography.eyebrow, color: colors.terracottaDark, marginBottom: spacing.sm }}>
      30 GIORNI
    </div>
    <div className="anim-fadeIn delay-300" style={{ ...typography.display, color: colors.ink, fontSize: 44, textAlign: 'center' }}>
      Parla Italiano
    </div>
    <div className="anim-fadeIn delay-500" style={{ ...typography.body, color: colors.inkSoft, textAlign: 'center', marginTop: spacing.lg }}>
      Twoja włoska wakacyjna podróż<br />od „Buongiorno" do swobodnej rozmowy
    </div>
  </div>
);
