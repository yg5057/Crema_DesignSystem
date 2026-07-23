import { HTMLAttributes } from 'react';
import { Button } from '@/components/atoms';

export interface NotFoundProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  description?: string;
  onHome?: () => void;
  onBack?: () => void;
}

const DEFAULT_DESCRIPTION =
  '죄송합니다. 페이지를 찾을 수 없습니다.\n존재하지 않는 주소를 입력하셨거나,\n요청하신 페이지의 주소가 변경 또는 삭제되어 찾을 수 없습니다.';

/** 404 에러 페이지: HCRDotum 타이틀 + 안내 문구 + 쏟아진 컵 일러스트 */
export function NotFound({ title = '404 Error', description = DEFAULT_DESCRIPTION, onHome, onBack, className = '', ...props }: NotFoundProps) {
  return (
    <section className={`flex flex-wrap items-center justify-center gap-3xl px-xl py-3xl ${className}`} {...props}>
      <div className='flex flex-col gap-xs'>
        <h2 className='font-dotum text-[56px] font-bold leading-none text-label-primary'>{title}</h2>
        <p className='whitespace-pre-line text-label4-medium leading-relaxed text-label-subtle'>{description}</p>
        <div className='flex gap-5xs'>
          <Button variant='secondary' size='sm' onClick={onHome}>
            메인으로
          </Button>
          <Button size='sm' onClick={onBack}>
            이전으로
          </Button>
        </div>
      </div>

      <img src='/assets/img/404_logo.png' alt='' className='w-[280px]' aria-hidden />
    </section>
  );
}
