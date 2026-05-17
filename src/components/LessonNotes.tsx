import React from 'react';
import { AudioButton } from './AudioButton';
import { JourneyDay } from '@/types';
import { colors, radius, shadow, spacing, typography } from '@/theme';

interface LessonNotesProps {
  day: JourneyDay;
}

export const LessonNotes: React.FC<LessonNotesProps> = ({ day }) => {
  const cleanIt = (s: string) =>
    s.toLowerCase().replace(/[.,!?;:'"«»„"]/g, '').replace(/\s+/g, ' ').trim();
  const vocabSet = new Set(day.vocabulary.map((v) => cleanIt(v.italian)));
  const keyPhrases = day.phrases.slice(0, 5).filter((p) => !vocabSet.has(cleanIt(p.italian)));

  return (
    <div>
      <div className="anim-fadeInDown">
        <div style={{
          backgroundColor: colors.olive, borderRadius: radius.xl,
          padding: spacing.xl, textAlign: 'center', ...shadow.card,
        }}>
          <div style={{ fontSize: 32, marginBottom: spacing.sm }}>🎯</div>
          <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.5 }}>CO TERAZ UMIESZ</div>
          <div style={{ ...typography.h2, color: colors.white, textAlign: 'center', marginTop: spacing.sm }}>{day.goal}</div>
        </div>
      </div>

      <div className="anim-fadeInDown" style={{ animationDelay: '80ms' }}>
        <SectionHeader emoji="📝" title="Słówka z dnia" subtitle={`${day.vocabulary.length} słów do zapamiętania`} />
        <div style={{ backgroundColor: colors.white, borderRadius: radius.lg, paddingLeft: spacing.lg, paddingRight: spacing.lg, ...shadow.soft }}>
          {day.vocabulary.map((v, i) => (
            <div key={v.id} style={{
              display: 'flex', flexDirection: 'row', alignItems: 'center',
              paddingTop: spacing.md, paddingBottom: spacing.md,
              borderBottom: i < day.vocabulary.length - 1 ? `1px solid ${colors.sand}` : 'none',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ ...typography.body, color: colors.terracottaDark, fontWeight: '700' }}>{v.italian}</div>
                <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2 }}>{v.polish}</div>
              </div>
              <AudioButton text={v.italian} size="sm" />
            </div>
          ))}
        </div>
      </div>

      {keyPhrases.length > 0 && (
        <div className="anim-fadeInDown" style={{ animationDelay: '160ms' }}>
          <SectionHeader emoji="💬" title="Kluczowe zwroty" subtitle="Powtórz na głos — zapamiętasz lepiej" />
          <div style={{ backgroundColor: colors.white, borderRadius: radius.lg, paddingLeft: spacing.lg, paddingRight: spacing.lg, ...shadow.soft }}>
            {keyPhrases.map((p, i) => (
              <div key={i} style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center',
                paddingTop: spacing.md, paddingBottom: spacing.md,
                borderBottom: i < keyPhrases.length - 1 ? `1px solid ${colors.sand}` : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ ...typography.body, color: colors.ink, fontWeight: '600' }}>{p.italian}</div>
                  <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2, fontStyle: 'italic' }}>{p.polish}</div>
                </div>
                <AudioButton text={p.italian} size="sm" />
              </div>
            ))}
          </div>
        </div>
      )}

      {day.grammarTip && (
        <div className="anim-fadeInDown" style={{ animationDelay: '240ms' }}>
          <div style={{
            backgroundColor: colors.ochreLight,
            borderLeft: `4px solid ${colors.ochre}`,
            borderRadius: radius.md,
            padding: spacing.lg,
            marginTop: spacing.xl,
          }}>
            <div style={{ ...typography.eyebrow, color: colors.ochreDark, marginBottom: 4 }}>💡 ZAPAMIĘTAJ</div>
            <div style={{ ...typography.body, color: colors.ink, lineHeight: '22px' }}>{day.grammarTip}</div>
          </div>
        </div>
      )}

      <div className="anim-fadeInDown" style={{ animationDelay: '320ms' }}>
        <div style={{ marginTop: spacing.xl, padding: spacing.lg, backgroundColor: colors.cream, borderRadius: radius.md }}>
          <div style={{ ...typography.small, color: colors.inkSoft, textAlign: 'center', lineHeight: '20px' }}>
            ✨ Te notatki zostają z tobą — możesz wrócić do nich w każdej chwili z mapy podróży.
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ emoji: string; title: string; subtitle?: string }> = ({ emoji, title, subtitle }) => (
  <div style={{
    display: 'flex', flexDirection: 'row', alignItems: 'center',
    marginTop: spacing.xl, marginBottom: spacing.md, gap: spacing.sm,
  }}>
    <span style={{ fontSize: 24 }}>{emoji}</span>
    <div style={{ flex: 1 }}>
      <div style={{ ...typography.h3, color: colors.ink }}>{title}</div>
      {subtitle && <div style={{ ...typography.tiny, color: colors.inkSoft, marginTop: 2 }}>{subtitle}</div>}
    </div>
  </div>
);
