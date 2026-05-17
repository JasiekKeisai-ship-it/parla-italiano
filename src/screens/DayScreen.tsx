import React, { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AudioButton, Button, ChatBubble, Confetti, HintToggle, IllustrationHero,
  LessonNotes, Mascot, PhraseRow, Pill, ProgressBar, RecapCard,
  ScreenContainer, VocabCard,
} from '@/components';
import { getDayByNumber } from '@/data/journeyDays';
import { useUser } from '@/context/UserContext';
import { evaluateAnswer } from '@/utils/ai';
import { looseEqual, shuffle, stripDiacritics } from '@/utils/helpers';
import { AIResponse, Exercise } from '@/types';
import { colors, radius, shadow, spacing, typography } from '@/theme';

type Stage = 'recap' | 'intro' | 'listen' | 'phrases' | 'practice' | 'conversation' | 'notes' | 'done';

export const DayScreen: React.FC = () => {
  const { dayNumber } = useParams<{ dayNumber: string }>();
  const navigate = useNavigate();
  const day = getDayByNumber(parseInt(dayNumber!));
  const previousDay = day ? getDayByNumber(day.day - 1) : undefined;
  const { user, completeDay, addXp, addReviewWord, removeReviewWord, isReviewWord } = useUser();
  const showRecap = !!previousDay && user.completedDays.includes(previousDay.day);

  const [stage, setStage] = useState<Stage>(showRecap ? 'recap' : 'intro');
  const [exIdx, setExIdx] = useState(0);
  const [convoIdx, setConvoIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; expected: string } | null>(null);
  const [reorderTokens, setReorderTokens] = useState<string[]>([]);
  const [reorderPicked, setReorderPicked] = useState<string[]>([]);
  const [aiFeedback, setAiFeedback] = useState<AIResponse | null>(null);
  const [convoHistory, setConvoHistory] = useState<{ italian: string; polish: string; speaker: 'npc' | 'user' }[]>([]);
  const [showHints, setShowHints] = useState(false);
  const [convoStepIndex, setConvoStepIndex] = useState(0);
  const [showLetterHint, setShowLetterHint] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!day) {
    return <ScreenContainer><div>Dzień nie znaleziony.</div></ScreenContainer>;
  }

  const baseStages: Stage[] = ['intro', 'listen', 'phrases', 'practice', 'conversation', 'notes', 'done'];
  const stages: Stage[] = showRecap ? ['recap', ...baseStages] : baseStages;
  const stageIdx = stages.indexOf(stage);
  const totalStages = stages.length - 1;

  const currentEx: Exercise | undefined = day.practice[exIdx];
  const startEx = (i: number) => {
    setExIdx(i);
    setAnswer(''); setSelected(null); setFeedback(null); setShowLetterHint(false);
    const ex = day.practice[i];
    if (ex?.type === 'word_order') {
      setReorderTokens(shuffle(ex.words ?? ex.correctAnswer.split(/\s+/)));
      setReorderPicked([]);
    }
  };
  const checkPractice = () => {
    if (!currentEx) return;
    let ua = '';
    if (currentEx.type === 'multiple_choice') ua = selected ?? '';
    else if (currentEx.type === 'word_order') ua = reorderPicked.join(' ');
    else ua = answer.trim();
    setFeedback({ ok: looseEqual(ua, currentEx.correctAnswer), expected: currentEx.correctAnswer });
  };
  const nextPractice = () => {
    setFeedback(null);
    if (exIdx + 1 < day.practice.length) startEx(exIdx + 1);
    else {
      setStage('conversation');
      setConvoIdx(0);
      setConvoHistory([]);
    }
  };

  const allConversations = [day.finalConversation, ...(day.bonusConversations ?? [])];
  const convo = allConversations[convoStepIndex] ?? day.finalConversation;
  const isLastConversation = convoStepIndex >= allConversations.length - 1;

  React.useEffect(() => {
    if (stage !== 'conversation') return;
    const line = convo.lines[convoIdx];
    if (line && line.speaker === 'npc') {
      const t = setTimeout(() => {
        setConvoHistory((h) => [...h, { speaker: 'npc', italian: line.italian, polish: line.polish }]);
        setConvoIdx((i) => i + 1);
      }, 350);
      return () => clearTimeout(t);
    }
  }, [stage, convoIdx, convoStepIndex]);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [convoHistory, aiFeedback]);

  React.useEffect(() => {
    if (stage === 'conversation' && convoIdx >= convo.lines.length && convo.lines.length > 0) {
      const t = setTimeout(async () => {
        if (!isLastConversation) {
          setConvoStepIndex((i) => i + 1);
          setConvoIdx(0);
          setConvoHistory([]);
        } else {
          await completeDay(day.day);
          setStage('notes');
        }
      }, 800);
      return () => clearTimeout(t);
    }
  }, [stage, convoIdx, convoStepIndex]);

  const currentConvo = convo.lines[convoIdx];

  const onConvoOption = async (opt: { italian: string; polish: string; correct: boolean }) => {
    if (!currentConvo) return;
    setConvoHistory((h) => [...h, { speaker: 'user', italian: opt.italian, polish: opt.polish }]);
    if (opt.correct) {
      await addXp(5);
      setAiFeedback({ rating: 'correct', correctedAnswer: opt.italian, explanation: 'Naturalna i poprawna odpowiedź!', scoreDelta: 5 });
      setTimeout(() => { setAiFeedback(null); setConvoIdx((i) => i + 1); }, 1300);
    } else {
      setAiFeedback({ rating: 'incorrect', correctedAnswer: '—', explanation: 'To zdanie nie pasuje do kontekstu. Spróbuj inną opcję.', scoreDelta: 0 });
      setTimeout(() => setAiFeedback(null), 1500);
    }
  };

  const onConvoType = async (text: string) => {
    if (!currentConvo?.expectedAnswer) return;
    const ai = await evaluateAnswer(text, currentConvo.expectedAnswer);
    setConvoHistory((h) => [...h, { speaker: 'user', italian: text, polish: '' }]);
    setAiFeedback(ai);
    if (ai.scoreDelta > 0) await addXp(ai.scoreDelta);
    if (ai.rating !== 'incorrect') {
      setTimeout(() => { setAiFeedback(null); setConvoIdx((i) => i + 1); }, 1700);
    } else {
      setTimeout(() => setAiFeedback(null), 2000);
    }
  };

  return (
    <ScreenContainer padded={false}>
      <div style={{ padding: spacing.lg, paddingBottom: spacing.sm }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <button
            onClick={() => navigate(-1)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: `0 ${spacing.sm}px` }}
          >
            <span style={{ fontSize: 22, color: colors.inkSoft }}>✕</span>
          </button>
          <div style={{ flex: 1, marginLeft: spacing.md, marginRight: spacing.md }}>
            <ProgressBar value={stageIdx / totalStages} />
          </div>
          <span style={{ ...typography.small, color: colors.terracottaDark, fontWeight: '700' }}>+{day.xpReward} XP</span>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {stage === 'recap' && previousDay && (
          <div className="anim-fadeIn" style={{ flex: 1, overflowY: 'auto', padding: spacing.lg, paddingBottom: spacing.xxl }}>
            <Pill label="POWTÓRKA" bg={colors.terracottaLight} fg={colors.terracottaDark} />
            <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.sm, marginBottom: spacing.lg }}>Zanim zaczniemy…</div>
            <RecapCard previousDay={previousDay} />
            <Button label="Zaczynamy dzisiejszą lekcję ▶" onPress={() => setStage('intro')} size="lg" style={{ marginTop: spacing.xl }} />
            <button onClick={() => setStage('intro')} style={{ display: 'block', margin: `${spacing.md}px auto`, background: 'none', border: 'none', cursor: 'pointer' }}>
              <span style={{ ...typography.small, color: colors.inkSoft }}>pomiń powtórkę</span>
            </button>
          </div>
        )}

        {stage === 'intro' && (
          <div className="anim-fadeIn" style={{ flex: 1, overflowY: 'auto', padding: spacing.lg, paddingBottom: spacing.xxl }}>
            <IllustrationHero
              illustration={day.heroImage}
              city={day.city}
              emoji={day.emoji}
              eyebrow={`${day.city.toUpperCase()} · DZIEŃ ${day.day}`}
              title={day.title}
              subtitle={day.goal}
              height={260}
            />
            {day.grammarTip && (
              <div style={{
                backgroundColor: colors.ochreLight,
                borderLeft: `4px solid ${colors.ochre}`,
                borderRadius: radius.md,
                padding: spacing.lg,
                marginTop: spacing.lg,
              }}>
                <div style={{ ...typography.eyebrow, color: colors.ochreDark, marginBottom: 6 }}>💡 WSKAZÓWKA</div>
                <div style={{ ...typography.body, color: colors.ink, lineHeight: '23px' }}>{day.grammarTip}</div>
              </div>
            )}
            <Button label="Zaczynamy ▶" onPress={() => setStage('listen')} size="lg" style={{ marginTop: spacing.xl }} />
          </div>
        )}

        {stage === 'listen' && (
          <div className="anim-slideInRight" style={{ flex: 1, overflowY: 'auto', padding: spacing.lg, paddingBottom: spacing.xxl }}>
            <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>POSŁUCHAJ</div>
            <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.sm, marginBottom: spacing.sm }}>Mini dialog</div>
            <div style={{ ...typography.body, color: colors.inkSoft }}>Najpierw posłuchaj — kliknij głośnik przy każdej linijce.</div>
            <div style={{ marginTop: spacing.lg }}>
              {day.miniDialog.map((line, i) => (
                <ChatBubble key={line.id} speaker={line.speaker} italian={line.italian} polish={line.polish} index={i} />
              ))}
            </div>
            <Button label="Dalej · słownictwo" onPress={() => setStage('phrases')} size="lg" style={{ marginTop: spacing.xl }} />
          </div>
        )}

        {stage === 'phrases' && (
          <div className="anim-slideInRight" style={{ flex: 1, overflowY: 'auto', padding: spacing.lg, paddingBottom: spacing.xxl }}>
            <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>SŁÓWKA</div>
            <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.sm, marginBottom: spacing.sm }}>Słówka dnia</div>
            <div style={{ ...typography.body, color: colors.inkSoft }}>
              Posłuchaj i powtórz. Trudne słówko? Kliknij <strong>„Oznacz jako trudne"</strong> — wpadnie do twoich fiszek.
            </div>
            <div style={{ marginTop: spacing.lg }}>
              {day.vocabulary.map((v) => {
                const marked = isReviewWord(v.id);
                return (
                  <VocabCard
                    key={v.id}
                    vocab={v}
                    marked={marked}
                    onToggleMark={() => marked ? removeReviewWord(v.id) : addReviewWord(v)}
                  />
                );
              })}
            </div>
            {(() => {
              const cleanIt = (s: string) =>
                s.toLowerCase().replace(/[.,!?;:'"«»„"]/g, '').replace(/\s+/g, ' ').trim();
              const vocabSet = new Set(day.vocabulary.map((v) => cleanIt(v.italian)));
              const uniquePhrases = day.phrases.filter((p) => !vocabSet.has(cleanIt(p.italian)));
              if (uniquePhrases.length === 0) return null;
              return (
                <>
                  <div style={{ ...typography.eyebrow, color: colors.terracottaDark, marginTop: spacing.xxl }}>ZWROTY</div>
                  <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.sm, marginBottom: spacing.sm }}>Pełne zdania</div>
                  <div style={{ ...typography.body, color: colors.inkSoft }}>Włoski uczy się ustami, nie oczami.</div>
                  <div style={{ marginTop: spacing.lg }}>
                    {uniquePhrases.map((ph, i) => (
                      <PhraseRow key={i} italian={ph.italian} polish={ph.polish} context={ph.context} />
                    ))}
                  </div>
                </>
              );
            })()}
            <Button
              label="Sprawdźmy się ✏️"
              onPress={() => { setStage('practice'); startEx(0); }}
              size="lg"
              style={{ marginTop: spacing.xl }}
            />
          </div>
        )}

        {stage === 'practice' && currentEx && (
          <div
            className="anim-slideInRight"
            key={currentEx.id}
            style={{ flex: 1, overflowY: 'auto', padding: spacing.lg, paddingBottom: spacing.xxl }}
          >
            <div style={{ ...typography.eyebrow, color: colors.terracottaDark }}>
              ĆWICZENIE {exIdx + 1}/{day.practice.length}
            </div>
            <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.sm, marginBottom: spacing.sm }}>
              {currentEx.prompt}
            </div>

            {currentEx.type === 'multiple_choice' && currentEx.options && (
              <div style={{ marginTop: spacing.lg, display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
                {currentEx.options.map((o) => {
                  const isActive = selected === o;
                  const isOk = !!feedback && o === currentEx.correctAnswer;
                  const isBad = !!feedback && selected === o && o !== currentEx.correctAnswer;
                  return (
                    <button
                      key={o}
                      onClick={() => !feedback && setSelected(o)}
                      style={{
                        backgroundColor: isOk ? colors.oliveLight : isBad ? colors.sangriaLight : isActive ? colors.terracottaLight : colors.white,
                        borderRadius: radius.lg,
                        padding: spacing.lg,
                        border: `2px solid ${isOk ? colors.olive : isBad ? colors.sangria : isActive ? colors.terracotta : colors.sand}`,
                        cursor: feedback ? 'default' : 'pointer',
                        textAlign: 'left',
                        ...shadow.soft,
                      }}
                    >
                      <span style={{ ...typography.body, color: colors.ink }}>{o}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {(currentEx.type === 'translation' || currentEx.type === 'fill_blank' || currentEx.type === 'open_answer') && (
              <div style={{ marginTop: spacing.lg }}>
                <input
                  style={{
                    width: '100%',
                    backgroundColor: colors.white,
                    borderRadius: radius.lg,
                    border: `2px solid ${colors.sand}`,
                    padding: spacing.lg,
                    fontSize: 16,
                    color: colors.ink,
                    boxSizing: 'border-box',
                  }}
                  placeholder="Twoja odpowiedź..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  disabled={!!feedback}
                  autoCapitalize="off"
                  autoCorrect="off"
                  onKeyDown={(e) => { if (e.key === 'Enter' && !feedback) checkPractice(); }}
                />
                {currentEx.hint && (
                  <div style={{ ...typography.small, color: colors.inkSoft, marginTop: spacing.sm, fontStyle: 'italic' }}>
                    💡 {currentEx.hint}
                  </div>
                )}
                {!feedback && (
                  showLetterHint ? (
                    <div style={{ ...typography.small, color: colors.ochreDark, marginTop: spacing.sm, fontStyle: 'italic' }}>
                      Podpowiedź:{' '}
                      <strong>{(() => {
                        const a = currentEx.correctAnswer;
                        const n = a.length > 4 ? 3 : a.length === 4 ? 2 : 1;
                        return a.slice(0, n) + '…';
                      })()}</strong>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowLetterHint(true)}
                      style={{
                        marginTop: spacing.sm,
                        padding: `${spacing.xs}px ${spacing.md}px`,
                        borderRadius: radius.pill,
                        backgroundColor: colors.ochreLight,
                        border: `1px solid ${colors.ochre}`,
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ ...typography.small, color: colors.ochreDark, fontWeight: '700' }}>💡 Podpowiedz</span>
                    </button>
                  )
                )}
              </div>
            )}

            {currentEx.type === 'word_order' && (
              <div style={{ marginTop: spacing.lg }}>
                <div style={{
                  minHeight: 64,
                  backgroundColor: colors.white,
                  borderRadius: radius.lg,
                  border: `2px dashed ${colors.sand}`,
                  padding: spacing.md,
                  display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center',
                }}>
                  {reorderPicked.length === 0 ? (
                    <span style={{ ...typography.small, color: colors.inkLight }}>Kliknij słowa w kolejności…</span>
                  ) : (
                    reorderPicked.map((w, i) => (
                      <button
                        key={`p-${i}`}
                        onClick={() => {
                          if (feedback) return;
                          const next = [...reorderPicked];
                          const removed = next.splice(i, 1)[0];
                          setReorderPicked(next);
                          setReorderTokens([...reorderTokens, removed]);
                        }}
                        style={{
                          paddingLeft: spacing.lg, paddingRight: spacing.lg,
                          paddingTop: spacing.sm, paddingBottom: spacing.sm,
                          backgroundColor: colors.terracotta, borderRadius: radius.pill,
                          border: 'none', cursor: 'pointer',
                        }}
                      >
                        <span style={{ ...typography.body, color: colors.white, fontWeight: '700' }}>{w}</span>
                      </button>
                    ))
                  )}
                </div>
                <div style={{ marginTop: spacing.md, display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {reorderTokens.map((w, i) => (
                    <button
                      key={`t-${i}-${w}`}
                      onClick={() => {
                        if (feedback) return;
                        const next = [...reorderTokens];
                        next.splice(i, 1);
                        setReorderTokens(next);
                        setReorderPicked([...reorderPicked, w]);
                      }}
                      style={{
                        paddingLeft: spacing.lg, paddingRight: spacing.lg,
                        paddingTop: spacing.sm, paddingBottom: spacing.sm,
                        backgroundColor: colors.terracottaLight, borderRadius: radius.pill,
                        border: 'none', cursor: 'pointer',
                      }}
                    >
                      <span style={{ ...typography.body, color: colors.terracottaDark, fontWeight: '700' }}>{w}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {feedback && (() => {
              const norm = (s: string) =>
                stripDiacritics(s.toLowerCase().trim().replace(/[.,!?;:'"]/g, ''));
              const exp = norm(feedback.expected);
              const feedbackVocab = day.vocabulary.find((v) => {
                const it = norm(v.italian);
                const pl = norm(v.polish);
                return exp === it || exp === pl || exp.includes(it) || (it.length > 2 && it.includes(exp));
              });
              const feedbackMarked = feedbackVocab ? isReviewWord(feedbackVocab.id) : false;
              return (
                <div className="anim-fadeInUp">
                  <div style={{
                    marginTop: spacing.lg, padding: spacing.lg, borderRadius: radius.lg,
                    backgroundColor: feedback.ok ? colors.oliveLight : colors.sangriaLight,
                  }}>
                    <div style={{ ...typography.h3, color: feedback.ok ? colors.olive : colors.sangria }}>
                      {feedback.ok ? '🎉 Bravo!' : '🤏 Nie tym razem'}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm, gap: spacing.sm }}>
                      <span style={{ ...typography.body, color: colors.ink }}>
                        Poprawnie: <strong>{feedback.expected}</strong>
                      </span>
                      <AudioButton text={feedback.expected} size="sm" />
                    </div>
                  </div>
                  {feedbackVocab && (
                    <button
                      onClick={() => feedbackMarked ? removeReviewWord(feedbackVocab.id) : addReviewWord(feedbackVocab)}
                      style={{
                        marginTop: spacing.sm,
                        padding: `${spacing.sm}px ${spacing.md}px`,
                        borderRadius: radius.pill,
                        backgroundColor: feedbackMarked ? colors.ochre : colors.cream,
                        border: `1px solid ${feedbackMarked ? colors.ochreDark : colors.sand}`,
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ ...typography.small, color: feedbackMarked ? colors.white : colors.inkSoft, fontWeight: '700' }}>
                        {feedbackMarked ? '⚠️  W fiszkach · trudne' : '🃏  Oznacz jako trudne'}
                      </span>
                    </button>
                  )}
                </div>
              );
            })()}

            {!feedback ? (
              <Button label="Sprawdź" onPress={checkPractice} size="lg" style={{ marginTop: spacing.xl }} />
            ) : (
              <Button
                label={exIdx + 1 < day.practice.length ? 'Następne' : 'Czas na rozmowę 💬'}
                onPress={nextPractice}
                variant="success"
                size="lg"
                style={{ marginTop: spacing.xl }}
              />
            )}
          </div>
        )}

        {stage === 'conversation' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            <div style={{ paddingLeft: spacing.lg, paddingRight: spacing.lg, paddingTop: spacing.md }}>
              <Pill
                label={allConversations.length > 1
                  ? `ROZMOWA ${convoStepIndex + 1}/${allConversations.length}`
                  : 'ROZMOWA · ZAKOŃCZENIE DNIA'}
                bg={colors.terracottaLight}
                fg={colors.terracottaDark}
              />
              <div style={{ ...typography.h2, color: colors.ink, marginTop: spacing.sm }}>{convo.title}</div>
              <div style={{ ...typography.small, color: colors.inkSoft }}>{convo.scenario}</div>
            </div>

            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', marginTop: spacing.md }}>
              {convoHistory.map((h, i) => (
                <ChatBubble
                  key={i}
                  speaker={h.speaker}
                  italian={h.italian}
                  polish={h.polish || undefined}
                  index={i}
                  showAudio={h.speaker === 'npc'}
                  hideTranslation={!showHints}
                />
              ))}
              {aiFeedback && (
                <div className="anim-fadeIn" style={{
                  marginLeft: spacing.xl, marginRight: spacing.xl,
                  marginTop: spacing.sm, marginBottom: spacing.sm,
                  padding: spacing.md, borderRadius: radius.md,
                  backgroundColor: aiFeedback.rating === 'correct' ? colors.oliveLight
                    : aiFeedback.rating === 'almost' ? colors.ochreLight
                    : colors.sangriaLight,
                }}>
                  <div style={{
                    ...typography.small, fontWeight: '800',
                    color: aiFeedback.rating === 'correct' ? colors.oliveDark
                      : aiFeedback.rating === 'almost' ? colors.ochreDark
                      : colors.sangria,
                  }}>
                    {aiFeedback.rating === 'correct' ? '✅ Brawo!' : aiFeedback.rating === 'almost' ? '🤏 Prawie' : '🤔 Spróbuj inaczej'}
                  </div>
                  <div style={{ ...typography.small, color: colors.ink, marginTop: 4 }}>{aiFeedback.explanation}</div>
                </div>
              )}
            </div>

            {currentConvo?.speaker === 'user' && (
              <UserInput
                line={currentConvo}
                onOption={onConvoOption}
                onType={onConvoType}
                showHints={showHints}
              />
            )}

            <HintToggle
              active={showHints}
              onToggle={() => setShowHints((v) => !v)}
              bottomOffset={currentConvo?.speaker === 'user' ? 200 : 32}
            />
          </div>
        )}

        {stage === 'notes' && (
          <div className="anim-fadeIn" style={{ flex: 1, overflowY: 'auto', padding: spacing.lg, paddingBottom: spacing.xxl }}>
            <Pill label={`NOTATKI · DZIEŃ ${day.day}`} bg={colors.oliveLight} fg={colors.oliveDark} />
            <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.sm, marginBottom: spacing.xs }}>
              Twoje notatki z lekcji
            </div>
            <div style={{ ...typography.body, color: colors.inkSoft, marginBottom: spacing.lg }}>
              Przeczytaj raz spokojnie — zapisze się w pamięci długoterminowej.
            </div>
            <LessonNotes day={day} />
            <Button
              label="Świetnie, dalej 🎉"
              onPress={() => setStage('done')}
              variant="success"
              size="lg"
              style={{ marginTop: spacing.xxl }}
            />
          </div>
        )}

        {stage === 'done' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: spacing.xl }}>
            <Confetti count={50} />
            <Mascot size="lg" emoji="🎉" message={`Dzień ${day.day} zaliczony!\n+${day.xpReward} XP`} />
            <div style={{ ...typography.h1, color: colors.ink, marginTop: spacing.xl, textAlign: 'center' }}>Bravissimo!</div>
            <div style={{ ...typography.body, color: colors.inkSoft, marginTop: spacing.sm, textAlign: 'center' }}>
              Następny dzień jest już odblokowany.
            </div>
            <Button
              label="Wróć do podróży"
              onPress={() => navigate(-1)}
              size="lg"
              style={{ marginTop: spacing.xl, alignSelf: 'stretch' }}
            />
          </div>
        )}
      </div>
    </ScreenContainer>
  );
};

const UserInput: React.FC<{
  line: any;
  onOption: (o: { italian: string; polish: string; correct: boolean }) => void;
  onType: (text: string) => void;
  showHints: boolean;
}> = ({ line, onOption, onType, showHints }) => {
  const [val, setVal] = useState('');
  const shuffledOptions = React.useMemo(
    () => (line.userOptions ? shuffle(line.userOptions) : null),
    [line.id],
  );

  if (line.userOptions && shuffledOptions) {
    return (
      <div style={{
        padding: spacing.lg,
        backgroundColor: colors.white,
        borderTop: `1px solid ${colors.sand}`,
        display: 'flex', flexDirection: 'column', gap: spacing.sm,
      }}>
        <div style={{ ...typography.eyebrow, color: colors.inkSoft }}>
          {showHints ? line.polish : 'WYBIERZ ODPOWIEDŹ'}
        </div>
        {shuffledOptions.map((opt: any, i: number) => (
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
      </div>
    );
  }

  return (
    <div style={{
      padding: spacing.lg,
      backgroundColor: colors.white,
      borderTop: `1px solid ${colors.sand}`,
      display: 'flex', flexDirection: 'column', gap: spacing.sm,
    }}>
      <div style={{ ...typography.eyebrow, color: colors.inkSoft }}>
        {showHints ? line.polish : 'NAPISZ ODPOWIEDŹ PO WŁOSKU'}
      </div>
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
          value={val}
          onChange={(e) => setVal(e.target.value)}
          autoCapitalize="off"
          autoCorrect="off"
          onKeyDown={(e) => { if (e.key === 'Enter' && val.trim()) { onType(val); setVal(''); } }}
        />
        <Button
          label="↑"
          onPress={() => { if (val.trim()) { onType(val); setVal(''); } }}
          disabled={!val.trim()}
          fullWidth={false}
          size="md"
        />
      </div>
    </div>
  );
};
