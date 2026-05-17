import React, { useEffect, useRef } from 'react';
import { colors } from '@/theme';

const PALETTE = [
  colors.terracotta, colors.ochre, colors.olive,
  colors.sangria, colors.skylight, colors.terracottaLight,
];

const Piece: React.FC<{ index: number }> = ({ index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const startX = Math.random() * 100; // vw %
  const drift = (Math.random() - 0.5) * 20; // vw %
  const rotateEnd = (Math.random() - 0.5) * 720;
  const color = PALETTE[index % PALETTE.length];
  const size = 6 + Math.random() * 10;
  const duration = 2400 + Math.random() * 1000;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.animate([
      { transform: `translate(${startX}vw, -40px) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${startX + drift}vw, 110vh) rotate(${rotateEnd}deg)`, opacity: 0 },
    ], { duration, easing: 'ease-in', fill: 'forwards' });
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: size,
        height: size * 1.4,
        backgroundColor: color,
        borderRadius: 2,
      }}
    />
  );
};

interface ConfettiProps {
  count?: number;
  active?: boolean;
}

export const Confetti: React.FC<ConfettiProps> = ({ count = 40, active = true }) => {
  if (!active) return null;
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      pointerEvents: 'none', zIndex: 9999, overflow: 'hidden',
    }}>
      {Array.from({ length: count }).map((_, i) => (
        <Piece key={i} index={i} />
      ))}
    </div>
  );
};
