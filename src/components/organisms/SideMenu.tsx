'use client';

import { HTMLAttributes, ReactNode, useState } from 'react';
import { ChevronDown, ChevronUp, CircleUserRound } from 'lucide-react';
import { Button, Divider } from '@/components/atoms';

export interface SideMenuItem {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

/** 사이드 메뉴 컨테이너 */
export function SideMenu({ className = '', children, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <nav className={`flex w-[280px] flex-col gap-3xs rounded-md bg-fill-white p-xs shadow-card ${className}`} {...props}>
      {children}
    </nav>
  );
}

export interface SideMenuProfileProps extends HTMLAttributes<HTMLDivElement> {
  /** 역할 라벨 (선배/후배) */
  role: string;
  nickname: string;
  /** 보유 포인트 */
  point?: number;
  /** 하단 액션 버튼 라벨 (예: 커피챗 편집, 선배 신청하기) */
  actionLabel?: string;
  onAction?: () => void;
  avatar?: ReactNode;
}

/** 사이드 메뉴 상단 프로필 영역: 아바타 + 역할/닉네임 + 포인트 + 액션 버튼 */
export function SideMenuProfile({ role, nickname, point, actionLabel, onAction, avatar, className = '', ...props }: SideMenuProfileProps) {
  return (
    <div className={`flex flex-col gap-3xs ${className}`} {...props}>
      <div className='flex items-center gap-4xs'>
        {avatar ?? <CircleUserRound size={48} className='shrink-0 text-fill-light' strokeWidth={1.2} aria-hidden />}
        <div className='flex flex-col gap-6xs'>
          <span className='text-label5-medium text-label-subtler'>{role}</span>
          <span className='text-label3-semibold text-label-deep'>{nickname}</span>
        </div>
      </div>

      {point !== undefined && (
        <p className='flex h-xl items-center justify-center gap-6xs rounded-2xs border-sm border-line-subtler'>
          <span className='flex h-3xs w-3xs items-center justify-center rounded-circle bg-fill-primary text-[9px] font-bold text-label-white' aria-hidden>
            P
          </span>
          <span className='text-label4-semibold text-label-strong'>{point.toLocaleString()}</span>
        </p>
      )}

      {actionLabel && (
        <Button variant='secondary' size='sm' fullWidth onClick={onAction}>
          {actionLabel}
        </Button>
      )}

      <Divider color='subtler' />
    </div>
  );
}

export interface SideMenuSectionProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  items: SideMenuItem[];
}

function MenuItemButton({ item }: { item: SideMenuItem }) {
  return (
    <button
      type='button'
      onClick={item.onClick}
      aria-pressed={item.active}
      className={`rounded-2xs px-4xs py-6xs text-left text-label4-medium transition-colors hover:bg-fill-footer-gray ${
        item.active ? 'text-label-primary' : 'text-label-subtle'
      }`}
    >
      {item.label}
    </button>
  );
}

/** 사이드 메뉴 섹션: 제목 + 항목 목록 */
export function SideMenuSection({ title, items, className = '', ...props }: SideMenuSectionProps) {
  return (
    <div className={`flex flex-col gap-6xs ${className}`} {...props}>
      {title && <p className='px-6xs py-6xs text-label3-semibold text-label-deep'>{title}</p>}
      {items.map((item) => (
        <MenuItemButton key={item.label} item={item} />
      ))}
    </div>
  );
}

export interface SideMenuCollapsibleProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  items: SideMenuItem[];
  defaultOpen?: boolean;
  indicator?: ReactNode;
}

/** 사이드 메뉴 접이식 섹션: 제목 클릭으로 펼침/접힘 */
export function SideMenuCollapsible({ title, items, defaultOpen = true, indicator, className = '', ...props }: SideMenuCollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`flex flex-col gap-6xs ${className}`} {...props}>
      <button
        type='button'
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className='flex items-center justify-between rounded-2xs px-6xs py-6xs text-label5-semibold text-label-strong transition-colors hover:bg-fill-footer-gray'
      >
        {title}
        {indicator ? <span aria-hidden className={open ? '' : 'rotate-180'}>{indicator}</span> : open ? <ChevronUp size={14} aria-hidden /> : <ChevronDown size={14} aria-hidden />}
      </button>
      {open && items.map((item) => <MenuItemButton key={item.label} item={item} />)}
    </div>
  );
}
