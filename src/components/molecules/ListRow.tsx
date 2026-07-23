import { HTMLAttributes, ReactNode } from 'react';
import { Calendar, Clock } from 'lucide-react';

export type ListRowState = 'active' | 'default' | 'disabled';

export interface ListRowProps extends HTMLAttributes<HTMLDivElement> {
  /** 닉네임 (열 글자까지) */
  name: string;
  /** 날짜 (예: 25.08.26 (수)) */
  date?: string;
  /** 시간 (예: 19:00 ~ 19:30 (30분)) */
  time?: string;
  /** active: 입장 가능(주황 강조), disabled: 지난 항목 */
  state?: ListRowState;
  /** 우측 액션 버튼 영역 */
  actions?: ReactNode;
}

/** 아바타 + 닉네임 + 일시 + 액션으로 구성된 리스트 행. */
export function ListRow({ name, date, time, state = 'default', actions, className = '', ...props }: ListRowProps) {
  const disabled = state === 'disabled';
  const meta = disabled ? 'text-label-subtler' : state === 'active' ? 'text-label-primary' : 'text-label-subtle';

  return (
    <div
      className={`flex w-full items-center gap-3xs rounded-sm px-3xs py-4xs shadow-card ${disabled ? 'bg-fill-footer-gray' : 'bg-fill-white'} ${className}`}
      {...props}
    >
      <span
        className={`h-3xl w-3xl shrink-0 rounded-circle bg-fill-disabled ${state === 'active' ? 'border-md border-line-primary' : ''}`}
        aria-hidden
      />
      <span className={`w-[160px] shrink-0 truncate text-label3-semibold ${disabled ? 'text-label-subtler' : 'text-label-deep'}`}>{name}</span>
      {date && (
        <span className={`inline-flex items-center gap-6xs text-label4-medium ${meta}`}>
          <Calendar size={14} />
          {date}
        </span>
      )}
      {time && (
        <span className={`inline-flex items-center gap-6xs text-label4-medium ${meta}`}>
          <Clock size={14} />
          {time}
        </span>
      )}
      {actions && <div className='ml-auto flex shrink-0 items-center gap-4xs'>{actions}</div>}
    </div>
  );
}
