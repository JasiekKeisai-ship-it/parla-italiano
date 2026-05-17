import React from 'react';
import { AudioButton } from './AudioButton';
import { JourneyDay } from '@/types';
import { colors, radius, shadow, spacing, typography } from '@/theme';

interface RecapCardProps {
  previousDay: JourneyDay;
}

export const RecapCard: React.FC<RecapCardProps> = ({ previousDay }) => {
  const cleanIt = (s: string) =>
    s.toLowerCase().replace(/[.,!?;:'"«»„"]/g, '').replace(/\s+/g, ' ').trim();
  const vocabSet = new Set(previousDay.vocabulary.map((v) => cleanIt(v.italian)));
  const recapVocab = previousDay.vocabulary.slice(0, 3);
  const recapPhrases = previousDay.phrases.filter((ph) => !vocabSet.has(cleanIt(ph.italian))).slice(0, 3);

  return (
    <div>
      <div className="anim-fadeInDown">
        <div style={{
          backgroundColor: colors.terracotta, borderRadius: radius.xl,
          padding: spacing.xl, ...shadow.card,
        }}>
          <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.5 }}>WCZORAJSZA LEKCJA</div>
          <div style={{ ...typography.h2, color: colors.white, marginTop: 6 }}>Dzień {previousDay.day}: {previousDay.title}</div>
          <div style={{ ...typography.small, color: 'rgba(255,255,255,0.95)', marginTop: spacing.sm, fontStyle: 'italic' }}>{previousDay.goal}</div>
        </div>
      </div>

      {recapVocab.length > 0 && (
        <div className="anim-fadeInDown" style={{ animationDelay: '80ms' }}>
          <div style={{ ...typography.eyebrow, color: colors.terracottaDark, marginTop: spacing.xl, marginBottom: spacing.sm }}>
            📝 Słówka z wczoraj
          </div>
          <div style={{ backgroundColor: colors.white, borderRadius: radius.lg, paddingLeft: spacing.lg, paddingRight: spacing.lg, ...shadow.soft }}>
            {recapVocab.map((v, i) => (
              <div key={v.id} style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center',
                paddingTop: spacing.md, paddingBottom: spacing.md,
                borderBottom: i < recapVocab.length - 1 ? `1px solid ${colors.sand}` : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ ...typography.body, color: colors.ink, fontWeight: '700' }}>{v.italian}</div>
                  <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2, fontStyle: 'italic' }}>{v.polish}</div>
                </div>
                <AudioButton text={v.italian} size="sm" />
              </div>
            ))}
          </div>
        </div>
      )}

      {recapPhrases.length > 0 && (
        <div className="anim-fadeInDown" style={{ animationDelay: '160ms' }}>
          <div style={{ ...typography.eyebrow, color: colors.terracottaDark, marginTop: spacing.xl, marginBottom: spacing.sm }}>
            💬 Kluczowe zwroty
          </div>
          <div style={{ backgroundColor: colors.white, borderRadius: radius.lg, paddingLeft: spacing.lg, paddingRight: spacing.lg, ...shadow.soft }}>
            {recapPhrases.map((p, i) => (
              <div key={i} style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center',
                paddingTop: spacing.md, paddingBottom: spacing.md,
                borderBottom: i < recapPhrases.length - 1 ? `1px solid ${colors.sand}` : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ ...typography.body, color: colors.ink, fontWeight: '700' }}>{p.italian}</div>
                  <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2, fontStyle: 'italic' }}>{p.polish}</div>
                </div>
                <AudioButton text={p.italian} size="sm" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="anim-fadeInDown" style={{ animationDelay: '240ms' }}>
        <div style={{ marginTop: spacing.xl, padding: spacing.lg, backgroundColor: colors.oliveLight, borderRadius: radius.md }}>
          <div style={{ ...typography.body, color: colors.oliveDark, textAlign: 'center', lineHeight: '22px', fontWeight: '600' }}>
            🌅 Świetnie, że tu wracasz. Dziś budujemy na tym co już wiesz.
          </div>
        </div>
      </div>
    </div>
  );
};
