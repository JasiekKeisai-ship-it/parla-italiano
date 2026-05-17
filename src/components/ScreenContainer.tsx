import React from 'react';
import { useNavigate } from 'react-router-dom';
import { colors, spacing, typography } from '@/theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  backButton?: boolean;
  style?: React.CSSProperties;
  background?: string;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children, scroll = false, padded = true, backButton = false,
  style, background = colors.paper,
}) => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', backgroundColor: background, position: 'relative',
    }}>
      {backButton && (
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex', alignSelf: 'flex-start',
            paddingLeft: spacing.lg, paddingRight: spacing.lg,
            paddingTop: spacing.md, paddingBottom: spacing.md,
            background: 'none', border: 'none', cursor: 'pointer',
            ...typography.body, color: colors.terracottaDark, fontWeight: '700',
          }}
        >
          ← Wróć
        </button>
      )}
      {scroll ? (
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          <div style={{
            padding: padded ? spacing.lg : undefined,
            ...style,
          }}>
            {children}
          </div>
        </div>
      ) : (
        <div style={{
          flex: 1,
          display: 'flex', flexDirection: 'column',
          padding: padded ? spacing.lg : undefined,
          overflow: 'hidden',
          ...style,
        }}>
          {children}
        </div>
      )}
    </div>
  );
};
