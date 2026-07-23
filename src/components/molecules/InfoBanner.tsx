import { HTMLAttributes } from 'react';

export interface InfoBannerItem {
  /** 행 라벨 (예: 대상, 상황, 내용) */
  label: string;
  content: string;
}

export interface InfoBannerProps extends HTMLAttributes<HTMLDivElement> {
  items: InfoBannerItem[];
}

/** 라벨 뱃지 + 설명 행으로 구성된 연주황 안내 배너. */
export function InfoBanner({ items, className = '', ...props }: InfoBannerProps) {
  return (
    <div className={`flex w-full flex-col gap-5xs rounded-xs bg-orange-50 p-3xs ${className}`} {...props}>
      {items.map((item) => (
        <div key={item.label} className='flex items-center gap-4xs'>
          <span className='inline-flex w-3xl shrink-0 items-center justify-center rounded-circle bg-fill-selected-orange py-[3px] text-label5-semibold text-label-primary'>
            {item.label}
          </span>
          <span className='text-label4-medium text-label-strong'>{item.content}</span>
        </div>
      ))}
    </div>
  );
}
