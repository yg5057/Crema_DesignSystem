'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/atoms';
import { Chip, Stepper } from '@/components/molecules';
import {
  CoffeeChatBanner,
  EmptyState,
  Footer,
  Gnb,
  NotFound,
  ProfileCard,
  ReviewList,
  SideMenu,
  SideMenuCollapsible,
  SideMenuProfile,
  SideMenuSection,
  type Review,
} from '@/components/organisms';
import { Section } from './section';

const BUTTON_SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const PILL_SIZES = ['sm', 'md', 'lg'] as const;

const REVIEWS: Review[] = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  rating: 4.5,
  content: '리뷰내용 스포일러 방지하기 위해 최대 100자로 제한\n리뷰내용 스포일러 방지하기 위해 최대 100자로 제한',
  author: '닉네임',
  date: '2025.08.26',
}));

const MY_PAGE_ITEMS = [{ label: '대시보드' }, { label: '후기' }, { label: '프로필 정보' }];

const TOPIC_GROUPS = [
  { title: '서류 및 면접', options: ['이력서', '자소서', '포트폴리오', '면접'] },
  { title: '회사 생활', options: ['실무', '조직문화', '인간관계', '워라밸'] },
  { title: '커리어', options: ['합격 경험', '업계 트렌드', '직무 전환', '이직'] },
];

export function OrganismsPage() {
  const [reviewPage, setReviewPage] = useState(1);

  return (
    <div>
      <Section title='Button' description='사용자가 원하는 동작을 수행할 수 있도록 돕습니다.'>
        <div className='flex flex-col items-center gap-4xs'>
          {BUTTON_SIZES.map((size) => (
            <div key={size} className='flex items-center gap-4xs'>
              <Button size={size}>텍스트</Button>
              <Button size={size} variant='secondary'>텍스트</Button>
              <Button size={size} variant='white'>텍스트</Button>
              <Button size={size} disabled>텍스트</Button>
            </div>
          ))}
        </div>

        <div className='flex flex-col items-center gap-4xs'>
          {PILL_SIZES.map((size) => (
            <div key={size} className='flex items-center gap-4xs'>
              <Button size={size} shape='pill'>텍스트</Button>
              <Button size={size} shape='pill' variant='secondary'>텍스트</Button>
              <Button size={size} shape='pill' variant='white'>텍스트</Button>
              <Button size={size} shape='pill' disabled>텍스트</Button>
            </div>
          ))}
          <div className='flex items-center gap-4xs'>
            <Chip removable selected>텍스트</Chip>
            <Chip removable>텍스트</Chip>
            <Chip removable disabled>텍스트</Chip>
          </div>
        </div>

        <div className='flex w-full max-w-[520px] flex-col gap-4xs'>
          <Button variant='soft' fullWidth>
            <Plus size={16} aria-hidden /> 일정 추가
          </Button>
          <Button variant='soft' fullWidth disabled>
            <Plus size={16} aria-hidden /> 일정 추가
          </Button>
          <Button variant='white' fullWidth>
            <X size={16} aria-hidden /> 추가된 일정 삭제
          </Button>
        </div>
      </Section>

      <Section title='Review' description='별점과 후기 내용을 목록 형태로 보여줍니다.'>
        <div className='w-full rounded-md bg-fill-white px-xl py-3xs'>
          <ReviewList reviews={REVIEWS} page={reviewPage} totalPages={5} onPageChange={setReviewPage} />
        </div>
      </Section>

      <Section title='Section' description='페이지를 구성하는 GNB, 배너, 푸터, 빈 상태 영역입니다.'>
        <div className='flex w-full flex-col gap-4xs'>
          <Gnb promo='궁금할 땐 선배에게! 경험을 나누는 대화, 지금 시작해요.' user={{ name: '홍길동', role: '후배' }} />
          <Gnb promo='궁금할 땐 선배에게! 경험을 나누는 대화, 지금 시작해요.' />
        </div>

        <div className='flex w-full flex-wrap justify-center gap-4xs'>
          <Gnb compact className='w-[300px] px-3xs' />
          <Gnb compact showMenu={false} user={{ name: '홍길동', role: '후배' }} className='w-[240px] px-3xs' />
          <Gnb compact user={{ name: '홍길동', role: '후배' }} className='w-[300px] px-3xs' />
        </div>

        <CoffeeChatBanner
          className='w-full'
          category='디자인'
          tags={['직무 전환', '포트폴리오', '자소서', '면접', '합격 경험', '실무']}
          title='실내디자인이나 프로덕트 디자인이나 같은 디자인 아닌가요?'
          rating={4.5}
          count={10}
          keywords={['당연히아님', '비전공자', '서류광탈', '편한분위기', '인테리어조언불가']}
        />

        <Footer className='w-full' />

        <EmptyState className='w-full max-w-[560px]' />

        <NotFound className='w-full' />
      </Section>

      <Section title='Side Menu' description='프로필 요약과 내비게이션을 제공하는 사이드 영역입니다.'>
        <div className='flex items-start gap-2xl'>
          <div className='flex w-[300px] flex-col gap-3xs'>
            <ProfileCard
              name='멍파치'
              infos={['직무명 최대16글자', '2년차', '회사명 최대16글자']}
              rating={4.5}
              ratingCount={10}
              menteeCount={15}
              helpedCount={10}
            />
            <Button fullWidth>예약하기</Button>
          </div>
          <Stepper steps={['신청', '수락', '진행', '완료']} activeIndex={0} />
        </div>

        <div className='flex flex-wrap items-start justify-center gap-4xs'>
          <SideMenu>
            <SideMenuProfile role='선배' nickname='선배닉네임' point={3000} actionLabel='커피챗 편집' />
            <SideMenuSection title='선배 마이페이지' items={MY_PAGE_ITEMS} />
            <SideMenuSection title='후배 마이페이지' items={MY_PAGE_ITEMS} />
          </SideMenu>

          <SideMenu>
            <SideMenuProfile role='후배' nickname='후배닉네임' point={3000} actionLabel='선배 신청하기' />
            <SideMenuSection title='마이페이지' items={MY_PAGE_ITEMS} />
          </SideMenu>

          <SideMenu>
            <SideMenuSection
              title='커피챗 분야'
              items={[{ label: '디자인' }, { label: '기획 / 전략' }, { label: '마케팅 / 홍보' }, { label: '경영 / 지원' }, { label: 'IT 개발 / 데이터' }, { label: '연구 / R&D' }]}
            />
            <p className='px-6xs py-6xs text-label3-semibold text-label-deep'>커피챗 주제</p>
            {TOPIC_GROUPS.map((group) => (
              <SideMenuCollapsible key={group.title} title={group.title} items={group.options.map((label) => ({ label }))} />
            ))}
          </SideMenu>
        </div>
      </Section>
    </div>
  );
}
