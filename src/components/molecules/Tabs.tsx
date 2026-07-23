'use client';

import { Badge } from '@/components/atoms';

export interface TabItem {
  key: string;
  label: string;
  /** 라벨 옆 카운트 뱃지 */
  count?: number;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange?: (key: string) => void;
  className?: string;
}

/** 박스형 탭. 활성 탭은 진한 텍스트 + 주황 하단 바로 표시됩니다. */
export function Tabs({ items, value, onChange, className = '' }: TabsProps) {
  return (
    <div role='tablist' className={`flex gap-4xs ${className}`}>
      {items.map((item) => {
        const active = item.key === value;
        return (
          <button
            key={item.key}
            role='tab'
            aria-selected={active}
            onClick={() => onChange?.(item.key)}
            className={`relative inline-flex h-3xl flex-1 items-center justify-center gap-5xs overflow-hidden rounded-2xs border-sm bg-fill-white px-3xs transition-colors ${
              active ? 'border-line-strong text-label-deep' : 'border-line-subtler text-label-subtler'
            }`}
          >
            <span className={active ? 'text-label3-semibold' : 'text-label3-medium'}>{item.label}</span>
            {item.count !== undefined && <Badge variant='count'>{item.count}</Badge>}
            {active && <span className='absolute inset-x-0 bottom-0 h-6xs bg-fill-primary' aria-hidden />}
          </button>
        );
      })}
    </div>
  );
}
