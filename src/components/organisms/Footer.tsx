import { HTMLAttributes } from 'react';

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  links?: string[];
  email?: string;
  phone?: string;
  /** 우측 회사 정보 (줄 단위) */
  info?: string[];
  copyright?: string;
  onLinkClick?: (link: string) => void;
}

const DEFAULT_LINKS = ['이용약관', '개인정보처리방침', '고객센터', '운영정책'];

const DEFAULT_INFO = [
  '(주)커피와커밋 | 대표 : 권재은',
  '서울특별시 마포구 상암로 210, B동 8층 (상암동, 디지털타워) | 사업자등록번호 : 201-85-43210',
  '통신판매업 신고 : 제 2025-서울마포-0321호 | 직업정보제공사업 : 서울 마포 제 2010-3호',
];

/** 사이트 푸터: 정책 링크 + 문의 채널 + 회사 정보 */
export function Footer({
  links = DEFAULT_LINKS,
  email = 'CremaCoffee2025@gmail.com',
  phone = '02-0000-0000',
  info = DEFAULT_INFO,
  copyright = '© 2025 Crema. All rights reserved.',
  onLinkClick,
  className = '',
  ...props
}: FooterProps) {
  return (
    <footer className={`bg-fill-footer-gray px-7xl py-xl ${className}`} {...props}>
      <div className='flex flex-wrap justify-between gap-xl'>
        <div className='flex flex-col gap-3xs'>
          <nav className='flex items-center gap-3xs' aria-label='푸터 링크'>
            {links.map((link) => (
              <button key={link} type='button' onClick={() => onLinkClick?.(link)} className='text-label4-semibold text-label-strong transition-colors hover:text-label-primary'>
                {link}
              </button>
            ))}
          </nav>

          <div className='flex flex-wrap gap-5xs'>
            <span className='inline-flex h-lg items-center gap-5xs rounded-2xs border-sm border-line-subtler bg-fill-white px-4xs'>
              <span className='text-label5-medium text-label-subtle'>이메일 문의</span>
              <span className='text-label5-semibold text-label-strong'>{email}</span>
            </span>
            <span className='inline-flex h-lg items-center gap-5xs rounded-2xs border-sm border-line-subtler bg-fill-white px-4xs'>
              <span className='text-label5-medium text-label-subtle'>고객센터</span>
              <span className='text-label5-semibold text-label-strong'>{phone}</span>
            </span>
          </div>
        </div>

        <div className='flex flex-col gap-6xs'>
          {info.map((line) => (
            <p key={line} className='text-caption3 text-label-subtler'>
              {line}
            </p>
          ))}
        </div>
      </div>

      <p className='mt-xl text-caption3 text-label-subtler'>{copyright}</p>
    </footer>
  );
}
