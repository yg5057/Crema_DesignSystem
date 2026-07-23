'use client';

import { Toggle, type ToggleProps } from '@/components/atoms';

export interface LabeledToggleProps extends ToggleProps {
  /** 토글 왼쪽 라벨 */
  label: string;
}

/** 라벨과 토글이 알약형 컨테이너에 함께 담긴 형태. */
export function LabeledToggle({ label, className = '', ...props }: LabeledToggleProps) {
  return (
    <div className={`inline-flex items-center gap-5xs rounded-circle bg-fill-white py-6xs pl-3xs pr-6xs shadow-card ${className}`}>
      <span className='text-label4-semibold text-label-strong'>{label}</span>
      <Toggle {...props} />
    </div>
  );
}
