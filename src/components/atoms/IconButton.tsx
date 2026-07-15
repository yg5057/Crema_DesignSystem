'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

export type IconButtonVariant = 'default' | 'primary' | 'danger' | 'ghost';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  'aria-label': string;
}

const variants: Record<IconButtonVariant, string> = {
  default: 'bg-fill-input-gray text-label-strong hover:bg-fill-disabled',
  primary: 'bg-fill-primary text-label-white hover:bg-fill-active',
  danger: 'bg-red-500 text-label-white hover:bg-red-600',
  ghost: 'bg-transparent text-label-subtle hover:bg-fill-input-gray',
};

const sizes: Record<IconButtonSize, string> = {
  sm: 'h-md w-md', // 32px
  md: 'h-xl w-xl', // 40px
  lg: 'h-3xl w-3xl', // 48px
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({ variant = 'default', size = 'md', className = '', children, ...props }, ref) => (
  <button
    ref={ref}
    type='button'
    className={`inline-flex items-center justify-center rounded-circle transition-colors disabled:cursor-not-allowed disabled:bg-fill-disabled disabled:text-label-subtler ${variants[variant]} ${sizes[size]} ${className}`}
    {...props}
  >
    {children}
  </button>
));

IconButton.displayName = 'IconButton';
