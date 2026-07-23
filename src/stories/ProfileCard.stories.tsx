import type { Meta, StoryObj } from '@storybook/react';
import { ProfileCard } from '@/components/organisms';
import { Button } from '@/components/Button';
import { Stepper } from '@/components/molecules';

const meta: Meta<typeof ProfileCard> = {
  title: 'Organisms/ProfileCard',
  component: ProfileCard,
  tags: ['autodocs'],
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
  args: {
    name: '멍파치',
    infos: ['직무명 최대16글자', '2년차', '회사명 최대16글자'],
    rating: 4.5,
    ratingCount: 10,
    menteeCount: 15,
    helpedCount: 10,
  },
};
export default meta;

type Story = StoryObj<typeof ProfileCard>;

export const Default: Story = {};

export const 예약스텝퍼조합: Story = {
  render: (args) => (
    <div className='flex items-start gap-2xl'>
      <div className='flex w-[300px] flex-col gap-3xs'>
        <ProfileCard {...args} />
        <Button fullWidth>예약하기</Button>
      </div>
      <Stepper steps={['신청', '수락', '진행', '완료']} activeIndex={0} />
    </div>
  ),
};
