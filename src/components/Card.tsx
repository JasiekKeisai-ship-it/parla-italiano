import React from 'react';
import { colors, radius, shadow, spacing } from '@/theme';

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  padded?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, style, padded = true }) => (
  <div style={{
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    ...shadow.soft,
    ...(padded ? { padding: spacing.lg } : {}),
    ...style,
  }}>
    {children}
  </div>
);
