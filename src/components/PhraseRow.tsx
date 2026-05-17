import React from 'react';
import { AudioButton } from './AudioButton';
import { colors, radius, shadow, spacing, typography } from '@/theme';

interface PhraseRowProps {
  italian: string;
  polish: string;
  context?: string;
  style?: React.CSSProperties;
}

export const PhraseRow: React.FC<PhraseRowProps> = ({ italian, polish, context, style }) => (
  <div style={{
    display: 'flex', flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    ...shadow.soft,
    ...style,
  }}>
    <div style={{ flex: 1 }}>
      <div style={{ ...typography.h3, color: colors.ink }}>{italian}</div>
      <div style={{ ...typography.body, color: colors.inkSoft, marginTop: 2, fontStyle: 'italic' }}>{polish}</div>
      {context && (
        <div style={{ ...typography.tiny, color: colors.terracotta, marginTop: 6, textTransform: 'uppercase' }}>
          {context}
        </div>
      )}
    </div>
    <AudioButton text={italian} size="md" />
  </div>
);
