import React from 'react';
import { colors, radius, shadow, spacing, typography } from '@/theme';

interface HintToggleProps {
  active: boolean;
  onToggle: () => void;
  bottomOffset?: number;
}

export const HintToggle: React.FC<HintToggleProps> = ({ active, onToggle, bottomOffset = 24 }) => (
  <div
    className="anim-fadeIn"
    style={{ position: 'absolute', right: spacing.lg, bottom: bottomOffset, zIndex: 50 }}
  >
    <button
      onClick={onToggle}
      style={{
        display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6,
        backgroundColor: active ? colors.ochre : colors.white,
        borderRadius: radius.pill,
        paddingLeft: spacing.lg, paddingRight: spacing.lg,
        paddingTop: spacing.md, paddingBottom: spacing.md,
        border: `2px solid ${active ? colors.ochreDark : colors.ochre}`,
        cursor: 'pointer',
        ...shadow.card,
        transition: 'background-color 0.2s',
      }}
    >
      <span style={{ fontSize: 16 }}>💡</span>
      <span style={{ ...typography.small, color: active ? colors.white : colors.ochreDark, fontWeight: '800' }}>
        {active ? 'Ukryj' : 'Podpowiedz'}
      </span>
    </button>
  </div>
);
