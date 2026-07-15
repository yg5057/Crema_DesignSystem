'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(({ className = '', ...props }, ref) => (
  <label className={`relative inline-flex cursor-pointer items-center ${className}`}>
    <input ref={ref} type='checkbox' role='switch' className='peer sr-only' {...props} />
    <span className='h-xs w-2xl rounded-circle bg-fill-light transition-colors peer-checked:bg-fill-primary peer-disabled:bg-fill-disabled' />
    <span className='absolute left-[2px] top-[2px] h-2xs w-2xs rounded-circle bg-fill-white shadow-dropdown transition-transform peer-checked:translate-x-2xs' />
  </label>
));

Toggle.displayName = 'Toggle';
