import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cityPhotos } from '@/data/cityPhotos';
import { JOURNEY_DAYS, WEEKS } from '@/data/journeyDays';
import { useUser } from '@/context/UserContext';
import { JourneyDay } from '@/types';
import { colors, radius, shadow, spacing, typography } from '@/theme';

type Status = 'locked' | 'available' | 'completed' | 'today';

function statusIcon(s: Status, emoji: string) {
  if (s === 'completed') return '✓';
  if (s === 'locked') return '🔒';
  if (s === 'today') return '▶';
  return emoji;
}

const MiniDayCard: React.FC<{ day: JourneyDay; status: Status; onPress?: () => void }> = ({ day, status, onPress }) => {
  const locked = status === 'locked';
  const completed = status === 'completed';
  const isToday = status === 'today';

  return (
    <button
      disabled={locked}
      onClick={onPress}
      style={{
        flex: 1, minWidth: 0,
        backgroundColor: completed ? `${colors.flagGreen}22` : isToday ? '#1a1a1a' : '#141414',
        border: isToday ? `1.5px solid ${colors.flagGreen}` : completed ? `1.5px solid ${colors.flagGreen}44` : '1.5px solid rgba(255,255,255,0.06)',
        borderRadius: radius.md,
        padding: spacing.md,
        cursor: locked ? 'default' : 'pointer',
        opacity: locked ? 0.4 : 1,
        textAlign: 'left',
        transition: 'transform 0.1s, box-shadow 0.1s',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseDown={(e) => { if (!locked) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div style={{
          fontSize: 11, fontWeight: 800, color: completed ? colors.flagGreen : isToday ? colors.flagGreen : 'rgba(255,255,255,0.35)',
          letterSpacing: 1,
        }}>
          {status === 'completed' ? '✓' : status === 'today' ? '▶' : status === 'locked' ? '🔒' : `D${day.day}`}
        </div>
        <span style={{ fontSize: 18 }}>{day.emoji}</span>
      </div>
      <div style={{ ...typography.tiny, color: 'rgba(255,255,255,0.4)', letterSpacing: 1, marginBottom: 2 }}>
        DZIEŃ {day.day}
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: completed ? 'rgba(255,255,255,0.7)' : '#fff', lineHeight: '17px' }}>
        {day.title}
      </div>
      <div style={{ ...typography.tiny, color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>
        ⏱ {day.estimatedMinutes} min · +{day.xpReward} XP
      </div>
    </button>
  );
};

export const JourneyScreen: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const isCompleted = (day: number) => user.completedDays.includes(day);
  const isAvailable = (day: number) => import.meta.env.DEV || day <= user.currentDay;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#0d0d0d', overflowY: 'auto' }}>

      {/* Flag bar */}
      <div style={{ display: 'flex', height: 6, flexShrink: 0 }}>
        <div style={{ flex: 1, background: colors.flagGreen }} />
        <div style={{ flex: 1, background: '#ffffff' }} />
        <div style={{ flex: 1, background: colors.flagRed }} />
      </div>

      {/* Header */}
      <div style={{ padding: `${spacing.xl}px ${spacing.lg}px ${spacing.md}px` }}>
        <div style={{ ...typography.eyebrow, color: colors.flagGreen, letterSpacing: 2, marginBottom: 4 }}>30 DNI · 4 MIASTA</div>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 30, fontWeight: 800, color: '#fff', lineHeight: '36px' }}>
          Twoja włoska podróż
        </div>
        <div style={{ ...typography.small, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
          Każdy dzień to nowa przygoda. Trzymaj rytm.
        </div>
      </div>

      {/* Weeks */}
      <div style={{ padding: `0 ${spacing.lg}px`, paddingBottom: spacing.xxl }}>
        {WEEKS.map((week, wi) => {
          const weekDays = JOURNEY_DAYS.filter((d) => d.week === week.number);
          const done = weekDays.filter((d) => user.completedDays.includes(d.day)).length;
          const photo = cityPhotos[week.city as string];
          const isCurrent = weekDays.some((d) => d.day === user.currentDay);
          const pct = done / weekDays.length;

          return (
            <div key={week.number} className="anim-fadeInDown" style={{ animationDelay: `${wi * 80}ms`, marginBottom: spacing.xl }}>

              {/* Week photo hero — 280px, photo wyśrodkowane pionowo */}
              <div style={{
                borderRadius: radius.xl,
                overflow: 'hidden',
                position: 'relative',
                height: 420,
                background: '#111',
                marginBottom: spacing.md,
                outline: isCurrent ? `3px solid ${colors.flagGreen}` : 'none',
                outlineOffset: 2,
              }}
                className="week-card-hover"
              >
                {photo && (
                  <img
                    src={photo}
                    alt={week.title}
                    style={{
                      position: 'absolute', inset: 0,
                      width: '100%', height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 45%',
                    }}
                    loading="lazy"
                  />
                )}
                {/* Gradient */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.88) 100%)' }} />

                {/* Flag stripe top-left */}
                <div style={{ position: 'absolute', top: spacing.md, left: spacing.md, display: 'flex', gap: 3 }}>
                  {[colors.flagGreen, '#ffffffaa', colors.flagRed].map((c, i) => (
                    <div key={i} style={{ width: 22, height: 4, borderRadius: 2, backgroundColor: c }} />
                  ))}
                </div>

                {/* Week number badge */}
                <div style={{
                  position: 'absolute', top: spacing.md, right: spacing.md,
                  backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)',
                  borderRadius: radius.pill, padding: '4px 12px',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}>
                  <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.8)', letterSpacing: 1 }}>TYDZIEŃ {week.number}</span>
                </div>

                {/* Bottom content */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: spacing.lg, zIndex: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: 6 }}>
                        <span style={{ fontSize: 28 }}>{week.emoji}</span>
                        <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 800, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}>
                          {week.title}
                        </span>
                      </div>
                      <div style={{ ...typography.small, color: 'rgba(255,255,255,0.55)', marginBottom: spacing.sm }}>{week.subtitle}</div>
                      {/* Progress bar */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm }}>
                        <div style={{ width: 140, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden' }}>
                          <div style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: colors.flagGreen, borderRadius: 2, transition: 'width 0.6s ease' }} />
                        </div>
                        <span style={{ ...typography.tiny, color: 'rgba(255,255,255,0.55)' }}>{done}/{weekDays.length} dni</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
                      {isCurrent && (
                        <div style={{ backgroundColor: colors.flagGreen, borderRadius: radius.pill, padding: '5px 12px' }}>
                          <span style={{ ...typography.tiny, color: '#fff', letterSpacing: 1 }}>TERAZ</span>
                        </div>
                      )}
                      {done === weekDays.length && (
                        <div style={{ backgroundColor: 'rgba(0,146,70,0.7)', borderRadius: radius.pill, padding: '5px 12px' }}>
                          <span style={{ ...typography.tiny, color: '#fff' }}>✓ UKOŃCZONO</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Day grid — 2 kolumny */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.sm }}>
                {weekDays.map((day) => {
                  const completed = isCompleted(day.day);
                  const available = isAvailable(day.day);
                  const isToday = day.day === user.currentDay && !completed;
                  const status: Status = completed ? 'completed' : isToday ? 'today' : available ? 'available' : 'locked';
                  return (
                    <MiniDayCard
                      key={day.day}
                      day={day}
                      status={status}
                      onPress={() => available && navigate('/day/' + day.day)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
