import { HTMLAttributes, ReactNode } from 'react';
import { Divider } from '@/components/atoms';
import { Pagination, StarRating } from '@/components/molecules';

export interface Review {
  id: string | number;
  /** 별점 (0–5, 0.5 단위) */
  rating: number;
  content: ReactNode;
  author?: string;
  date?: string;
}

export interface ReviewItemProps extends HTMLAttributes<HTMLElement> {
  review: Review;
}

/** 리뷰 한 건: 별점 + 내용 + 작성자/날짜 */
export function ReviewItem({ review, className = '', ...props }: ReviewItemProps) {
  return (
    <article className={`flex flex-col gap-4xs py-xs ${className}`} {...props}>
      <StarRating value={review.rating} showValue />
      <p className='whitespace-pre-line text-label4-medium leading-relaxed text-label-strong'>{review.content}</p>
      {(review.author || review.date) && (
        <p className='flex items-center gap-5xs text-caption3 text-label-subtler'>
          {review.author && <span>{review.author}</span>}
          {review.author && review.date && <span className='h-[10px] w-[1px] bg-fill-disabled' aria-hidden />}
          {review.date && <span>{review.date}</span>}
        </p>
      )}
    </article>
  );
}

export interface ReviewListProps extends HTMLAttributes<HTMLElement> {
  reviews: Review[];
  /** 현재 페이지 (1부터). totalPages와 함께 넘기면 하단 페이지네이션 표시 */
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

/** 리뷰 목록: 구분선으로 나눈 리뷰 + 하단 페이지네이션 */
export function ReviewList({ reviews, page, totalPages, onPageChange, className = '', ...props }: ReviewListProps) {
  return (
    <section className={`flex flex-col ${className}`} {...props}>
      {reviews.map((review, i) => (
        <div key={review.id}>
          {i > 0 && <Divider color='subtler' />}
          <ReviewItem review={review} />
        </div>
      ))}

      {page !== undefined && totalPages !== undefined && (
        <div className='mt-xs flex justify-center'>
          <Pagination page={page} totalPages={totalPages} onChange={(p) => onPageChange?.(p)} />
        </div>
      )}
    </section>
  );
}
