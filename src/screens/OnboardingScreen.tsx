import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, IllustrationHero, ScreenContainer } from '@/components';
import { useUser } from '@/context/UserContext';
import { LearningGoal } from '@/types';
import { colors, radius, spacing, typography } from '@/theme';

const STEPS = ['welcome', 'name', 'goal'] as const;
type Step = (typeof STEPS)[number];

interface GoalOption { value: LearningGoal; emoji: string; title: string; desc: string; }

const GOALS: GoalOption[] = [
  { value: 'travel', emoji: '✈️', title: 'Podróże', desc: 'Idę do Włoch i chcę gadać' },
  { value: 'conversation', emoji: '☕', title: 'Rozmowa', desc: 'Z ludźmi w kawiarni, na ulicy' },
  { value: 'beginner', emoji: '🌱', title: 'Od zera', desc: 'Pierwszy raz uczę się włoskiego' },
  { value: 'work', emoji: '💼', title: 'Praca', desc: 'Współpraca z Włochami' },
  { value: 'culture', emoji: '🎭', title: 'Kultura', desc: 'Filmy, książki, opera' },
];

export const OnboardingScreen: React.FC = () => {
  const [step, setStep] = useState<Step>('welcome');
  const [name, setName] = useState('');
  const [goals, setGoals] = useState<LearningGoal[]>([]);
  const navigate = useNavigate();
  const { setName: saveName, setGoal: saveGoal, finishOnboarding } = useUser();

  const stepIdx = STEPS.indexOf(step);

  const next = async () => {
    const i = STEPS.indexOf(step);
    if (i < STEPS.length - 1) {
      setStep(STEPS[i + 1]);
    } else {
      await saveName(name.trim() || 'Studente');
      if (goals.length > 0) await saveGoal(goals[0]);
      await finishOnboarding();
      navigate('/placement-test', { replace: true });
    }
  };

  return (
    <ScreenContainer padded={false}>
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', marginTop: spacing.lg, marginBottom: spacing.sm, gap: 6 }}>
        {STEPS.map((_, i) => (
          <div key={i} style={{
            height: 8, borderRadius: 4,
            backgroundColor: i <= stepIdx ? colors.terracotta : colors.sand,
            width: i === stepIdx ? 28 : 8,
            transition: 'width 0.3s',
          }} />
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ paddingBottom: spacing.xxl }}>
          {step === 'welcome' && (
            <div className="anim-fadeIn">
              <IllustrationHero
                illustration="journal"
                city="Roma"
                emoji="🇮🇹"
                eyebrow="30 DNI · ITALIA"
                title="Mów po włosku za 30 dni"
                subtitle="Codziennie 10 minut, każdy dzień to nowa scena z Włoch"
                height={320}
              />
              <div style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg, marginTop: spacing.xl }}>
                <BulletRow emoji="☕" text="Pierwsza kawa w Rzymie" />
                <BulletRow emoji="🍝" text="Kolacja w Trattorii" />
                <BulletRow emoji="🛵" text="Taksówka w Amalfi" />
                <BulletRow emoji="🏨" text="Check-in we Florencji" />
                <BulletRow emoji="🎓" text="Pełna rozmowa po włosku" />
              </div>
            </div>
          )}

          {step === 'name' && (
            <div className="anim-slideInRight" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingLeft: spacing.xl, paddingRight: spacing.xl, paddingTop: spacing.xl }}>
              <span style={{ fontSize: 64, marginBottom: spacing.lg }}>👋</span>
              <div style={{ ...typography.h1, color: colors.ink, textAlign: 'center', marginBottom: spacing.sm }}>Come ti chiami?</div>
              <div style={{ ...typography.body, color: colors.inkSoft, textAlign: 'center' }}>Jak mam się do Ciebie zwracać?</div>
              <input
                style={{
                  width: '100%', backgroundColor: colors.white,
                  borderRadius: radius.lg,
                  padding: spacing.lg,
                  border: `2px solid ${colors.sand}`,
                  fontSize: 22, marginTop: spacing.xl,
                  color: colors.ink, textAlign: 'center', fontWeight: '600',
                  boxSizing: 'border-box',
                }}
                placeholder="Anna"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && next()}
              />
            </div>
          )}

          {step === 'goal' && (
            <div className="anim-fadeInUp" style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
              <span style={{ fontSize: 64, display: 'block', marginBottom: spacing.lg }}>🎯</span>
              <div style={{ ...typography.h1, color: colors.ink, marginBottom: spacing.sm }}>Po co uczysz się włoskiego?</div>
              <div style={{ ...typography.body, color: colors.inkSoft }}>Możesz wybrać maks. 2 cele</div>
              <div style={{ marginTop: spacing.xl, display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
                {GOALS.map((g) => {
                  const active = goals.includes(g.value);
                  const maxReached = !active && goals.length >= 2;
                  return (
                    <button
                      key={g.value}
                      onClick={() => {
                        if (maxReached) return;
                        setGoals((prev) => prev.includes(g.value) ? prev.filter((x) => x !== g.value) : [...prev, g.value]);
                      }}
                      style={{
                        display: 'flex', flexDirection: 'row', alignItems: 'center',
                        backgroundColor: active ? colors.terracottaLight : colors.white,
                        borderRadius: radius.lg,
                        padding: spacing.lg,
                        border: `2px solid ${active ? colors.terracotta : 'transparent'}`,
                        cursor: maxReached ? 'not-allowed' : 'pointer',
                        opacity: maxReached ? 0.45 : 1,
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: 28, marginRight: spacing.md }}>{g.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ ...typography.h3, color: colors.ink }}>{g.title}</div>
                        <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2 }}>{g.desc}</div>
                      </div>
                      {active && <span style={{ fontSize: 22, color: colors.terracotta, fontWeight: '800' }}>✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ padding: spacing.lg, backgroundColor: colors.paper, borderTop: `1px solid ${colors.sand}` }}>
        <Button
          label={step === 'goal' ? 'Sprawdźmy gdzie jesteś →' : 'Dalej'}
          onPress={next}
          disabled={(step === 'name' && !name.trim()) || (step === 'goal' && goals.length === 0)}
          size="lg"
        />
      </div>
    </ScreenContainer>
  );
};

const BulletRow: React.FC<{ emoji: string; text: string }> = ({ emoji, text }) => (
  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingTop: spacing.md, paddingBottom: spacing.md }}>
    <span style={{ fontSize: 24, marginRight: spacing.md, width: 32, textAlign: 'center' }}>{emoji}</span>
    <span style={{ ...typography.body, color: colors.ink, flex: 1 }}>{text}</span>
  </div>
);
