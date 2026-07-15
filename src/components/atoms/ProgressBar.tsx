import { HTMLAttributes } from 'react';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  label?: string;
  showValue?: boolean;
}

export function ProgressBar({ value, label, showValue = true, className = '', ...props }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full ${className}`} {...props}>
      {label && (
        <div className='mb-6xs flex items-center gap-6xs'>
          <span className='h-5xs w-5xs rounded-circle bg-fill-number-yellow' aria-hidden />
          <span className='text-label5-medium text-label'>{label}</span>
        </div>
      )}
      <div className='flex items-center gap-5xs'>
        <div role='progressbar' aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100} className='h-5xs flex-1 overflow-hidden rounded-circle bg-fill-disabled'>
          <div className='h-full rounded-circle bg-orange-300 transition-[width]' style={{ width: `${clamped}%` }} />
        </div>
        {showValue && <span className='w-[36px] text-caption2-medium text-label-subtler'>{clamped}%</span>}
      </div>
    </div>
  );
}
