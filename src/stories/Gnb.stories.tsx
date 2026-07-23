import type { Meta, StoryObj } from '@storybook/react';
import { Gnb } from '@/components/organisms';

const meta: Meta<typeof Gnb> = {
  title: 'Organisms/Gnb',
  component: Gnb,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof Gnb>;

const PROMO = '궁금할 땐 선배에게! 경험을 나누는 대화, 지금 시작해요.';

export const 로그인상태: Story = {
  args: { promo: PROMO, user: { name: '홍길동', role: '후배' } },
};

export const 로그아웃상태: Story = {
  args: { promo: PROMO },
};

export const 컴팩트: Story = {
  render: () => (
    <div className='flex flex-col gap-4xs p-4xs'>
      <Gnb compact className='w-[320px] px-3xs' />
      <Gnb compact showMenu={false} user={{ name: '홍길동', role: '후배' }} className='w-[240px] px-3xs' />
      <Gnb compact user={{ name: '홍길동', role: '후배' }} className='w-[320px] px-3xs' />
    </div>
  ),
};
