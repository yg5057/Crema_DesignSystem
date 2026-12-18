'use client';

import { ReactNode, useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { Button, IconButton } from '@/components/atoms';

export interface ModalProps {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
}

/** 공통 팝업. PC 및 모바일에서 동일한 내용과 동작을 제공한다. */
export function Modal({ open, title, children, onClose, confirmLabel, cancelLabel = '확인', onConfirm }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className='m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[408px] overflow-y-auto rounded-2xs bg-fill-white backdrop:bg-dim-medium'
    >
      <div className='flex justify-end px-3xs pt-5xs'>
        <IconButton aria-label='닫기' variant='ghost' size='sm' onClick={onClose}><X size={24} aria-hidden /></IconButton>
      </div>
      <div className='flex flex-col items-center gap-5xs px-3xs py-4xs text-center'>
        <h2 id={titleId} className='text-label3-semibold text-label-active'>{title}</h2>
        <div className='py-3xs text-body1 text-label'>{children}</div>
      </div>
      <div className='flex justify-center gap-5xs px-3xs pb-xs pt-2xs tablet:px-3xl'>
        <Button type='button' variant='white' size='md' className='flex-1' onClick={onClose}>{cancelLabel}</Button>
        {confirmLabel && <Button type='button' size='md' className='flex-1 bg-fill-active!' onClick={onConfirm ?? onClose}>{confirmLabel}</Button>}
      </div>
    </dialog>
  );
}
