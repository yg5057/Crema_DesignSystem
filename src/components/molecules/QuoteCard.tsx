import { HTMLAttributes, ReactNode } from 'react';

export interface QuoteCardProps extends HTMLAttributes<HTMLDivElement> {
  /** 카드 제목 */
  title: string;
  /** 제목 우측 뱃지 등 보조 요소 */
  extra?: ReactNode;
}

/** 왼쪽 주황 바가 있는 인용/하이라이트 카드. */
export function QuoteCard({ title, extra, className = '', children, ...props }: QuoteCardProps) {
  return (
    <div className={`w-full rounded-r-xs border-l-4 border-line-primary bg-fill-white p-3xs shadow-card ${className}`} {...props}>
      <div className='flex items-center justify-between gap-4xs'>
        <h3 className='text-label3-semibold text-label-deep'>{title}</h3>
        {extra}
      </div>
      {children && <p className='mt-5xs text-label5-medium leading-relaxed text-label-subtle'>{children}</p>}
    </div>
  );
}
