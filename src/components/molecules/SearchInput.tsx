'use client';

import { InputHTMLAttributes, ReactNode, forwardRef } from 'react';
import { Search } from 'lucide-react';

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** pill: 둥근 알약형(아이콘 우측), bar: 큰 검색바(아이콘 좌측) */
  shape?: 'pill' | 'bar';
  /** pill 전용 톤: gray(회색 채움) / white(흰 배경 + 테두리) */
  tone?: 'gray' | 'white';
  searchIcon?: ReactNode;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ shape = 'pill', tone = 'gray', searchIcon, className = '', ...props }, ref) => {
    if (shape === 'bar') {
      return (
        <label className={`flex h-3xl w-full items-center gap-5xs rounded-xs bg-fill-input-gray px-3xs ${className}`}>
          {searchIcon ?? <Search size={18} className='shrink-0 text-label-subtle' />}
          <input
            ref={ref}
            type='search'
            className='h-full w-full bg-transparent text-label3-medium text-label-deep outline-none placeholder:text-label-subtler'
            {...props}
          />
        </label>
      );
    }

    return (
      <label
        className={`flex h-xl w-full items-center gap-5xs rounded-circle px-3xs ${
          tone === 'gray' ? 'bg-fill-input-gray' : 'border-sm border-line-subtler bg-fill-white'
        } ${className}`}
      >
        <input
          ref={ref}
          type='search'
          className='h-full w-full bg-transparent text-label4-medium text-label-deep outline-none placeholder:text-label-subtler'
          {...props}
        />
        {searchIcon ?? <Search size={16} className='shrink-0 text-label-subtle' />}
      </label>
    );
  },
);

SearchInput.displayName = 'SearchInput';
