import React from 'react';
import { colors, radius, spacing, typography } from '@/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
  fullWidth?: boolean;
}

const variantStyles: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: colors.terracotta, fg: colors.white, border: colors.terracotta },
  secondary: { bg: colors.white, fg: colors.terracottaDark, border: colors.terracotta },
  ghost: { bg: 'transparent', fg: colors.terracottaDark, border: 'transparent' },
  danger: { bg: colors.sangria, fg: colors.white, border: colors.sangria },
  success: { bg: colors.olive, fg: colors.white, border: colors.olive },
};

const sizePad: Record<Size, { paddingTop: number; paddingBottom: number; paddingLeft: number; paddingRight: number }> = {
  sm: { paddingTop: spacing.sm, paddingBottom: spacing.sm, paddingLeft: spacing.lg, paddingRight: spacing.lg },
  md: { paddingTop: spacing.md, paddingBottom: spacing.md, paddingLeft: spacing.xl, paddingRight: spacing.xl },
  lg: { paddingTop: spacing.lg, paddingBottom: spacing.lg, paddingLeft: spacing.xl, paddingRight: spacing.xl },
};

const sizeFontSize: Record<Size, number> = { sm: 14, md: 16, lg: 18 };

export const Button: React.FC<ButtonProps> = ({
  label, onPress, variant = 'primary', size = 'md',
  disabled, loading, icon, style, fullWidth = true,
}) => {
  const v = variantStyles[variant];
  const sz = sizePad[size];
  const isDisabled = disabled || loading;

  return (
    <button
      onClick={onPress}
      disabled={isDisabled}
      style={{
        display: 'flex', flexDirection: 'row',
        alignItems: 'center', justifyContent: 'center',
        borderRadius: radius.pill,
        border: `2px solid ${v.border}`,
        backgroundColor: v.bg,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.5 : 1,
        width: fullWidth ? '100%' : undefined,
        transition: 'transform 0.1s',
        gap: spacing.sm,
        ...sz,
        ...style,
      }}
      onMouseDown={(e) => { if (!isDisabled) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
    >
      {loading ? (
        <span style={{ ...typography.body, color: v.fg, fontSize: sizeFontSize[size], fontWeight: '700' }}>⏳</span>
      ) : (
        <>
          {icon}
          <span style={{ ...typography.body, color: v.fg, fontSize: sizeFontSize[size], fontWeight: '700' }}>
            {label}
          </span>
        </>
      )}
    </button>
  );
};
