import React from 'react';
import { AudioButton } from './AudioButton';
import { Vocabulary } from '@/types';
import { colors, radius, shadow, spacing, typography } from '@/theme';

interface VocabCardProps {
  vocab: Vocabulary;
  marked: boolean;
  onToggleMark: () => void;
}

export const VocabCard: React.FC<VocabCardProps> = ({ vocab, marked, onToggleMark }) => (
  <div style={{
    backgroundColor: marked ? colors.ochreLight : colors.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    border: `2px solid ${marked ? colors.ochre : 'transparent'}`,
    ...shadow.soft,
  }}>
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <div style={{ flex: 1 }}>
        <div style={{ ...typography.h3, color: colors.terracottaDark }}>{vocab.italian}</div>
        <div style={{ ...typography.body, color: colors.inkSoft, marginTop: 2, fontStyle: 'italic' }}>{vocab.polish}</div>
        {vocab.example && (
          <div style={{ ...typography.tiny, color: colors.inkSoft, marginTop: spacing.sm }}>
            „{vocab.example}"{vocab.exampleTranslation ? ` — ${vocab.exampleTranslation}` : ''}
          </div>
        )}
      </div>
      <AudioButton text={vocab.italian} size="md" />
    </div>

    <button
      onClick={onToggleMark}
      style={{
        display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6,
        marginTop: spacing.md,
        paddingTop: spacing.sm, paddingBottom: spacing.sm,
        paddingLeft: spacing.md, paddingRight: spacing.md,
        borderRadius: radius.pill,
        backgroundColor: marked ? colors.ochre : colors.cream,
        border: `1px solid ${marked ? colors.ochreDark : colors.sand}`,
        cursor: 'pointer',
      }}
    >
      <span style={{ fontSize: 14 }}>{marked ? '⚠️' : '🃏'}</span>
      <span style={{ ...typography.small, color: marked ? colors.white : colors.inkSoft, fontWeight: marked ? '800' : '700' }}>
        {marked ? 'W fiszkach · trudne' : 'Oznacz jako trudne'}
      </span>
    </button>
  </div>
);
