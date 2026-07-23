'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface OptionCardProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 카드 제목 (예: 30분) */
  title: string;
  /** 부가 설명 (예: 8,000 P) */
  subtitle?: string;
  /** 선택 상태 */
  selected?: boolean;
}

/** 여러 선택지 중 하나를 고르는 카드형 옵션. */
export const OptionCard = forwardRef<HTMLButtonElement, OptionCardProps>(
  ({ title, subtitle, selected = false, className = '', ...props }, ref) => (
    <button
      ref={ref}
      type='button'
      aria-pressed={selected}
      className={`flex min-w-[140px] flex-col items-center gap-6xs rounded-xs border-sm px-3xs py-4xs transition-colors ${
        selected ? 'border-line-primary bg-orange-50' : 'border-line-subtler bg-fill-white hover:border-line-subtle'
      } ${className}`}
      {...props}
    >
      <span className={`text-label3-semibold ${selected ? 'text-label-primary' : 'text-label-deep'}`}>{title}</span>
      {subtitle && <span className={`text-label5-medium ${selected ? 'text-label-primary' : 'text-label-subtle'}`}>{subtitle}</span>}
    </button>
  ),
);

OptionCard.displayName = 'OptionCard';
