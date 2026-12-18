'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Button, Divider } from '@/components/atoms';
import { Pagination, SearchInput, Select } from '@/components/molecules';
import { EmptyState, Footer, Gnb, ProfileCard, SideMenu, SideMenuCollapsible, SideMenuSection } from '@/components/organisms';
import { fields, mentors, topicGroups } from './mentor-data';

const user = { name: '김선배', role: '선배' } as const;
const promo = '궁금할 땐 선배에게! 경험을 나누는 대화, 지금 시작해요.';
const pageSize = 12;
const sortOptions = [
  { value: 'recent', label: '최신순' },
  { value: 'rating', label: '별점순' },
  { value: 'reviews', label: '후기순' },
];

const container = 'mx-auto w-[calc(100%-32px)] max-w-[1272px] tablet:w-[calc(100%-48px)] nav:w-[calc(100%-64px)] desktop:w-[calc(100%-80px)]';

const chevronDown = <img src='/assets/img/mentors/down.svg' width={18} height={18} alt='' />;
const chevronUp = <img src='/assets/img/mentors/up.svg' width={18} height={18} alt='' />;
const headerIcons = {
  notificationIcon: <img src='/assets/img/mentors/bell.svg' width={24} height={24} alt='' />,
  profileIcon: <img src='/assets/img/mentors/profile.svg' width={30} height={30} alt='' />,
};

