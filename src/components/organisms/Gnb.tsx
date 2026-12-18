'use client';

import { HTMLAttributes, ReactNode } from 'react';
import { Bell, CircleUserRound } from 'lucide-react';
import { Badge, Button } from '@/components/atoms';

export interface GnbUser {
  name: string;
  role: '선배' | '후배';
}

export interface GnbProps extends HTMLAttributes<HTMLElement> {
  /** 로그인 사용자. 없으면 로그인 버튼 표시 */
  user?: GnbUser;
  /** 메뉴 옆 말풍선 홍보 문구 */
  promo?: string;
  /** 좁은 화면용: 로고 아이콘만 + 메뉴를 pill 버튼으로 */
  compact?: boolean;
  /** 선배 찾기 메뉴 표시 여부 */
  showMenu?: boolean;
  onLogin?: () => void;
  onMenuClick?: () => void;
  homeHref?: string;
  notificationIcon?: ReactNode;
  profileIcon?: ReactNode;
}

/** 글로벌 내비게이션 바 */
export function Gnb({ user, promo, compact = false, showMenu = true, onLogin, onMenuClick, homeHref = '#', notificationIcon, profileIcon, className = '', ...props }: GnbProps) {
  return (
    <header className={`flex h-7xl w-full items-center justify-between border-b-sm border-line-subtler bg-fill-white px-xl ${className}`} {...props}>
      <div className='flex items-center gap-3xs'>
        <a href={homeHref} className='inline-flex items-center gap-5xs' aria-label='Crema 홈'>
          <img src='/assets/img/Crema_logoSet-08.png' alt='' className='h-2xs w-auto' aria-hidden />
          {!compact && <img src='/assets/img/Crema_logoSet-10.png' alt='Crema' className='h-3xs w-auto' />}
        </a>

        {showMenu && (
          <>
            <span className='h-3xs w-[1px] bg-fill-disabled' aria-hidden />
            {compact ? (
              <Button variant='secondary' size='sm' shape='pill' onClick={onMenuClick}>
                선배 찾기
              </Button>
            ) : (
              <button type='button' onClick={onMenuClick} className='text-label4-bold text-label-deep transition-colors hover:text-label-primary'>
                선배 찾기
              </button>
            )}
          </>
        )}

        {promo && !compact && (
          <span className='relative ml-5xs inline-flex rounded-2xs bg-fill-selected-orange px-4xs py-6xs text-label5-semibold text-label-strong'>
            <span aria-hidden className='absolute left-[-3px] top-1/2 h-5xs w-5xs -translate-y-1/2 rotate-45 bg-fill-selected-orange' />
            {promo}
          </span>
        )}
      </div>

      <div className='flex items-center gap-4xs'>
        {user ? (
          <>
            <button type='button' aria-label='알림' className='text-fill-light transition-colors hover:text-label-subtle'>
              {notificationIcon ?? <Bell size={20} />}
            </button>
            <span className='inline-flex items-center gap-5xs'>
              {profileIcon ?? <CircleUserRound size={24} className='text-fill-light' aria-hidden />}
              {!compact && (
                <>
                  <span className='text-label4-semibold text-label-strong'>{user.name}</span>
                  <Badge variant={user.role === '후배' ? 'success' : 'warning'} size='sm'>
                    {user.role}
                  </Badge>
                </>
              )}
            </span>
          </>
        ) : (
          <Button variant='white' size='sm' onClick={onLogin}>
            로그인
          </Button>
        )}
      </div>
    </header>
  );
}
