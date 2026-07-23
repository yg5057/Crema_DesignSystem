import type { Meta, StoryObj } from '@storybook/react';
import { OptionCard } from '@/components/molecules';

const meta: Meta<typeof OptionCard> = {
  title: 'Molecules/OptionCard',
  component: OptionCard,
  tags: ['autodocs'],
  args: { title: '30분', subtitle: '8,000 P', selected: false },
};
export default meta;

type Story = StoryObj<typeof OptionCard>;

export const Selected: Story = { args: { selected: true } };
export const Unselected: Story = {};

export const Pair: Story = {
  render: () => (
    <div className='flex gap-3xs'>
      <OptionCard title='30분' subtitle='8,000 P' selected />
      <OptionCard title='30분' subtitle='8,000 P' />
    </div>
  ),
};
