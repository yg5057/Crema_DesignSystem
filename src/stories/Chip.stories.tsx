import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from '@/components/molecules';

const meta: Meta<typeof Chip> = {
  title: 'Molecules/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { children: '월', variant: 'day', selected: false },
  argTypes: {
    variant: { control: 'radio', options: ['day', 'filter'] },
  },
};
export default meta;

type Story = StoryObj<typeof Chip>;

export const Day: Story = {
  render: () => (
    <div className='flex gap-5xs'>
      <Chip variant='day' selected>월</Chip>
      <Chip variant='day'>월</Chip>
      <Chip variant='day' disabled>월</Chip>
    </div>
  ),
};

export const Filter: Story = {
  render: () => (
    <div className='flex items-center gap-5xs'>
      <Chip variant='filter' selected>여덟글자까지가능</Chip>
      <span className='h-3xs w-[1px] bg-line-subtler' />
      <Chip variant='filter'>여덟글자까지가능</Chip>
      <Chip variant='filter'>여덟글자까지가능</Chip>
      <Chip variant='filter'>여덟글자까지가능</Chip>
    </div>
  ),
};

export const Removable: Story = {
  render: () => (
    <div className='flex items-center gap-5xs'>
      <Chip removable selected>텍스트</Chip>
      <Chip removable>텍스트</Chip>
      <Chip removable disabled>텍스트</Chip>
    </div>
  ),
};
