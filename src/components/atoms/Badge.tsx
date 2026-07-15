import { HTMLAttributes, ReactNode } from 'react';

export type BadgeVariant = 'filled' | 'soft' | 'outline' | 'soft-outline' | 'outline-gray' | 'filled-gray' | 'plain' | 'dark' | 'success' | 'warning' | 'count';

export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeShape = 'pill' | 'rounded';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  shape?: BadgeShape;
  icon?: ReactNode;
}

const variants: Record<BadgeVariant, string> = {
  filled: 'bg-fill-primary text-label-white',
  soft: 'bg-orange-300 text-label-white',
  outline: 'border-sm border-line-primary bg-fill-white text-label-primary',
  'soft-outline': 'border-sm border-line-primary bg-fill-selected-orange text-label-primary',
  'outline-gray': 'border-sm border-line-subtler bg-fill-white text-label-subtler',
  'filled-gray': 'bg-fill-light text-label-white',
  plain: 'border-sm border-line-subtler bg-fill-white text-label-strong',
  dark: 'bg-gray-800 text-label-white',
  success: 'bg-fill-foodbar-green text-label-white',
  warning: 'bg-fill-number-yellow text-label-white',
  count: 'bg-fill-primary text-label-white',
};

const sizes: Record<BadgeSize, string> = {
  sm: 'h-2xs px-5xs text-label5-medium',
  md: 'h-xs px-5xs text-label5-semibold',
  lg: 'h-sm px-4xs text-label4-semibold',
};

export function Badge({ variant = 'filled', size = 'md', shape = 'pill', icon, className = '', children, ...props }: BadgeProps) {
  if (variant === 'count') {
    return (
      <span className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-circle px-[5px] text-label5-semibold ${variants.count} ${className}`} {...props}>
        {children}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-6xs whitespace-nowrap ${shape === 'pill' ? 'rounded-circle' : 'rounded-2xs'} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {icon}
      {children}
    </span>
  );
}
