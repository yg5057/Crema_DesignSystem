'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 선택 상태 */
  selected?: boolean;
  /** day: 요일 칩(연주황 선택), filter: 필터 칩(주황 채움 선택) */
  variant?: 'day' | 'filter';
}

const styles = {
  day: {
    selected: 'border-sm border-line-secondary bg-fill-selected-orange text-label-primary',
    default: 'border-sm border-line-subtler bg-fill-white text-label-subtle',
  },
  filter: {
    selected: 'bg-fill-primary text-label-white',
    default: 'border-sm border-line-subtler bg-fill-white text-label-subtle',
  },
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(({ selected = false, variant = 'filter', className = '', children, ...props }, ref) => (
  <button
    ref={ref}
    type='button'
    aria-pressed={selected}
    className={`inline-flex items-center justify-center rounded-2xs transition-colors disabled:border-none disabled:bg-fill-input-gray disabled:text-label-subtler ${
      variant === 'day' ? 'h-md min-w-md px-5xs text-label4-semibold' : 'h-md px-4xs text-label4-medium'
    } ${styles[variant][selected ? 'selected' : 'default']} ${className}`}
    {...props}
  >
    {children}
  </button>
));

Chip.displayName = 'Chip';
