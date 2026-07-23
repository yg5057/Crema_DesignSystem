'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { X } from 'lucide-react';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 선택 상태 */
  selected?: boolean;
  /** day: 요일 칩(연주황 선택), filter: 필터 칩(주황 채움 선택) */
  variant?: 'day' | 'filter';
  /** 삭제 가능한 태그 칩: pill 형태 + × 아이콘 표시. 클릭 시 onClick으로 삭제 처리 */
  removable?: boolean;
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
  removable: {
    selected: 'bg-fill-selected-orange text-label-primary',
    default: 'border-sm border-line-subtler bg-fill-white text-label-subtle',
  },
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(({ selected = false, variant = 'filter', removable = false, className = '', children, ...props }, ref) => (
  <button
    ref={ref}
    type='button'
    aria-pressed={selected}
    className={`inline-flex items-center justify-center transition-colors disabled:border-none disabled:bg-fill-input-gray disabled:text-label-subtler ${
      removable ? 'gap-6xs rounded-circle' : 'rounded-2xs'
    } ${variant === 'day' && !removable ? 'h-md min-w-md px-5xs text-label4-semibold' : 'h-md px-4xs text-label4-medium'} ${
      styles[removable ? 'removable' : variant][selected ? 'selected' : 'default']
    } ${className}`}
    {...props}
  >
    {children}
    {removable && <X size={14} aria-hidden />}
  </button>
));

Chip.displayName = 'Chip';
