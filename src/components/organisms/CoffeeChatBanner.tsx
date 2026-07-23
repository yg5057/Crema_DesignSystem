import { HTMLAttributes } from 'react';
import { Badge } from '@/components/atoms';
import { StarRating } from '@/components/molecules';

export interface CoffeeChatBannerProps extends HTMLAttributes<HTMLElement> {
  /** 분야 (예: 디자인) */
  category: string;
  /** 주제 태그 목록 (· 로 구분 표시) */
  tags?: string[];
  /** 커피챗 제목 */
  title: string;
  /** 별점 (0–5) */
  rating?: number;
  /** 후기 개수 */
  count?: number;
  /** 하단 키워드 칩 목록 */
  keywords?: string[];
}

/** 커피챗 상세 상단 배너: 분야/태그 + 제목 + 별점 + 키워드 */
export function CoffeeChatBanner({ category, tags = [], title, rating, count, keywords = [], className = '', ...props }: CoffeeChatBannerProps) {
  return (
    <section className={`flex flex-col gap-3xs bg-fill-banner-yellow px-7xl py-2xl ${className}`} {...props}>
      <p className='flex items-center gap-5xs text-label4-medium text-label-subtle'>
        <span className='text-label4-semibold'>{category}</span>
        {tags.length > 0 && (
          <>
            <span className='h-4xs w-[1px] bg-fill-light' aria-hidden />
            <span>{tags.join(' · ')}</span>
          </>
        )}
      </p>

      <h2 className='text-title2-bold text-label-deep'>{title}</h2>

      {rating !== undefined && <StarRating value={rating} showValue count={count} />}

      {keywords.length > 0 && (
        <div className='mt-5xs flex flex-wrap gap-5xs'>
          {keywords.map((keyword) => (
            <Badge key={keyword} variant='plain' shape='rounded' size='lg'>
              {keyword}
            </Badge>
          ))}
        </div>
      )}
    </section>
  );
}
