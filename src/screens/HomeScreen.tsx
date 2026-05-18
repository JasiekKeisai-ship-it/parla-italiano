import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Pill, ProgressBar, ProgressRing, StreakBadge } from '@/components';
import { useUser } from '@/context/UserContext';
import { cityPhotos } from '@/data/cityPhotos';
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
  const heroPhoto = todayDay ? cityPhotos[todayDay.city] : cityPhotos['Roma'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto', overflowX: 'hidden', backgroundColor: '#0d0d0d' }}>

      {/* ═══ FULL-BLEED HERO ═══ */}
      <div style={{ position: 'relative', width: '100%', height: '65vh', minHeight: 380, flexShrink: 0 }}>
        {/* Photo */}
        <img
          src={heroPhoto}
          alt={todayDay?.city ?? 'Italia'}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        {/* Gradient overlays */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.75) 80%, #0d0d0d 100%)' }} />
        {/* Top: flag bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', height: 6, zIndex: 10 }}>
          <div style={{ flex: 1, background: colors.flagGreen }} />
          <div style={{ flex: 1, background: '#ffffff' }} />
          <div style={{ flex: 1, background: colors.flagRed }} />
        </div>
        {/* Top-right: streak badge */}
        <div style={{ position: 'absolute', top: 20, right: 16, zIndex: 10 }}>
          <StreakBadge streak={user.streak} xp={user.xp} />
        </div>
        {/* Bottom: greeting + day info */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: `0 ${spacing.lg}px ${spacing.xl}px`, zIndex: 2 }}>
          <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 4 }}>
            CIAO,
          </div>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 40, fontWeight: 800, color: '#fff', lineHeight: '44px', marginBottom: spacing.sm, textShadow: '0 2px 16px rgba(0,0,0,0.6)' }}>
            {user.name || 'Studente'}
          </div>
          {todayDay && !finishedCourse && (
            <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm }}>
              <div style={{ backgroundColor: colors.flagGreen, borderRadius: radius.pill, padding: '4px 12px' }}>
                <span style={{ ...typography.tiny, color: '#fff', letterSpacing: 1 }}>DZIEŃ {todayDay.day}</span>
              </div>
              <span style={{ ...typography.small, color: 'rgba(255,255,255,0.8)' }}>{todayDay.city} · {todayDay.title}</span>
            </div>
          )}
        </div>
      </div>

      {/* ═══ CONTENT (ciemne tło, kontrast z hero) ═══ */}
      <div style={{ flex: 1, backgroundColor: '#0d0d0d', padding: `0 ${spacing.lg}px` }}>

        {/* CTA Button */}
        {todayDay && !finishedCourse && (
          <div className="anim-fadeInUp" style={{ marginTop: -20, position: 'relative', zIndex: 5 }}>
            <button
              onClick={() => navigate('/day/' + todayDay.day)}
              style={{
                width: '100%', backgroundColor: colors.flagGreen,
                border: 'none', borderRadius: radius.lg,
                padding: `${spacing.lg}px ${spacing.xl}px`,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                boxShadow: '0 8px 32px rgba(0,146,70,0.45)',
                transition: 'transform 0.15s',
              }}
              onMouseDown={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.97)'; }}
              onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
            >
              <div style={{ textAlign: 'left' }}>
                <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.7)', marginBottom: 2 }}>LEKCJA NA DZIŚ</div>
                <div style={{ ...typography.h3, color: '#fff' }}>{todayDay.title} →</div>
              </div>
              <div style={{ fontSize: 36 }}>{todayDay.emoji}</div>
            </button>
          </div>
        )}

        {finishedCourse && (
          <div style={{ marginTop: spacing.xl, textAlign: 'center' }}>
            <div style={{ fontSize: 64 }}>🎓</div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 800, color: '#fff', marginTop: spacing.md }}>Diploma di italiano!</div>
            <div style={{ ...typography.body, color: 'rgba(255,255,255,0.6)', marginTop: spacing.sm }}>Skończyłeś 30 dni. Bravissimo!</div>
          </div>
        )}

        {/* ─── STATS ROW ─── */}
        <div className="anim-fadeInUp delay-100" style={{ marginTop: spacing.xl, display: 'flex', gap: spacing.md }}>
          {/* Progress ring card */}
          <div style={{ flex: 1, backgroundColor: '#1a1a1a', borderRadius: radius.lg, padding: spacing.lg, display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid rgba(255,255,255,0.06)' }}>
            <ProgressRing
              progress={progress}
              size={100}
              stroke={9}
              color={colors.flagGreen}
              trackColor={'rgba(0,146,70,0.15)'}
              centerTop={`${completedCount}`}
              centerBottom={`/ ${TOTAL_DAYS}`}
            />
            <div style={{ ...typography.tiny, color: 'rgba(255,255,255,0.5)', marginTop: spacing.sm, textAlign: 'center', letterSpacing: 1 }}>
              UKOŃCZONE DNI
            </div>
          </div>
          {/* Goal card */}
          <div style={{ flex: 1, backgroundColor: '#1a1a1a', borderRadius: radius.lg, padding: spacing.lg, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ ...typography.eyebrow, color: 'rgba(255,255,255,0.4)' }}>CEL DNIA</div>
              <Pill label={`${user.todayXp} XP`} bg={'rgba(0,146,70,0.2)'} fg={colors.flagGreen} />
            </div>
            <div>
              <div style={{ ...typography.h2, color: '#fff', marginBottom: spacing.sm }}>
                {goalProgress >= 1 ? '🎉' : '⏱'} {user.dailyGoalMinutes} min
              </div>
              <ProgressBar value={goalProgress} fillColor={colors.flagGreen} trackColor={'rgba(0,146,70,0.15)'} height={6} />
              <div style={{ ...typography.tiny, color: goalProgress >= 1 ? colors.flagGreen : 'rgba(255,255,255,0.4)', marginTop: spacing.xs }}>
                {goalProgress >= 1 ? 'Cel zaliczony!' : `${Math.round(goalProgress * 100)}% wykonane`}
              </div>
            </div>
          </div>
        </div>

        {/* ─── CINEMA CARD ─── */}
        <div className="anim-fadeInUp delay-200" style={{ marginTop: spacing.lg }}>
          <div style={{
            borderRadius: radius.lg,
            background: 'linear-gradient(135deg, #0a1a0d 0%, #0d2b14 60%, #050d05 100%)',
            padding: spacing.lg,
            border: `1px solid ${colors.flagGreen}22`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: -10, right: -10, fontSize: 72, opacity: 0.05, pointerEvents: 'none' }}>🎬</div>
            <div style={{ display: 'flex', gap: 4, marginBottom: spacing.md }}>
              {[colors.flagGreen, '#ffffff44', colors.flagRed].map((c, i) => (
                <div key={i} style={{ width: 24, height: 3, borderRadius: 2, backgroundColor: c }} />
              ))}
            </div>
            <div style={{ ...typography.eyebrow, color: `${colors.flagGreen}cc`, marginBottom: spacing.xs }}>SEKRET SZYBKIEJ NAUKI</div>
            <div style={{ ...typography.h3, color: '#fff', marginBottom: spacing.sm }}>📺 Oglądaj po włosku</div>
            <div style={{ ...typography.small, color: 'rgba(255,255,255,0.65)', lineHeight: '20px', marginBottom: spacing.md }}>
              15–20 min serialu dziennie = najszybszy sposób na osłuchanie się z językiem.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm }}>
              {/* Disney block */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: radius.md, padding: spacing.md, borderLeft: `3px solid ${colors.flagGreen}` }}>
                <div style={{ ...typography.tiny, color: `${colors.flagGreen}dd`, fontWeight: 700, marginBottom: 6 }}>🏰 DISNEY+ · DLA POCZĄTKUJĄCYCH</div>
                {[['🦁','Il Re Leone','Król Lew'],['🧜','La Sirenetta','Mała Syrenka'],['❄️','Frozen — Il regno di ghiaccio','Kraina Lodu'],['🚗','Cars — Motori ruggenti','Auta']].map(([e,it,pl]) => (
                  <div key={it} style={{ display: 'flex', gap: 6, alignItems: 'baseline', marginBottom: 3 }}>
                    <span style={{ fontSize: 12 }}>{e}</span>
                    <span style={{ ...typography.small, color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{it}</span>
                    <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>· {pl}</span>
                  </div>
                ))}
              </div>
              {/* Seriale block */}
              <div style={{ borderLeft: `3px solid ${colors.flagRed}`, paddingLeft: spacing.md }}>
                <div style={{ ...typography.tiny, color: `${colors.flagRed}cc`, fontWeight: 700, marginBottom: 6 }}>🎭 SERIALE · DLA ZAAWANSOWANYCH</div>
                {[['🏙️','Suburra','Netflix'],['🔫','Gomorra','HBO Max'],['📰','RAI News','5 min dziennie']].map(([e,t,d]) => (
                  <div key={t} style={{ display: 'flex', gap: 6, alignItems: 'baseline', marginBottom: 3 }}>
                    <span style={{ fontSize: 12 }}>{e}</span>
                    <span style={{ ...typography.small, color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>{t}</span>
                    <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>· {d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ─── TYGODNIE ─── */}
        <div className="anim-fadeInUp delay-300" style={{ marginTop: spacing.xl }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Twoja podróż</div>
          <div style={{ ...typography.tiny, color: 'rgba(255,255,255,0.4)', marginBottom: spacing.md, letterSpacing: 1 }}>5 TYGODNI · 30 DNI</div>
        </div>

        {WEEKS.map((w, i) => {
          const weekDays = JOURNEY_DAYS.filter((d) => d.week === w.number);
          const done = weekDays.filter((d) => user.completedDays.includes(d.day)).length;
          const isCurrent = todayDay?.week === w.number;
          const photo = cityPhotos[w.city as string];
          return (
            <div key={w.number} className="anim-fadeInUp" style={{ animationDelay: `${350 + i * 60}ms`, marginBottom: spacing.md }}>
              <button
                onClick={() => navigate('/journey')}
                className="week-card-hover"
                style={{
                  display: 'block', width: '100%', padding: 0, border: 'none', cursor: 'pointer',
                  borderRadius: radius.lg, overflow: 'hidden', position: 'relative', height: 160,
                  outline: isCurrent ? `2px solid ${colors.flagGreen}` : 'none',
                  outlineOffset: 2,
                }}
              >
                {photo && (
                  <img src={photo} alt={w.city} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%' }} />
                )}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 100%)' }} />
                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', height: '100%', padding: `0 ${spacing.lg}px` }}>
                  <span style={{ fontSize: 28, marginRight: spacing.md }}>{w.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ ...typography.h3, color: '#fff' }}>Tydzień {w.number} · {w.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginTop: 6 }}>
                      <div style={{ width: 80, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden' }}>
                        <div style={{ width: `${(done / weekDays.length) * 100}%`, height: '100%', backgroundColor: colors.flagGreen }} />
                      </div>
                      <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.5)' }}>{done}/{weekDays.length}</span>
                    </div>
                  </div>
                  {isCurrent && (
                    <div style={{ backgroundColor: colors.flagGreen, borderRadius: radius.pill, padding: '4px 10px', flexShrink: 0 }}>
                      <span style={{ ...typography.tiny, color: '#fff' }}>TERAZ</span>
                    </div>
                  )}
                </div>
              </button>
            </div>
          );
        })}

        <div style={{ height: spacing.xxl }} />
      </div>
    </div>
  );
};
