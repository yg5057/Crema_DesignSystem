'use client';

import { TextareaHTMLAttributes, forwardRef, useState } from 'react';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** maxLength와 함께 우측 하단에 글자 수 카운터 표시 */
  showCount?: boolean;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ showCount = true, maxLength, rows = 4, className = '', onChange, defaultValue, value, ...props }, ref) => {
    const [innerLength, setInnerLength] = useState(String(defaultValue ?? '').length);
    const length = value !== undefined ? String(value).length : innerLength;

    return (
      <div
        className={`flex w-full flex-col rounded-2xs border-sm border-line-subtler bg-fill-white px-4xs py-5xs transition-colors focus-within:border-line-strong ${className}`}
      >
        <textarea
          ref={ref}
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          onChange={(e) => {
            setInnerLength(e.target.value.length);
            onChange?.(e);
          }}
          className='w-full resize-none bg-transparent text-label4-medium leading-relaxed text-label-deep outline-none placeholder:text-label-subtler'
          {...props}
        />
        {showCount && maxLength && (
          <span className='self-end text-caption3 text-label-subtler'>
            {length}/{maxLength}
          </span>
        )}
      </div>
    );
  },
);

TextArea.displayName = 'TextArea';
