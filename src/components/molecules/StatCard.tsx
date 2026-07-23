import { HTMLAttributes, ReactNode } from 'react';

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  /** 상단 라벨 (주황 아웃라인 뱃지) */
  label: string;
  /** 주요 수치 (예: 00건, 0.0점) */
  value: ReactNode;
  /** 수치 우측 보조 요소 (별점, 아이콘 등) */
  extra?: ReactNode;
}

/** 라벨 뱃지 + 수치로 구성된 통계 카드. */
export function StatCard({ label, value, extra, className = '', ...props }: StatCardProps) {
  return (
    <div className={`flex w-[220px] flex-col gap-5xs rounded-xs border-sm border-line-subtler bg-fill-white p-3xs ${className}`} {...props}>
      <span className='self-start rounded-circle border-sm border-line-primary px-5xs py-[3px] text-label5-semibold text-label-primary'>
        {label}
      </span>
      <div className='flex items-center justify-between'>
        <span className='text-title3 text-label-deep'>{value}</span>
        {extra}
      </div>
    </div>
  );
}
