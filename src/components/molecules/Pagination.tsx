'use client';

import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import { ReactNode } from 'react';

export interface PaginationProps {
  /** 현재 페이지 (1부터 시작) */
  page: number;
  totalPages: number;
  onChange?: (page: number) => void;
  /** 한 번에 표시할 페이지 수 */
  windowSize?: number;
  className?: string;
  nextIcon?: ReactNode;
}

export function Pagination({ page, totalPages, onChange, windowSize = 5, className = '', nextIcon }: PaginationProps) {
  const windowStart = Math.floor((page - 1) / windowSize) * windowSize + 1;
  const windowEnd = Math.min(windowStart + windowSize - 1, totalPages);
  const pages = Array.from({ length: windowEnd - windowStart + 1 }, (_, i) => windowStart + i);
  const hasPrev = windowStart > 1;
  const hasNext = windowEnd < totalPages;

  return (
    <nav aria-label='페이지네이션' className={`flex items-center gap-5xs ${className}`}>
      {hasPrev && (
        <button
          type='button'
          aria-label='이전 페이지 묶음'
          onClick={() => onChange?.(windowStart - 1)}
          className='inline-flex h-md w-md items-center justify-center rounded-circle text-label-subtle transition-colors hover:bg-fill-input-gray'
        >
          {nextIcon ? <span className='rotate-180' aria-hidden>{nextIcon}</span> : <ChevronsLeft size={16} />}
        </button>
      )}
      {pages.map((p) => (
        <button
          key={p}
          type='button'
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange?.(p)}
          className={`inline-flex h-md w-md items-center justify-center rounded-circle text-label4-medium transition-colors ${
            p === page ? 'bg-fill-primary text-label-white' : 'text-label-subtle hover:bg-fill-input-gray'
          }`}
        >
          {p}
        </button>
      ))}
      {hasNext && (
        <button
          type='button'
          aria-label='다음 페이지 묶음'
          onClick={() => onChange?.(windowEnd + 1)}
          className='inline-flex h-md w-md items-center justify-center rounded-circle text-label-subtle transition-colors hover:bg-fill-input-gray'
        >
          {nextIcon ?? <ChevronsRight size={16} />}
        </button>
      )}
    </nav>
  );
}
