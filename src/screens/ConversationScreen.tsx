import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, ChatBubble, HintToggle, IllustrationHero, Mascot, ScreenContainer } from '@/components';
import { JOURNEY_DAYS } from '@/data/journeyDays';
import { evaluateAnswer } from '@/utils/ai';
import { shuffle } from '@/utils/helpers';
import { useUser } from '@/context/UserContext';
import { AIResponse, ConversationLine } from '@/types';
import { colors, radius, spacing, typography } from '@/theme';

export const ConversationScreen: React.FC = () => {
  const { conversationId } = useParams<{ conversationId: string }>();
  const navigate = useNavigate();
  const { addXp } = useUser();

  const dayMatch = JOURNEY_DAYS.find((d) => d.finalConversation.id === conversationId);
  const conversation = dayMatch?.finalConversation;
  const heroImage = dayMatch?.heroImage ?? conversation?.heroImage;
  const city = dayMatch?.city ?? conversation?.city;

  const [history, setHistory] = useState<{ line: ConversationLine; userText?: string; ai?: AIResponse }[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 80);
  };

  useEffect(() => {
    if (!conversation) return;
    if (stepIndex < conversation.lines.length) {
      const line = conversation.lines[stepIndex];
      if (line.speaker === 'npc') {
        const t = setTimeout(() => {
          setHistory((h) => [...h, { line }]);
          setStepIndex((i) => i + 1);
          scrollToBottom();
        }, 400);
        return () => clearTimeout(t);
      }
    }
  }, [stepIndex, conversation]);

  if (!conversation) {
    return (
      <ScreenContainer>
        <div style={{ ...typography.h2, color: colors.ink }}>Brak rozmowy.</div>
        <Button label="Wróć" onPress={() => navigate(-1)} style={{ marginTop: spacing.lg }} />
      </ScreenContainer>
    );
  }

  const current = conversation.lines[stepIndex];
  const finished = stepIndex >= conversation.lines.length;
  const shuffledOptions = React.useMemo(
    () => (current?.userOptions ? shuffle(current.userOptions) : null),
    [current?.id],
  );

  const onOption = async (opt: { italian: string; polish: string; correct: boolean }) => {
    if (!current) return;
    const ai: AIResponse = opt.correct
      ? { rating: 'correct', correctedAnswer: opt.italian, explanation: 'Naturalna i poprawna odpowiedź!', scoreDelta: 5 }
      : { rating: 'incorrect', correctedAnswer: '—', explanation: 'To zdanie nie pasuje do kontekstu.', scoreDelta: 0 };
    setHistory((h) => [...h, { line: current, userText: opt.italian, ai }]);
    if (ai.scoreDelta > 0) await addXp(ai.scoreDelta);
    if (opt.correct) setStepIndex((i) => i + 1);
    scrollToBottom();
  };

  const onSend = async () => {
    if (!current?.expectedAnswer || !typed.trim()) return;
    setEvaluating(true);
    const ai = await evaluateAnswer(typed, current.expectedAnswer);
    setEvaluating(false);
    setHistory((h) => [...h, { line: current, userText: typed, ai }]);
    setTyped('');
    if (ai.scoreDelta > 0) await addXp(ai.scoreDelta);
    if (ai.rating !== 'incorrect') setStepIndex((i) => i + 1);
    scrollToBottom();
  };

  return (
    <ScreenContainer padded={false}>
      <div style={{
        display: 'flex', flexDirection: 'row', alignItems: 'center',
        paddingLeft: spacing.lg, paddingRight: spacing.lg,
        paddingTop: spacing.md, paddingBottom: spacing.md,
        borderBottom: `1px solid ${colors.sand}`,
        backgroundColor: colors.white,
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', marginRight: spacing.sm, fontSize: 24, color: colors.ink }}
        >
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ ...typography.h3, color: colors.ink }}>{conversation.title}</div>
          <div style={{ ...typography.tiny, color: colors.inkSoft, marginTop: 2 }}>{conversation.scenario}</div>
        </div>
        <span style={{ fontSize: 24 }}>{conversation.emoji}</span>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', paddingTop: spacing.lg, paddingBottom: spacing.lg }}>
          <div style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg }}>
            <IllustrationHero
              illustration={heroImage}
              city={city}
              emoji={conversation.emoji}
              eyebrow="SCENA"
              title={conversation.title}
              height={140}
            />
          </div>

          {history.map((h, i) => (
            <div key={i}>
              <ChatBubble
                speaker={h.line.speaker === 'user' ? 'user' : 'npc'}
                italian={h.userText ?? h.line.italian}
                polish={h.userText ? undefined : h.line.polish}
                index={i}
                hideTranslation={!showHints}
              />
              {h.ai && <AiHint ai={h.ai} />}
            </div>
          ))}

          {finished && (
            <div className="anim-fadeInUp" style={{ padding: spacing.xl, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Mascot emoji="🎉" message="Rozmowa zakończona! Bravissimo." />
              <Button label="Wróć" onPress={() => navigate(-1)} style={{ marginTop: spacing.lg }} />
            </div>
          )}
        </div>

        {!finished && current?.speaker === 'user' && (
          <div className="anim-fadeInUp" style={{
            padding: spacing.lg,
            backgroundColor: colors.white,
            borderTop: `1px solid ${colors.sand}`,
            display: 'flex', flexDirection: 'column', gap: spacing.sm,
          }}>
            {current.userOptions && shuffledOptions ? (
              <>
                {showHints && <div style={{ ...typography.eyebrow, color: colors.inkSoft }}>{current.polish}</div>}
                {shuffledOptions.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => onOption(opt)}
                    style={{
                      backgroundColor: colors.cream,
                      borderRadius: radius.lg,
                      padding: spacing.lg,
                      border: `1px solid ${colors.sand}`,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ ...typography.body, color: colors.ink, fontWeight: '700' }}>{opt.italian}</div>
                    {showHints && <div style={{ ...typography.tiny, color: colors.inkSoft, marginTop: 2, fontStyle: 'italic' }}>{opt.polish}</div>}
                  </button>
                ))}
              </>
            ) : (
              <>
                {showHints && <div style={{ ...typography.eyebrow, color: colors.inkSoft }}>{current.polish}</div>}
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <input
                    style={{
                      flex: 1,
                      backgroundColor: colors.paper,
                      borderRadius: radius.lg,
                      border: `1px solid ${colors.sand}`,
                      paddingLeft: spacing.lg, paddingRight: spacing.lg,
                      paddingTop: spacing.md, paddingBottom: spacing.md,
                      fontSize: 16,
                      color: colors.ink,
                    }}
                    placeholder="Napisz po włosku..."
                    value={typed}
                    onChange={(e) => setTyped(e.target.value)}
                    autoCapitalize="off"
                    autoCorrect="off"
                    onKeyDown={(e) => { if (e.key === 'Enter' && !evaluating) onSend(); }}
                  />
                  <Button
                    label={evaluating ? '…' : '↑'}
                    onPress={onSend}
                    disabled={!typed.trim() || evaluating}
                    fullWidth={false}
                    size="md"
                  />
                </div>
              </>
            )}
          </div>
        )}

        {!finished && (
          <HintToggle
            active={showHints}
            onToggle={() => setShowHints((v) => !v)}
            bottomOffset={current?.speaker === 'user' ? 180 : 32}
          />
        )}
      </div>
    </ScreenContainer>
  );
};

