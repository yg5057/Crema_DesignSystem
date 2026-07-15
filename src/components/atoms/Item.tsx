'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export const Item = forwardRef<HTMLButtonElement, ItemProps>(({ selected = false, className = '', children, ...props }, ref) => (
  <button
    ref={ref}
    type='button'
    aria-pressed={selected}
    className={`inline-flex items-center gap-5xs rounded-2xs px-5xs py-6xs transition-colors hover:bg-fill-input-gray ${selected ? 'text-label-strong' : 'text-label-subtler'} ${className}`}
    {...props}
  >
    <span className={`h-4xs w-4xs rounded-circle transition-colors ${selected ? 'bg-fill-primary' : 'bg-fill-light'}`} aria-hidden />
    <span className='text-label4-medium'>{children}</span>
  </button>
));

Item.displayName = 'Item';
