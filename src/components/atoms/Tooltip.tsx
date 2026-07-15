import { HTMLAttributes } from 'react';

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  arrow?: 'top' | 'bottom' | 'none';
}

export function Tooltip({ arrow = 'bottom', className = '', children, ...props }: TooltipProps) {
  return (
    <div className={`relative inline-flex ${className}`} role='tooltip' {...props}>
      <div className='rounded-xs bg-fill-tooltip-orange px-4xs py-6xs text-center text-label5-medium leading-normal text-label-strong'>{children}</div>
      {arrow !== 'none' && <span aria-hidden className={`absolute left-1/2 h-5xs w-5xs -translate-x-1/2 rotate-45 bg-fill-tooltip-orange ${arrow === 'bottom' ? 'bottom-[-4px]' : 'top-[-4px]'}`} />}
    </div>
  );
}
