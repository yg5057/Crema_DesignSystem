import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 시각적 스타일 (semantic 토큰 기반) */
  variant?: Variant;
  /** 크기 (spacing/typography 토큰 기반) */
  size?: Size;
}

const base =
  "inline-flex items-center justify-center rounded-xs transition-colors " +
  "focus-visible:outline focus-visible:outline-lg focus-visible:outline-offset-2 focus-visible:outline-line-primary " +
  "disabled:cursor-not-allowed disabled:bg-fill-disabled disabled:text-label-subtler disabled:border-none";

const variants: Record<Variant, string> = {
  primary: "bg-fill-primary text-label-white hover:bg-fill-active",
  secondary:
    "border-md border-line-primary bg-fill-white text-label-primary hover:bg-fill-selected-orange",
  ghost: "bg-transparent text-label hover:bg-fill-input-gray",
};

const sizes: Record<Size, string> = {
  sm: "h-md px-4xs text-label4-semibold",
  md: "h-xl px-3xs text-label3-semibold",
  lg: "h-3xl px-xs text-label1-semibold",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", ...props }, ref) => (
    <button
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
);

Button.displayName = "Button";
