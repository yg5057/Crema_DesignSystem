'use client';

import { useState } from 'react';
import { Coffee, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/Button';
import {
  CheckboxGroup,
  Chip,
  FileItem,
  FileUploadEmpty,
  InfoBanner,
  LabeledToggle,
  ListRow,
  OptionCard,
  Pagination,
  QuoteCard,
  RadioGroup,
  SearchInput,
  Select,
  StarRating,
  StatCard,
  Stepper,
  Tabs,
  TextArea,
  TextField,
} from '@/components/molecules';
import { Badge } from '@/components/atoms';
import { Section } from './section';

const STATUS_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'scheduled', label: '예정' },
  { value: 'done', label: '완료' },
];

const TOPIC_GROUPS = [
  { title: '서류 및 면접', options: ['이력서', '자소서', '포트폴리오', '면접'] },
  { title: '회사 생활', options: ['실무', '조직문화', '인간관계', '워라밸'] },
  { title: '커리어', options: ['합격 경험', '업계 트렌드', '직무 전환', '이직'] },
];

export function MoleculesPage() {
  const [tab, setTab] = useState('chat');
  const [duration, setDuration] = useState('30-selected');
  const [day, setDay] = useState('mon');
  const [page1, setPage1] = useState(1);
  const [page2, setPage2] = useState(6);
  const [status, setStatus] = useState<string | undefined>('scheduled');
  const [filter, setFilter] = useState('a');
  const [jobs, setJobs] = useState(['design', 'plan']);
  const [topics, setTopics] = useState<string[]>([]);
  const [topic, setTopic] = useState<string>();

  return (
    <div>
      <Section title='etc...' description='다양한 요소들입니다.'>
        <LabeledToggle label='커피챗 공개 여부' defaultChecked />

        <Tabs
          className='w-full max-w-[480px]'
          value={tab}
          onChange={setTab}
          items={[
            { key: 'chat', label: '채팅', count: 12 },
            { key: 'files', label: '공유된 자료' },
          ]}
        />

        <div className='flex gap-3xs'>
          <OptionCard title='30분' subtitle='8,000 P' selected={duration === '30-selected'} onClick={() => setDuration('30-selected')} />
          <OptionCard title='30분' subtitle='8,000 P' selected={duration === '30'} onClick={() => setDuration('30')} />
        </div>

        <div className='flex gap-5xs'>
          <Chip variant='day' selected={day === 'mon'} onClick={() => setDay('mon')}>월</Chip>
          <Chip variant='day' selected={day === 'tue'} onClick={() => setDay('tue')}>월</Chip>
          <Chip variant='day' disabled>월</Chip>
        </div>

        <div className='flex flex-col items-center gap-4xs'>
          <Pagination page={page1} totalPages={10} onChange={setPage1} />
          <Pagination page={page2} totalPages={10} onChange={setPage2} />
        </div>

        <div className='h-[160px]'>
          <Select options={STATUS_OPTIONS} value={status} onChange={setStatus} />
        </div>

        <div className='flex flex-col items-center gap-5xs rounded-xs bg-fill-white p-3xs'>
          <StarRating value={4.5} showValue count={10} />
          <p className='inline-flex items-center gap-6xs text-label5-medium text-label-subtler'>
            첫 커피챗을 기다리고 있어요 <Coffee size={14} />
          </p>
        </div>

        <Stepper steps={['신청', '수락', '진행', '완료']} activeIndex={0} />
      </Section>

      <Section title='Card' description='다양한 정보를 묶어 관심 있는 항목을 빠르게 선택할 수 있도록 돕습니다.'>
        <div className='flex flex-col gap-4xs'>
          <StatCard label='예정된 커피챗' value='00건' />
          <StatCard label='별점' value='0.0점' extra={<StarRating value={4.5} size={16} />} />
          <StatCard label='도움 됐어요' value='00번' extra={<ThumbsUp size={20} className='fill-fill-primary text-fill-primary' />} />
        </div>

        <InfoBanner
          className='max-w-[560px]'
          items={[
            { label: '대상', content: '전공과 다른 직무를 준비하는 취준생' },
            { label: '상황', content: '"내가 이 길을 가도 괜찮을까?" 고민될 때' },
            { label: '내용', content: '비전공자로서 겪은 현실적인 어려움과 성장 경험' },
          ]}
        />

        <div className='w-full max-w-[560px]'>
          <QuoteCard title="실내디자인에서 '실내' 빼기" extra={<Badge variant='soft-outline' size='sm'>직무 전환</Badge>}>
            작은 프로젝트 경험을 설득력 있게 담는 것부터 시작해서 포트폴리오를 완성했어요
          </QuoteCard>
        </div>
      </Section>

      <Section title='Input Field' description='사용자가 텍스트 및 데이터를 입력하거나 콘텐츠를 검색할 수 있는 영역입니다.'>
        <div className='flex w-full max-w-[360px] flex-col gap-3xs'>
          <TextField placeholder='닉네임 입력값' maxLength={10} showCount helper='이미 사용 중인 닉네임입니다.' />
          <TextField defaultValue='닉네임 입력값' />
          <TextField placeholder='닉네임 입력값' disabled />
          <TextField defaultValue='닉네임 입력값' error='이미 사용 중인 닉네임입니다.' />
        </div>

        <div className='w-full max-w-[480px]'>
          <TextArea placeholder='사전 전달 내용을 작성해주세요. 자세할수록 선배가 참고하기에 용이합니다.' maxLength={500} rows={4} />
        </div>

        <div className='flex w-full max-w-[360px] flex-col gap-4xs'>
          <SearchInput placeholder='어떤 커리어 고민이 있나요?' />
          <SearchInput placeholder='어떤 커리어 고민이 있나요?' tone='white' />
          <SearchInput shape='bar' placeholder='커피챗 제목이나 태그를 검색해보세요!' />
        </div>

        <div className='flex w-full max-w-[480px] flex-col gap-4xs'>
          <FileUploadEmpty />
          <FileItem name='재직증명서 [pdf, 10MB]' actionLabel='파일 변경' />
          <FileItem
            name='재직증명서 [pdf, 10MB]'
            actionLabel='인증 대기중'
            actionDisabled
            message={'제출하신 파일을 확인 중입니다.\n인증은 평균 1~2일 내로 완료됩니다.'}
          />
          <FileItem
            name='재직증명서 [pdf, 10MB]'
            verified
            actionLabel='파일 변경'
            message={'재직 인증이 완료되었습니다.\n파일 변경 시, 인증 절차가 다시 진행됩니다.'}
          />
        </div>
      </Section>

      <Section title='List' description='표시할 양이 많은 정보를 묶어 표시할 때 사용합니다.'>
        <div className='flex flex-wrap items-center justify-center gap-5xs'>
          <Chip variant='filter' selected={filter === 'a'} onClick={() => setFilter('a')}>여덟글자까지가능</Chip>
          <span className='h-3xs w-[1px] bg-fill-white' />
          {['b', 'c', 'd', 'e'].map((key) => (
            <Chip key={key} variant='filter' selected={filter === key} onClick={() => setFilter(key)}>여덟글자까지가능</Chip>
          ))}
        </div>

        <div className='flex w-full flex-col gap-4xs'>
          <ListRow
            name='열글자닉네임까지가능'
            date='25.08.26 (수)'
            time='19:00 ~ 19:30 (30분)'
            state='active'
            actions={
              <>
                <Button size='sm'>
                  커피챗 입장하기 <Coffee size={14} />
                </Button>
                <Button variant='secondary' size='sm'>사전자료</Button>
              </>
            }
          />
          <ListRow name='열글자닉네임까지가능' date='25.08.26 (수)' time='19:00 ~ 19:30 (30분)' actions={<Button variant='secondary' size='sm'>사전자료</Button>} />
          <ListRow name='열글자닉네임까지가능' date='25.08.20 (수)' time='19:00 ~ 19:30 (30분)' state='disabled' actions={<Button size='sm' disabled>사전자료</Button>} />
        </div>

        <div className='w-full overflow-hidden rounded-sm shadow-card'>
          <ListRow
            name='열글자닉네임까지가능'
            date='25.08.30 (수)'
            time='19:00 ~ 19:30 (30분)'
            actions={<Button variant='secondary' size='sm'>편집</Button>}
            className='rounded-b-none shadow-none'
          />
          <div className='flex flex-col gap-4xs bg-fill-footer-gray px-xl py-3xs'>
            <StarRating value={5} showValue />
            <p className='text-label4-medium leading-relaxed text-label-strong'>
              리뷰내용 스포일러 방지하기 위해 최대 100자로 제한
              <br />
              리뷰내용 스포일러 방지하기 위해 최대 100자로 제한
            </p>
          </div>
        </div>
      </Section>

      <Section title='Group' description='여러 개의 관련된 선택지나 컴포넌트를 묶어 하나의 단위로 관리하고 상호작용할 수 있게 합니다.'>
        <div className='grid w-full max-w-[560px] grid-cols-2 gap-x-md rounded-xs bg-fill-white p-3xs'>
          <CheckboxGroup
            options={[
              { value: 'design', label: '디자인' },
              { value: 'plan', label: '기획 / 전략' },
              { value: 'marketing', label: '마케팅 / 홍보' },
            ]}
            values={jobs}
            onChange={setJobs}
          />
          <CheckboxGroup
            options={[
              { value: 'management', label: '경영 / 지원' },
              { value: 'it', label: 'IT 개발 / 데이터' },
              { value: 'research', label: '연구 / R&D' },
            ]}
            values={jobs}
            onChange={setJobs}
          />
        </div>

        <div className='flex w-full max-w-[560px] divide-x divide-line-subtler rounded-xs bg-fill-white p-3xs'>
          {TOPIC_GROUPS.map((group) => (
            <CheckboxGroup
              key={group.title}
              title={group.title}
              options={group.options.map((o) => ({ value: o, label: o }))}
              values={topics}
              onChange={setTopics}
              className='flex-1 px-3xs first:pl-0 last:pr-0'
            />
          ))}
        </div>

        <div className='flex w-full max-w-[560px] divide-x divide-line-subtler rounded-xs bg-fill-white p-3xs'>
          {TOPIC_GROUPS.map((group) => (
            <RadioGroup
              key={group.title}
              name='molecules-topic'
              title={group.title}
              options={group.options.map((o) => ({ value: o, label: o }))}
              value={topic}
              onChange={setTopic}
              className='flex-1 px-3xs first:pl-0 last:pr-0'
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
