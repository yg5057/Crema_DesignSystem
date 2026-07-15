import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from '@/components/atoms';

const meta: Meta<typeof Tooltip> = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { children: '궁금할 땐 선배에게! 경험을 나누는 대화, 지금 시작해요.', arrow: 'bottom' },
  argTypes: {
    arrow: { control: 'radio', options: ['top', 'bottom', 'none'] },
  },
};
export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {};

export const MultiLine: Story = {
  render: () => (
    <Tooltip arrow='bottom'>
      nnn명의 후배들이 당신의 경험을 기다리고 있어요!
      <br />
      nnn명의 후배들이 당신의 경험을 기다리고 있어요!
    </Tooltip>
  ),
};

export const ArrowTop: Story = { args: { arrow: 'top' } };
