import { HTMLAttributes } from 'react';

export type DividerColor = 'subtler' | 'subtle' | 'light' | 'medium' | 'strong' | 'white';
export type DividerWeight = 'sm' | 'md' | 'lg';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  color?: DividerColor;
  weight?: DividerWeight;
}

const colors: Record<DividerColor, string> = {
  subtler: 'bg-line-subtler',
  subtle: 'bg-line-subtle',
  light: 'bg-line-light',
  medium: 'bg-line-medium',
  strong: 'bg-line-strong',
  white: 'bg-line-white',
};

const weights: Record<DividerWeight, string> = {
  sm: 'h-[1px]',
  md: 'h-[1.5px]',
  lg: 'h-[2px]',
};

export function Divider({ color = 'subtler', weight = 'sm', className = '', ...props }: DividerProps) {
  return <hr className={`w-full border-0 ${colors[color]} ${weights[weight]} ${className}`} {...props} />;
}
