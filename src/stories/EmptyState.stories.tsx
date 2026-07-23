import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from '@/components/organisms';

const meta: Meta<typeof EmptyState> = {
  title: 'Organisms/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  render: (args) => <EmptyState {...args} className='w-[560px]' />,
};

export const 커스텀문구: Story = {
  args: { message: '아직 등록된 커피챗이 없어요.' },
  render: (args) => <EmptyState {...args} className='w-[560px]' />,
};
