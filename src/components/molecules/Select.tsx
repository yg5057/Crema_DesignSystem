'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/** 점 표시가 있는 드롭다운 셀렉트. */
export function Select({ options, value, onChange, placeholder = '-', className = '' }: SelectProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  return (
    <div className={`relative inline-flex w-[120px] ${className}`} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button
        type='button'
        aria-haspopup='listbox'
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className='flex h-md w-full items-center gap-6xs rounded-2xs border-sm border-line-subtler bg-fill-white px-5xs text-label5-medium text-label-strong'
      >
        <span className={`h-6xs w-6xs shrink-0 rounded-circle ${selected ? 'bg-fill-primary' : 'bg-fill-light'}`} aria-hidden />
        <span className='flex-1 text-left'>{selected?.label ?? placeholder}</span>
        <ChevronDown size={14} className={`shrink-0 text-label-subtle transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          role='listbox'
          className='absolute left-0 top-[calc(100%+4px)] z-10 w-full overflow-hidden rounded-2xs border-sm border-line-subtler bg-fill-white py-6xs shadow-dropdown'
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role='option' aria-selected={isSelected}>
                <button
                  type='button'
                  onClick={() => {
                    onChange?.(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-6xs px-5xs py-6xs text-left text-label5-medium transition-colors hover:bg-fill-footer-gray ${
                    isSelected ? 'bg-fill-selected-orange text-label-active' : 'text-label-subtle'
                  }`}
                >
                  <span className={`h-6xs w-6xs shrink-0 rounded-circle ${isSelected ? 'bg-fill-primary' : 'bg-fill-light'}`} aria-hidden />
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
