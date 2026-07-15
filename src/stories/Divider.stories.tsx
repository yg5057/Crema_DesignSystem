import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from '@/components/atoms';

const meta: Meta<typeof Divider> = {
  title: 'Atoms/Divider',
  component: Divider,
  tags: ['autodocs'],
  args: { color: 'subtler', weight: 'sm' },
  argTypes: {
    color: { control: 'select', options: ['subtler', 'subtle', 'light', 'medium', 'strong', 'white'] },
    weight: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
  decorators: [(Story) => <div className='w-[480px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof Divider>;

export const Default: Story = {};

export const Colors: Story = {
  render: () => (
    <div className='flex flex-col gap-3xs'>
      {(['subtler', 'subtle', 'light', 'medium', 'strong'] as const).map((c) => (
        <div key={c} className='flex items-center gap-3xs'>
          <code className='w-[80px] text-caption3 text-label-subtler'>{c}</code>
          <Divider color={c} />
        </div>
      ))}
    </div>
  ),
};

export const Weights: Story = {
  render: () => (
    <div className='flex flex-col gap-3xs'>
      {(['sm', 'md', 'lg'] as const).map((w) => (
        <div key={w} className='flex items-center gap-3xs'>
          <code className='w-[80px] text-caption3 text-label-subtler'>{w}</code>
          <Divider color='strong' weight={w} />
        </div>
      ))}
    </div>
  ),
};
