'use client';

import { InputHTMLAttributes, forwardRef } from 'react';
import { Check } from 'lucide-react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({ label, className = '', ...props }, ref) => (
  <label className={`inline-flex cursor-pointer items-center gap-6xs ${className}`}>
    <span className='relative inline-flex'>
      <input ref={ref} type='checkbox' className='peer sr-only' {...props} />
      <span className='h-2xs w-2xs rounded-2xs border-sm border-line-subtle bg-fill-white transition-colors peer-checked:border-line-primary peer-checked:bg-fill-primary peer-disabled:border-line-subtler peer-disabled:bg-fill-disabled' />
      <Check size={14} strokeWidth={3} className='pointer-events-none absolute left-[3px] top-[3px] text-label-white opacity-0 transition-opacity peer-checked:opacity-100' />
    </span>
    {label && <span className='text-label4-medium text-label'>{label}</span>}
  </label>
));

Checkbox.displayName = 'Checkbox';
