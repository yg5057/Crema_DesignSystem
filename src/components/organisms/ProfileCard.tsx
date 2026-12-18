import { HTMLAttributes, ReactNode } from 'react';
import { Star, ThumbsUp, User } from 'lucide-react';
import { Badge } from '@/components/atoms';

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
  /** 선배 찾기 카드의 커피챗 제목과 태그. 미지정 시 프로필 요약을 표시한다. */
  listing?: { title: string; tags: string[] };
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
export function ProfileCard({ name, avatar, infos = [], rating, ratingCount, menteeCount, helpedCount, listing, className = '', ...props }: ProfileCardProps) {
  const hasStats = rating !== undefined || menteeCount !== undefined || helpedCount !== undefined;

  if (listing) {
    return (
      <div role='article' aria-label={listing.title} className={`relative w-full rounded-t-2xs rounded-b-md bg-fill-white px-3xs pb-3xs pt-3xl shadow-card ${className}`} {...props}>
        <div className='absolute left-3xs top-3xs size-7xl overflow-hidden rounded-circle border-sm border-line-strong bg-fill-input-gray'>
          {avatar}
        </div>
        <div className='flex h-[270px] flex-col rounded-b-sm border-t-sm border-line-strong bg-fill-input-gray px-3xs pb-3xs pt-4xl'>
          <h2 className='line-clamp-2 h-[38px] shrink-0 text-label3-semibold font-bold leading-[19px] text-label-deep'>{listing.title}</h2>
          <p className='mt-5xs truncate text-label5-medium text-label-strong'>{infos.join(' · ')}</p>
          <div className='flex flex-1 flex-wrap content-center gap-5xs py-5xs'>
            {listing.tags.map((tag) => <Badge key={tag} variant='plain' shape='rounded' size='lg' className='border-none! font-medium! text-label!'> {tag} </Badge>)}
          </div>
          <div className='flex items-center justify-between gap-5xs text-label5-medium text-label-strong'>
            <div className='flex shrink-0 items-center gap-5xs'>
              {rating !== undefined && (
                <span role='group' className='flex items-center gap-6xs' aria-label={`별점 ${rating.toFixed(1)}, 후기 ${ratingCount ?? 0}개`}>
                  <img src='/assets/img/mentors/star.svg' width={12} height={12} alt='' /> {rating.toFixed(1)}{ratingCount !== undefined && ` (${ratingCount})`}
                </span>
              )}
              {menteeCount !== undefined && (
                <span role='group' className='flex items-center gap-6xs' aria-label={`커피챗 ${menteeCount}명`}>
                  <img src='/assets/img/mentors/person.svg' width={12} height={12} alt='' /> {menteeCount}명
                </span>
              )}
            </div>
            <span className='truncate' title={name}>{name}</span>
          </div>
        </div>
      </div>
    );
  }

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
