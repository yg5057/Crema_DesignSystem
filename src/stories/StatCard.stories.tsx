import type { Meta, StoryObj } from '@storybook/react';
import { ThumbsUp } from 'lucide-react';
import { StarRating, StatCard } from '@/components/molecules';

const meta: Meta<typeof StatCard> = {
  title: 'Molecules/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  args: { label: '예정된 커피챗', value: '00건' },
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

type Story = StoryObj<typeof StatCard>;

export const Default: Story = {};

export const Group: Story = {
  render: () => (
    <div className='flex flex-col gap-4xs'>
      <StatCard label='예정된 커피챗' value='00건' />
      <StatCard label='별점' value='0.0점' extra={<StarRating value={4.5} size={16} />} />
      <StatCard label='도움 됐어요' value='00번' extra={<ThumbsUp size={20} className='fill-fill-primary text-fill-primary' />} />
    </div>
  ),
};
