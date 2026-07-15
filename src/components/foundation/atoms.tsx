'use client';

import { Clock, Mic, MicOff, Phone, ScreenShare, Settings, Star, ThumbsUp } from 'lucide-react';
import { Badge, Checkbox, Divider, IconButton, Item, ProgressBar, Radio, Toggle, Tooltip } from '@/components/atoms';

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className='mb-12'>
      <h2 className='text-base font-semibold text-[#1C1C1C]'>{title}</h2>
      <p className='mt-1 whitespace-pre-line text-xs text-[#595959]'>{description}</p>
      <div className='mt-4 flex flex-col items-center gap-8 rounded-2xl bg-gray-500 px-8 py-12'>{children}</div>
    </section>
  );
}

export function AtomsPage() {
  return (
    <div>
      <Section title='Badge' description='특정 콘텐츠의 상태나 속성을 시각적으로 강조하기 위해 사용합니다.'>
        <Badge variant='count'>12</Badge>

        <div className='flex gap-4xs'>
          <Badge variant='success' size='sm'>
            후배
          </Badge>
          <Badge variant='warning' size='sm'>
            선배
          </Badge>
        </div>

        <div className='flex items-center gap-4xs'>
          <Badge variant='filled'>대상</Badge>
          <Badge variant='soft'>대상</Badge>
          <Badge variant='outline'>대상</Badge>
          <Badge variant='outline-gray'>대상</Badge>
          <Badge variant='filled-gray'>대상</Badge>
        </div>

        <div className='flex flex-col items-center gap-4xs'>
          <div className='flex items-center gap-4xs'>
            <Badge variant='plain' shape='rounded'>
              여덟글자여덟글자
            </Badge>
            <Badge variant='dark' shape='rounded' icon={<MicOff size={12} />}>
              후배_홍길동
            </Badge>
          </div>
          <div className='flex items-center gap-4xs'>
            <Badge variant='plain' shape='rounded' size='lg'>
              여덟글자까지가능
            </Badge>
            <Badge variant='soft-outline' shape='rounded' size='lg'>
              여덟글자여덟글자
            </Badge>
            <Badge variant='plain' shape='rounded' size='lg'>
              15:00 ~ 23:00
            </Badge>
          </div>
          <div className='flex items-center gap-4xs'>
            <Badge variant='filled' shape='rounded' size='lg'>
              여덟글자까지가능
            </Badge>
            <Badge variant='filled' shape='rounded' size='lg'>
              여덟글자여덟글자
            </Badge>
            <Badge variant='plain' shape='rounded' size='lg' icon={<Clock size={14} />}>
              15:00 ~ 23:00
            </Badge>
          </div>
        </div>
      </Section>

      <Section title='Progress Bar' description='작업의 진행 상태를 시각적으로 전달할 때 사용합니다.'>
        <div className='flex w-[320px] flex-col gap-3xs'>
          <ProgressBar label='오늘의집 최종 합격' value={80} />
          <ProgressBar label='오늘의집 최종 합격' value={60} />
        </div>
      </Section>

      <Section title='Toggle' description='상호작용을 통해 정보를 분류하거나, 상태를 표시할 때 사용합니다.'>
        <div className='flex items-center gap-4xs'>
          <Toggle defaultChecked />
          <Toggle />
        </div>
      </Section>

      <Section title='Checkbox' description='여러 선택지 중 하나 이상을 선택하거나 해제할 때 사용합니다.'>
        <div className='flex items-center gap-4xs'>
          <Checkbox defaultChecked />
          <Checkbox />
          <Checkbox defaultChecked />
        </div>
      </Section>

      <Section title='Radio Button' description='여러 선택지 중 하나를 선택할 때 사용합니다.'>
        <div className='flex items-center gap-4xs'>
          <Radio name='atoms-radio' />
          <Radio name='atoms-radio' defaultChecked />
        </div>
      </Section>

      <Section title='Item' description='네비게이션에서 개별 항목을 선택할 때 사용합니다.'>
        <div className='flex flex-col items-start'>
          <Item selected>전체</Item>
          <Item>진행 중</Item>
        </div>
      </Section>

      <Section title='Tooltip' description='요소에 마우스를 올리거나 포커스할 때 추가 설명을 제공할 때 사용합니다.'>
        <Tooltip arrow='bottom'>
          nnn명의 후배들이 당신의 경험을 기다리고 있어요!
          <br />
          nnn명의 후배들이 당신의 경험을 기다리고 있어요!
        </Tooltip>
        <Tooltip arrow='none'>궁금할 땐 선배에게! 경험을 나누는 대화, 지금 시작해요.</Tooltip>
      </Section>

      <Section title='Divider' description={'디자인 요소와 정보를 구분하는 데 사용합니다.\n이를 통해 각 요소의 디자인 가독성이 향상됩니다.'}>
        <div className='flex w-full max-w-[560px] flex-col gap-3xs'>
          <Divider color='white' weight='sm' />
          <Divider color='white' weight='lg' />
        </div>
      </Section>

      <Section title='Icon' description='아이콘 버튼과 상태 아이콘에 사용합니다.'>
        <div className='flex items-center gap-4xs'>
          <IconButton size='lg' aria-label='설정'>
            <Settings size={20} />
          </IconButton>
          <IconButton size='lg' aria-label='마이크'>
            <Mic size={20} />
          </IconButton>
          <IconButton size='lg' aria-label='화면 공유'>
            <ScreenShare size={20} />
          </IconButton>
          <IconButton size='lg' variant='danger' aria-label='통화 종료'>
            <Phone size={20} />
          </IconButton>
        </div>
        <div className='flex items-center gap-4xs'>
          <Star size={24} className='fill-fill-number-yellow text-fill-number-yellow' />
          <Star size={24} className='fill-fill-light text-fill-light' />
          <ThumbsUp size={24} className='text-label-primary' />
        </div>
      </Section>
    </div>
  );
}
