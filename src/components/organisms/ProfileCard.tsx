import { HTMLAttributes, ReactNode } from 'react';
import { Star, ThumbsUp, User } from 'lucide-react';

export interface ProfileCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  /** 아바타 노드. 없으면 회색 원 표시 */
  avatar?: ReactNode;
  /** 직무명 / 연차 / 회사명 등 요약 정보 */
  infos?: string[];
  /** 별점 (0–5) */
  rating?: number;
  /** 후기 개수 */
  ratingCount?: number;
  /** 커피챗 인원 수 */
  menteeCount?: number;
  /** 도움 됐어요 횟수 */
  helpedCount?: number;
}

function StatRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <p className='flex items-center gap-5xs text-label4-medium text-label-subtle'>
      {icon}
      {children}
    </p>
  );
}

/** 선배 프로필 요약 카드: 아바타 + 기본 정보 + 활동 통계 */
export function ProfileCard({ name, avatar, infos = [], rating, ratingCount, menteeCount, helpedCount, className = '', ...props }: ProfileCardProps) {
  const hasStats = rating !== undefined || menteeCount !== undefined || helpedCount !== undefined;

  return (
    <div className={`flex w-[300px] flex-col gap-3xs rounded-md bg-fill-white p-xs shadow-card ${className}`} {...props}>
      <div className='flex items-center gap-4xs'>
        {avatar ?? <span className='h-3xl w-3xl shrink-0 rounded-circle bg-fill-input-gray' aria-hidden />}
        <span className='text-title4 text-label-deep'>{name}</span>
      </div>

      {infos.length > 0 && (
        <ul className='flex flex-col gap-6xs'>
          {infos.map((info) => (
            <li key={info} className='flex items-center gap-5xs text-label4-medium text-label-subtle'>
              <span className='h-[3px] w-[3px] rounded-circle bg-fill-light' aria-hidden />
              {info}
            </li>
          ))}
        </ul>
      )}

      {hasStats && (
        <div className='flex flex-col gap-4xs rounded-xs bg-fill-footer-gray p-3xs'>
          {rating !== undefined && (
            <StatRow icon={<Star size={16} className='fill-fill-primary text-fill-primary' aria-hidden />}>
              <span className='text-label4-bold text-label-deep'>{rating.toFixed(1)}</span>
              {ratingCount !== undefined && <span className='text-label-subtler'>({ratingCount})</span>}
            </StatRow>
          )}
          {menteeCount !== undefined && (
            <StatRow icon={<User size={16} className='fill-fill-primary text-fill-primary' aria-hidden />}>
              <span className='text-label4-bold text-label-deep'>{menteeCount}</span> 명
            </StatRow>
          )}
          {helpedCount !== undefined && (
            <StatRow icon={<ThumbsUp size={16} className='fill-fill-primary text-fill-primary' aria-hidden />}>
              <span className='text-label4-bold text-label-deep'>{helpedCount}</span> 번 도움 됐어요
            </StatRow>
          )}
        </div>
      )}
    </div>
  );
}
