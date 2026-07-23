import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from '@/components/molecules';

const meta: Meta<typeof Stepper> = {
  title: 'Molecules/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: { steps: ['신청', '수락', '진행', '완료'], activeIndex: 0 },
};
export default meta;

type Story = StoryObj<typeof Stepper>;

export const Default: Story = {};
export const MidProgress: Story = { args: { activeIndex: 2 } };
