import { HTMLAttributes, ReactNode } from 'react';

/** 모카포트 라인 일러스트 (기본 아이콘) */
function MokaPot({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 64 64' fill='none' stroke='#C7C7C7' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' aria-hidden>
      <path d='M29 5c-2 2 2 4 0 6' />
      <path d='M40 13l4-4v6' />
      <path d='M24 15h16l3 13H21l3-13Z' />
      <path d='M46 30h5v9h-5' />
      <path d='M21 28h22l3 23H18l3-23Z' />
    </svg>
  );
}

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  message?: string;
  /** 기본 모카포트 일러스트 대체 */
  icon?: ReactNode;
}

/** 콘텐츠가 없을 때 표시하는 빈 상태 카드 */
export function EmptyState({ message = '따뜻한 대화가 당신을 기다리고 있어요.', icon, className = '', ...props }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3xs rounded-md bg-fill-white px-xl py-7xl ${className}`} {...props}>
      {icon ?? <MokaPot />}
      <p className='text-label4-medium text-label-subtle'>{message}</p>
    </div>
  );
}