export function MentorSearch() {
  const [query, setQuery] = useState('');
  const [field, setField] = useState('');
  const [topic, setTopic] = useState('');
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState<'field' | 'topic' | null>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const fieldButton = useRef<HTMLButtonElement>(null);
  const topicButton = useRef<HTMLButtonElement>(null);

  function selectField(value: string) {
    setField(field === value ? '' : value);
    setPage(1);
    if (openFilter) fieldButton.current?.focus();
    setOpenFilter(null);
  }

  function selectTopic(value: string) {
    setTopic(topic === value ? '' : value);
    setPage(1);
    if (openFilter) topicButton.current?.focus();
    setOpenFilter(null);
  }

  const needle = query.trim().toLocaleLowerCase();
  const filtered = mentors.filter((mentor) =>
    (!field || mentor.field === field) &&
    (!topic || mentor.tags.includes(topic)) &&
    (!needle || [mentor.title, mentor.name, mentor.job, mentor.field, ...mentor.tags].join(' ').toLocaleLowerCase().includes(needle)),
  );
  if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating || a.id - b.id);
  if (sort === 'reviews') filtered.sort((a, b) => b.reviews - a.reviews || a.id - b.id);

  const pages = Math.ceil(filtered.length / pageSize);
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const fieldItems = fields.map((value) => ({ label: value, active: field === value, onClick: () => selectField(value) }));
  const topics = topicGroups.map((group) => ({
    title: group.title,
    items: group.items.map((value) => ({ label: value, active: topic === value, onClick: () => selectTopic(value) })),
  }));

  function resetFilters() {
    setQuery('');
    setField('');
    setTopic('');
    setPage(1);
    setOpenFilter(null);
  }

  return (
    <div className='min-h-screen bg-fill-white text-label-deep'>
      <div className='border-b-sm border-line-subtler'>
        <Gnb compact user={user} homeHref='/' onMenuClick={() => window.scrollTo({ top: 0 })} {...headerIcons} className='nav:hidden h-[66px]! border-none! px-3xs! [&_a_img]:h-xs! [&_button.text-label-primary]:text-label-active!' />
        <div className={`${container} hidden nav:block`}>
          <Gnb user={user} promo={promo} homeHref='/' onMenuClick={() => window.scrollTo({ top: 0 })} {...headerIcons} className='h-[68px]! border-none! px-none! [&_a_img]:h-xs! [&_.bg-fill-number-yellow]:text-label-deep!' />
        </div>
      </div>

      <div className='sr-only nav:not-sr-only nav:flex nav:h-[180px] nav:items-end nav:bg-fill-banner-yellow nav:pb-sm'>
        <h1 className={`${container} text-right text-heading2`}>나와 비슷한 경험을 가진 선배를 찾아보세요!</h1>
      </div>

      <main className={`${container} grid grid-cols-1 gap-xs py-3xs nav:grid-cols-[240px_minmax(0,1fr)] nav:pt-6xl nav:pb-[100px] desktop:grid-cols-[300px_minmax(0,1fr)]`}>
        <aside className='hidden self-start nav:block nav:-mt-[150px]'>
          <SideMenu aria-label='커피챗 필터' className='min-h-[1000px] w-full! gap-md! rounded-2xs! border-sm border-line-subtler shadow-none! [&_button[aria-pressed=true]]:text-label-active!'>
            <SideMenuSection title='커피챗 분야' items={fieldItems} />
            <Divider color='subtler' />
            <div className='flex flex-col gap-4xs'>
              <p className='text-label3-semibold text-label-deep'>커피챗 주제</p>
              {topics.map((group) => <SideMenuCollapsible key={group.title} {...group} indicator={chevronUp} />)}
            </div>
          </SideMenu>
        </aside>

        <div className='flex min-w-0 flex-col gap-xs nav:gap-7xl'>
          <div className='flex flex-col gap-4xs'>
            <SearchInput aria-label='커피챗 검색' placeholder='어떤 커리어 고민이 있나요?' value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} searchIcon={<img src='/assets/img/mentors/search.svg' width={18} height={18} alt='' />} className='h-3xl! max-w-[476px] focus-within:outline focus-within:outline-line-primary [&_input]:placeholder:text-label-subtle' />

            <div
              className='relative flex flex-wrap gap-5xs nav:hidden'
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenFilter(null); }}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && openFilter) {
                  (openFilter === 'field' ? fieldButton : topicButton).current?.focus();
                  setOpenFilter(null);
                }
              }}
            >
              <Button ref={fieldButton} type='button' variant='white' shape='pill' size='sm' aria-expanded={openFilter === 'field'} aria-controls={openFilter === 'field' ? 'mentor-field-filter' : undefined} onClick={() => setOpenFilter(openFilter === 'field' ? null : 'field')} className='h-lg! text-label4-medium!'>
                {field || '분야'} {openFilter === 'field' ? chevronUp : chevronDown}
              </Button>
              <Button ref={topicButton} type='button' variant='white' shape='pill' size='sm' aria-expanded={openFilter === 'topic'} aria-controls={openFilter === 'topic' ? 'mentor-topic-filter' : undefined} onClick={() => setOpenFilter(openFilter === 'topic' ? null : 'topic')} className='h-lg! text-label4-medium!'>
                {topic || '주제'} {openFilter === 'topic' ? chevronUp : chevronDown}
              </Button>
              {openFilter === 'field' && (
                <div id='mentor-field-filter' className='absolute left-0 top-full z-20 mt-3xs min-w-[128px] bg-fill-white p-3xs shadow-dropdown'>
                  <SideMenuSection items={fieldItems} className='gap-4xs! [&_button]:px-6xs! [&_button[aria-pressed=true]]:text-label-active!' />
                </div>
              )}
              {openFilter === 'topic' && (
                <div id='mentor-topic-filter' className='absolute left-0 right-0 top-full z-20 mt-3xs grid grid-cols-3 gap-4xs bg-fill-white p-3xs shadow-dropdown'>
                  {topics.map((group) => <SideMenuSection key={group.title} {...group} className='gap-4xs! [&_button]:px-none! [&_button[aria-pressed=true]]:text-label-active! [&_p]:px-none! [&_p]:text-label5-semibold!' />)}
                </div>
              )}
            </div>
          </div>

          <section ref={resultsRef} aria-label='선배 검색 결과' className='flex min-w-0 flex-col gap-2xs nav:gap-md'>
            <div className='flex items-center justify-between gap-5xs'>
              <p role='status' className='text-label4-medium text-label-subtle'>총 {filtered.length.toLocaleString('ko-KR')}건</p>
              <Select aria-label='정렬' options={sortOptions} value={sort} onChange={(value) => { setSort(value); setPage(1); }} showIndicator={false} chevron={chevronDown} className='w-[104px]! [&_button]:text-label4-medium!' />
            </div>

            {visible.length > 0 ? (
              <div className='grid grid-cols-1 gap-3xs tablet:grid-cols-2 nav:gap-xs desktop:grid-cols-3'>
                {visible.map((mentor) => (
                  <ProfileCard
                    key={mentor.id}
                    name={mentor.name}
                    infos={[mentor.experience, mentor.job]}
                    avatar={<Image src={mentor.avatar} width={64} height={64} className='size-full object-cover' alt='' loading='eager' />}
                    rating={mentor.rating}
                    ratingCount={mentor.reviews}
                    menteeCount={mentor.chats}
                    listing={{ title: mentor.title, tags: mentor.tags }}
                  />
                ))}
              </div>
            ) : (
              <div className='flex flex-col items-center'>
                <EmptyState message='조건에 맞는 선배를 찾지 못했어요.' />
                <Button type='button' variant='white' onClick={resetFilters}>필터 초기화</Button>
              </div>
            )}

            {pages > 1 && (
              <Pagination
                page={page}
                totalPages={pages}
                onChange={(value) => { setPage(value); resultsRef.current?.scrollIntoView({ block: 'start' }); }}
                nextIcon={<img src='/assets/img/mentors/next.svg' width={24} height={24} alt='' className='rotate-90' />}
                className='mx-auto mt-2xs gap-3xs! nav:gap-2xs! [&_button[aria-current=page]]:bg-fill-active!'
              />
            )}
          </section>
        </div>
      </main>

      <div className='mt-6xl bg-fill-footer-gray nav:mt-0'>
        <Footer compact className='nav:hidden px-3xs! py-xs!' />
        <Footer className={`${container} hidden nav:block px-md! [&_.text-label-subtler]:text-label-subtle!`} />
      </div>
    </div>
  );
}
