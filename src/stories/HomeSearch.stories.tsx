import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@/components/atoms';
import { Chip, SearchInput } from '@/components/molecules';

const tags = ['비전공자', '공백기', '인턴', '네카라쿠배'];

function HomeSearch() {
  const [query, setQuery] = useState('');
  return (
    <section className='mx-auto flex w-full max-w-[624px] flex-col gap-xl px-3xs tablet:gap-7xl tablet:px-0'>
      <h1 className='text-title3 text-label-deep tablet:text-display1'>
        내게 꼭 맞는 취업 조언을,<br />가장 최근에 경험한 선배에게서
      </h1>
      <div className='flex flex-col gap-2xs tablet:gap-sm'>
        <SearchInput shape='bar' aria-label='커피챗 검색' placeholder='어떤 경험을 가진 선배가 있을까요?' value={query} onChange={(event) => setQuery(event.target.value)} />
        <div className='flex flex-wrap items-center gap-5xs'>
          <Badge variant='filled' shape='rounded' size='lg' className='bg-fill-active!'>추천 태그</Badge>
          {tags.map((tag) => <Chip key={tag} selected={query === tag} className={query === tag ? 'bg-fill-active!' : ''} onClick={() => setQuery(query === tag ? '' : tag)}>{tag}</Chip>)}
        </div>
      </div>
    </section>
  );
}

const meta: Meta<typeof HomeSearch> = {
  title: 'Patterns/HomeSearch',
  component: HomeSearch,
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof HomeSearch>;
export const Responsive: Story = {};
