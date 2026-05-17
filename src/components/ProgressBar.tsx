import React from 'react';
import { colors } from '@/theme';

interface ProgressBarProps {
  value: number; // 0..1
  height?: number;
  trackColor?: string;
  fillColor?: string;
  style?: React.CSSProperties;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  height = 10,
  trackColor = colors.terracottaLight,
  fillColor = colors.terracotta,
  style,
}) => {
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <div style={{
      overflow: 'hidden',
      width: '100%',
      height,
      backgroundColor: trackColor,
      borderRadius: height / 2,
      ...style,
    }}>
      <div
        className="progress-bar-fill"
        style={{
          height: '100%',
          width: `${clamped * 100}%`,
          backgroundColor: fillColor,
          borderRadius: height / 2,
        }}
      />
    </div>
  );
};
