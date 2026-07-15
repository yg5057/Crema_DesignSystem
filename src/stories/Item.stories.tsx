import type { Meta, StoryObj } from '@storybook/react';
import { Item } from '@/components/atoms';

const meta: Meta<typeof Item> = {
  title: 'Atoms/Item',
  component: Item,
  tags: ['autodocs'],
  args: { children: '전체', selected: false },
};
export default meta;

type Story = StoryObj<typeof Item>;

export const Selected: Story = { args: { selected: true } };
export const Unselected: Story = {};

export const Group: Story = {
  render: () => (
    <div className='flex flex-col items-start'>
      <Item selected>전체</Item>
      <Item>진행 중</Item>
    </div>
  ),
};
