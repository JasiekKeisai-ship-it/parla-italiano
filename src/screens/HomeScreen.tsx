import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, IllustrationHero, Pill, ProgressBar, ProgressRing, ScreenContainer, StreakBadge } from '@/components';
import { useUser } from '@/context/UserContext';
import { JOURNEY_DAYS, TOTAL_DAYS, WEEKS, getDayByNumber } from '@/data/journeyDays';
import { colors, radius, shadow, spacing, typography } from '@/theme';

export const HomeScreen: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const todayDay = getDayByNumber(user.currentDay);
  const completedCount = user.completedDays.length;
  const progress = completedCount / TOTAL_DAYS;
  const finishedCourse = user.currentDay > TOTAL_DAYS;
  const goalProgress = Math.min(1, user.todayXp / Math.max(10, (todayDay?.xpReward ?? 20)));

  return (
    <ScreenContainer scroll padded>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{ ...typography.body, color: colors.inkSoft }}>Ciao,</div>
          <div style={{ ...typography.h1, color: colors.ink }}>{user.name || 'Studente'} 👋</div>
        </div>
        <StreakBadge streak={user.streak} xp={user.xp} />
      </div>

      {todayDay && !finishedCourse && (
        <div className="anim-fadeInDown delay-50" style={{ marginTop: spacing.lg }}>
          <button onClick={() => navigate('/day/' + todayDay.day)} style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
            <IllustrationHero
              illustration={todayDay.heroImage}
              city={todayDay.city}
              emoji={todayDay.emoji}
              eyebrow={`DZIŚ · DZIEŃ ${todayDay.day} · ${todayDay.city.toUpperCase()}`}
              title={todayDay.title}
              subtitle={todayDay.goal}
              height={260}
            />
          </button>
          <Button
            label={`Rozpocznij Dzień ${todayDay.day} →`}
            onPress={() => navigate('/day/' + todayDay.day)}
            size="lg"
            style={{ marginTop: spacing.lg }}
          />
        </div>
      )}

      {finishedCourse && (
        <div className="anim-fadeInDown">
          <IllustrationHero
            illustration="journal"
            city="Roma"
            emoji="🎓"
            eyebrow="ZROBIONE"
            title="Diploma di italiano!"
            subtitle="Skończyłeś 30 dni. Bravissimo!"
            height={240}
            style={{ marginTop: spacing.lg }}
          />
        </div>
      )}

      <div className="anim-fadeInDown delay-150">
        <Card style={{ marginTop: spacing.lg, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ ...typography.eyebrow }}>TWÓJ POSTĘP</div>
          <div style={{ marginTop: spacing.md }}>
            <ProgressRing progress={progress} size={170} centerTop={`${completedCount}`} centerBottom={`z ${TOTAL_DAYS} dni`} />
          </div>
          <div style={{ ...typography.body, color: colors.inkSoft, textAlign: 'center', marginTop: spacing.md }}>
            {progress === 0 ? 'Zaczynamy! Pierwszy dzień to najważniejszy krok.'
              : progress < 0.25 ? 'Świetnie! Wchodzisz w rytm.'
              : progress < 0.5 ? 'Kawał drogi za tobą!'
              : progress < 0.75 ? 'Połowa za nami — czujesz to!'
              : progress < 1 ? 'Już blisko mety!'
              : 'Mówisz po włosku 🎉'}
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-250">
        <Card style={{ marginTop: spacing.lg }}>
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
            <div style={{ ...typography.h3, color: colors.ink }}>Cel dnia</div>
            <Pill label={`${user.todayXp} XP`} bg={colors.ochreLight} fg={colors.ochreDark} />
          </div>
          <ProgressBar value={goalProgress} fillColor={colors.ochre} trackColor={colors.ochreLight} />
          <div style={{ ...typography.small, color: colors.inkSoft, marginTop: spacing.sm }}>
            {goalProgress >= 1 ? '🎉 Brawo! Cel zaliczony.' : `${user.dailyGoalMinutes} min — to wystarczy.`}
          </div>
        </Card>
      </div>

      <div className="anim-fadeInDown delay-300">
        <div style={{
          marginTop: spacing.lg,
          borderRadius: radius.lg,
          background: 'linear-gradient(135deg, #2D1B0E 0%, #4A2318 60%, #1C2E1C 100%)',
          padding: spacing.lg,
          overflow: 'hidden',
          position: 'relative',
          ...shadow.card,
        }}>
          <div style={{
            position: 'absolute', top: -20, right: -20,
            fontSize: 90, opacity: 0.07, lineHeight: 1,
            pointerEvents: 'none', userSelect: 'none',
          }}>🎬</div>
          <div style={{ ...typography.eyebrow, color: 'rgba(255,200,130,0.75)', marginBottom: spacing.sm }}>
            SEKRET SZYBKIEJ NAUKI
          </div>
          <div style={{ display: 'flex', gap: spacing.md, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 32, flexShrink: 0 }}>📺</span>
            <div>
              <div style={{ ...typography.h3, color: '#FFFFFF', marginBottom: spacing.xs }}>
                Oglądaj po włosku — to działa!
              </div>
              <div style={{ ...typography.body, color: 'rgba(255,255,255,0.82)', lineHeight: '22px' }}>
                Codzienne 15–20 minut serialu lub bajki po włosku to najszybszy sposób, by osłuchać się z językiem. Nie musisz wszystkiego rozumieć — samo słyszenie uczy rytmu, melodii i wymowy.
              </div>
              <div style={{
                marginTop: spacing.md,
                paddingTop: spacing.sm,
                borderTop: '1px solid rgba(255,255,255,0.12)',
                display: 'flex', flexDirection: 'column', gap: spacing.sm,
              }}>
                <div style={{ ...typography.small, color: 'rgba(255,200,130,0.9)', fontWeight: '700' }}>
                  Co włączyć?
                </div>

                {/* Disney */}
                <div style={{
                  backgroundColor: 'rgba(255,255,255,0.07)',
                  borderRadius: radius.md,
                  padding: spacing.md,
                  borderLeft: '3px solid rgba(100,180,255,0.5)',
                }}>
                  <div style={{ ...typography.small, color: 'rgba(100,200,255,0.95)', fontWeight: '700', marginBottom: 6 }}>
                    🏰 Bajki Disney+ po włosku · dla początkujących
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {[
                      ['🦁', 'Il Re Leone', 'Król Lew'],
                      ['🧜', 'La Sirenetta', 'Mała Syrenka'],
                      ['🌹', 'La Bella e la Bestia', 'Piękna i Bestia'],
                      ['❄️', 'Frozen — Il regno di ghiaccio', 'Kraina Lodu'],
                      ['🚗', 'Cars — Motori ruggenti', 'Auta'],
                      ['🤠', 'Toy Story — Il mondo dei giocattoli', 'Toy Story'],
                    ].map(([emoji, it, pl]) => (
                      <div key={it} style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
                        <span style={{ fontSize: 13 }}>{emoji}</span>
                        <span style={{ ...typography.small, color: 'rgba(255,255,255,0.9)', fontWeight: '600' }}>{it}</span>
                        <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>· {pl}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ ...typography.tiny, color: 'rgba(255,255,255,0.45)', marginTop: 8, fontStyle: 'italic' }}>
                    Wskazówka: znasz już fabułę, więc mózg sam uzupełnia braki — to najlepsza metoda!
                  </div>
                </div>

                {/* Seriale */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3, paddingLeft: 2 }}>
                  <div style={{ ...typography.small, color: 'rgba(255,200,130,0.75)', fontWeight: '700', marginBottom: 2 }}>
                    🎭 Seriale dla zaawansowanych
                  </div>
                  {[
                    ['🏙️', 'Suburra', 'kryminalny thriller, Netflix'],
                    ['🔫', 'Gomorra', 'mafia neapolitańska, HBO Max'],
                    ['📰', 'RAI News', '5 min prawdziwego włoskiego dziennie'],
                  ].map(([emoji, title, desc]) => (
                    <div key={title} style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
                      <span style={{ fontSize: 13 }}>{emoji}</span>
                      <span style={{ ...typography.small, color: 'rgba(255,255,255,0.85)', fontWeight: '600' }}>{title}</span>
                      <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>· {desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="anim-fadeInDown delay-350">
        <div style={{ ...typography.h2, marginTop: spacing.xl, color: colors.ink }}>Twoja podróż</div>
        <div style={{ ...typography.small, color: colors.inkSoft, marginBottom: spacing.md }}>
          5 tygodni · 30 dni
        </div>
      </div>

      {WEEKS.map((w, i) => {
        const weekDays = JOURNEY_DAYS.filter((d) => d.week === w.number);
        const done = weekDays.filter((d) => user.completedDays.includes(d.day)).length;
        const isCurrent = todayDay?.week === w.number;
        return (
          <div key={w.number} className="anim-fadeInDown" style={{ animationDelay: `${400 + i * 80}ms` }}>
            <button
              onClick={() => navigate('/journey')}
              style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%',
                backgroundColor: colors.white,
                borderRadius: radius.lg,
                padding: spacing.lg,
                marginBottom: spacing.sm,
                border: `2px solid ${isCurrent ? colors.terracotta : 'transparent'}`,
                cursor: 'pointer',
                textAlign: 'left',
                ...shadow.soft,
              }}
            >
              <span style={{ fontSize: 30, marginRight: spacing.md }}>{w.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ ...typography.h3, color: colors.ink }}>Tydzień {w.number} · {w.title}</div>
                <div style={{ ...typography.small, color: colors.inkSoft, marginTop: 2 }}>{w.subtitle}</div>
                <div style={{ marginTop: spacing.sm }}>
                  <ProgressBar value={done / weekDays.length} height={6} />
                  <div style={{ ...typography.tiny, color: colors.inkSoft, marginTop: 4 }}>{done}/{weekDays.length} dni</div>
                </div>
              </div>
              {isCurrent && <Pill label="TERAZ" bg={colors.terracotta} fg={colors.white} />}
            </button>
          </div>
        );
      })}

      <div style={{ height: spacing.xxl }} />
    </ScreenContainer>
  );
};
