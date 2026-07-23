import { Star } from 'lucide-react';

export interface StarRatingProps {
  /** 별점 (0–5, 0.5 단위) */
  value: number;
  /** 별 크기 (px) */
  size?: number;
  /** 우측에 수치 표시 (예: 4.5) */
  showValue?: boolean;
  /** 후기 개수 (showValue와 함께 "4.5 (10)" 형태로 표시) */
  count?: number;
  className?: string;
}

export function StarRating({ value, size = 20, showValue = false, count, className = '' }: StarRatingProps) {
  const clamped = Math.min(5, Math.max(0, value));

  return (
    <div className={`inline-flex items-center gap-5xs ${className}`} aria-label={`별점 ${clamped}점 (5점 만점)`}>
      <div className='flex items-center gap-[2px]'>
        {Array.from({ length: 5 }, (_, i) => {
          const fillRatio = Math.min(1, Math.max(0, clamped - i));
          return (
            <span key={i} className='relative inline-flex' style={{ width: size, height: size }}>
              <Star size={size} className='absolute fill-fill-light text-fill-light' />
              {fillRatio > 0 && (
                <span className='absolute overflow-hidden' style={{ width: size * fillRatio, height: size }}>
                  <Star size={size} className='fill-fill-primary text-fill-primary' />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className='text-label4-semibold text-label-strong'>
          {clamped.toFixed(1)}
          {count !== undefined && <span className='ml-6xs text-label4-medium text-label-subtler'>({count})</span>}
        </span>
      )}
    </div>
  );
}
