import type { CSSProperties } from 'react';

const serifFamily = "'Playfair Display', Georgia, serif";

export const typography: Record<string, CSSProperties> = {
  display: {
    fontFamily: serifFamily,
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: '46px',
  },
  h1: {
    fontFamily: serifFamily,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.4,
    lineHeight: '36px',
  },
  h2: {
    fontFamily: serifFamily,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: '28px',
  },
  h3: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: '24px',
  },
  body: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: '23px',
  },
  bodyRegular: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: '23px',
  },
  small: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: '20px',
  },
  tiny: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: '16px',
    letterSpacing: 0.6,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    lineHeight: '14px',
  },
};
