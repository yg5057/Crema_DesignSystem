'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(({ label, className = '', ...props }, ref) => (
  <label className={`inline-flex cursor-pointer items-center gap-6xs ${className}`}>
    <span className='relative inline-flex'>
      <input ref={ref} type='radio' className='peer sr-only' {...props} />
      <span className='h-2xs w-2xs rounded-circle border-sm border-line-subtle bg-fill-white transition-colors peer-checked:border-md peer-checked:border-line-primary peer-disabled:border-line-subtler peer-disabled:bg-fill-disabled' />
      <span className='pointer-events-none absolute left-[5px] top-[5px] h-[10px] w-[10px] rounded-circle bg-fill-primary opacity-0 transition-opacity peer-checked:opacity-100' />
    </span>
    {label && <span className='text-label4-medium text-label'>{label}</span>}
  </label>
));

Radio.displayName = 'Radio';
