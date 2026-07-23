'use client';

import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 에러 상태. 문자열이면 에러 메시지로 표시 */
  error?: boolean | string;
  /** 입력창 아래 도움말 */
  helper?: string;
  /** maxLength와 함께 우측에 글자 수 카운터 표시 */
  showCount?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ error, helper, showCount = false, maxLength, className = '', onChange, defaultValue, value, ...props }, ref) => {
    const [innerLength, setInnerLength] = useState(String(defaultValue ?? '').length);
    const length = value !== undefined ? String(value).length : innerLength;
    const hasError = Boolean(error);

    return (
      <div className={`w-full ${className}`}>
        <div
          className={`flex h-xl items-center gap-5xs rounded-2xs border-sm bg-fill-white px-4xs transition-colors focus-within:border-line-strong has-[input:disabled]:bg-fill-input-gray ${
            hasError ? 'border-line-error' : 'border-line-subtler'
          }`}
        >
          <input
            ref={ref}
            value={value}
            defaultValue={defaultValue}
            maxLength={maxLength}
            onChange={(e) => {
              setInnerLength(e.target.value.length);
              onChange?.(e);
            }}
            className='h-full w-full bg-transparent text-label4-medium text-label-deep outline-none placeholder:text-label-subtler disabled:cursor-not-allowed'
            {...props}
          />
          {showCount && maxLength && (
            <span className='shrink-0 text-caption3 text-label-subtler'>
              {length}/{maxLength}
            </span>
          )}
          {hasError && <AlertCircle size={16} className='shrink-0 fill-red-500 text-label-white' />}
        </div>
        {hasError && typeof error === 'string' ? (
          <p className='mt-6xs text-caption3 text-label-error'>{error}</p>
        ) : (
          helper && <p className='mt-6xs text-caption3 text-label-subtler'>{helper}</p>
        )}
      </div>
    );
  },
);

TextField.displayName = 'TextField';
