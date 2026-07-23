'use client';

import { CheckCircle2 } from 'lucide-react';

export interface FileUploadEmptyProps {
  message?: string;
  buttonText?: string;
  onRegister?: () => void;
  className?: string;
}

/** 등록된 파일이 없을 때의 업로드 영역. */
export function FileUploadEmpty({
  message = '아직 등록한 파일이 없습니다.',
  buttonText = '파일 등록',
  onRegister,
  className = '',
}: FileUploadEmptyProps) {
  return (
    <div
      className={`flex w-full flex-col items-center gap-4xs rounded-xs border-sm border-dashed border-line-subtle bg-fill-white px-3xs py-md ${className}`}
    >
      <p className='text-label4-medium text-label-strong'>{message}</p>
      <button
        type='button'
        onClick={onRegister}
        className='inline-flex h-md items-center rounded-2xs bg-fill-primary px-4xs text-label4-semibold text-label-white transition-colors hover:bg-fill-active'
      >
        {buttonText}
      </button>
    </div>
  );
}

export interface FileItemProps {
  /** 파일명 (예: 재직증명서 [pdf, 10MB]) */
  name: string;
  /** 인증 완료 여부 (체크 아이콘 색상: 완료 시 주황) */
  verified?: boolean;
  /** 우측 액션 버튼 텍스트 (예: 파일 변경, 인증 대기중) */
  actionLabel?: string;
  /** 액션 버튼 비활성화 (인증 대기중 등) */
  actionDisabled?: boolean;
  onAction?: () => void;
  /** 하단 안내 메시지 */
  message?: string;
  className?: string;
}

/** 등록된 파일 한 건을 표시하는 행. */
export function FileItem({ name, verified = false, actionLabel, actionDisabled = false, onAction, message, className = '' }: FileItemProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className='flex items-center gap-4xs'>
        <div className='flex h-xl flex-1 items-center justify-between rounded-2xs bg-fill-input-gray px-4xs'>
          <span className='text-label4-medium text-label-strong'>{name}</span>
          <CheckCircle2 size={18} className={`shrink-0 ${verified ? 'fill-fill-primary' : 'fill-fill-medium'} text-fill-white`} />
        </div>
        {actionLabel && (
          <button
            type='button'
            disabled={actionDisabled}
            onClick={onAction}
            className='inline-flex h-xl shrink-0 items-center rounded-2xs border-sm border-line-subtler bg-fill-white px-4xs text-label4-medium text-label-subtle transition-colors hover:border-line-subtle disabled:border-none disabled:bg-fill-input-gray disabled:text-label-subtler'
          >
            {actionLabel}
          </button>
        )}
      </div>
      {message && <p className='mt-5xs whitespace-pre-line text-center text-caption3 leading-relaxed text-label-error'>{message}</p>}
    </div>
  );
}
