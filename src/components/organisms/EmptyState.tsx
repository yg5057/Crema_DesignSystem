import { HTMLAttributes, ReactNode } from 'react';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  message?: string;
  /** 기본 모카포트 일러스트 대체 */
  icon?: ReactNode;
}

/** 콘텐츠가 없을 때 표시하는 빈 상태 카드 */
export function EmptyState({ message = '따뜻한 대화가 당신을 기다리고 있어요.', icon, className = '', ...props }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3xs rounded-md bg-fill-white px-xl py-7xl ${className}`} {...props}>
      {icon ?? <img src='/assets/img/empty_logo.png' alt='' className='w-[140px]' aria-hidden />}
      <p className='text-label4-medium text-label-subtle'>{message}</p>
    </div>
  );
}