const AiHint: React.FC<{ ai: AIResponse }> = ({ ai }) => {
  const bg =
    ai.rating === 'correct' ? colors.oliveLight :
    ai.rating === 'almost' ? colors.ochreLight :
    colors.sangriaLight;
  const fg =
    ai.rating === 'correct' ? colors.oliveDark :
    ai.rating === 'almost' ? colors.ochreDark :
    colors.sangria;
  return (
    <div className="anim-fadeIn" style={{
      marginLeft: spacing.xl, marginRight: spacing.xl,
      marginTop: spacing.sm, marginBottom: spacing.sm,
      padding: spacing.md, borderRadius: radius.md,
      backgroundColor: bg,
    }}>
      <div style={{ ...typography.small, fontWeight: '800', color: fg }}>
        {ai.rating === 'correct' ? '✅ Brawo!' : ai.rating === 'almost' ? '🤏 Prawie' : '🤔 Spróbuj inaczej'}
      </div>
      <div style={{ ...typography.small, color: colors.ink, marginTop: 4 }}>{ai.explanation}</div>
      {ai.rating !== 'correct' && ai.correctedAnswer !== '—' && (
        <div style={{ ...typography.small, color: colors.ink, marginTop: 4, fontStyle: 'italic' }}>
          Poprawnie: <strong>{ai.correctedAnswer}</strong>
        </div>
      )}
    </div>
  );
};
