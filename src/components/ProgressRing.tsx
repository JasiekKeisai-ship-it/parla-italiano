import React, { useEffect, useRef } from 'react';
import { colors, typography } from '@/theme';

interface ProgressRingProps {
  progress: number; // 0..1
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  centerTop?: string;
  centerBottom?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 180,
  stroke = 14,
  color = colors.terracotta,
  trackColor = colors.terracottaLight,
  centerTop,
  centerBottom,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped);
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = String(offset);
  }, [offset]);

  return (
    <div style={{
      width: size, height: size,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative',
    }}>
      <svg width={size} height={size} style={{ position: 'absolute', top: 0, left: 0 }}>
        <circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={trackColor} strokeWidth={stroke} fill="transparent"
        />
        <circle
          ref={circleRef}
          cx={size / 2} cy={size / 2} r={r}
          stroke={color} strokeWidth={stroke} fill="transparent"
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="progress-ring-circle"
        />
      </svg>
      <div style={{
        position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        {centerTop && (
          <span style={{ ...typography.display, color: colors.terracottaDark, fontSize: 44, lineHeight: '48px' }}>
            {centerTop}
          </span>
        )}
        {centerBottom && (
          <span style={{ ...typography.tiny, color: colors.inkSoft, marginTop: 2 }}>
            {centerBottom}
          </span>
        )}
      </div>
    </div>
  );
};
