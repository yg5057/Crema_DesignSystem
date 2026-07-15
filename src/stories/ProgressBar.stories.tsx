import type { Meta, StoryObj } from '@storybook/react';
import { ProgressBar } from '@/components/atoms';

const meta: Meta<typeof ProgressBar> = {
  title: 'Atoms/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  args: { value: 80, label: '오늘의집 최종 합격', showValue: true },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
};
export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {};

export const Multiple: Story = {
  render: () => (
    <div className='flex w-[320px] flex-col gap-3xs'>
      <ProgressBar label='오늘의집 최종 합격' value={80} />
      <ProgressBar label='오늘의집 최종 합격' value={60} />
    </div>
  ),
};

export const WithoutLabel: Story = {
  args: { label: undefined, value: 45 },
};
