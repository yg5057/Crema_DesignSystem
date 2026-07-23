import { ButtonHTMLAttributes, forwardRef } from 'react';

type Variant = 'primary' | 'secondary' | 'white' | 'soft' | 'ghost';
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type Shape = 'square' | 'pill';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** square: 모서리 8px, pill: 완전 라운드 */
  shape?: Shape;
  /** 부모 너비를 가득 채움 */
  fullWidth?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-6xs whitespace-nowrap transition-colors ' +
  'focus-visible:outline focus-visible:outline-lg focus-visible:outline-offset-2 focus-visible:outline-line-primary ' +
  'disabled:cursor-not-allowed disabled:bg-fill-disabled disabled:text-label-subtler disabled:border-none';

const variants: Record<Variant, string> = {
  primary: 'bg-fill-primary text-label-white hover:bg-fill-active',
  secondary: 'border-md border-line-primary bg-fill-white text-label-primary hover:bg-fill-selected-orange',
  white: 'border-sm border-line-subtler bg-fill-white text-label-strong hover:bg-fill-footer-gray',
  soft: 'bg-fill-selected-orange text-label-primary hover:bg-orange-200',
  ghost: 'bg-transparent text-label hover:bg-fill-input-gray',
};

const sizes: Record<Size, string> = {
  xs: 'h-sm px-5xs text-label5-semibold',
  sm: 'h-md px-4xs text-label4-semibold',
  md: 'h-xl px-3xs text-label3-semibold',
  lg: 'h-3xl px-xs text-label1-semibold',
  xl: 'h-4xl px-sm text-label1-semibold',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', shape = 'square', fullWidth = false, className = '', ...props }, ref) => (
    <button
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${shape === 'pill' ? 'rounded-circle' : 'rounded-xs'} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  ),
);

Button.displayName = 'Button';
