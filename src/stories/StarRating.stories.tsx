import type { Meta, StoryObj } from '@storybook/react';
import { StarRating } from '@/components/molecules';

const meta: Meta<typeof StarRating> = {
  title: 'Molecules/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  args: { value: 4.5, size: 20, showValue: true, count: 10 },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 5, step: 0.5 } },
  },
};
export default meta;

type Story = StoryObj<typeof StarRating>;

export const Default: Story = {};
export const Empty: Story = { args: { value: 0, count: undefined } };
export const StarsOnly: Story = { args: { showValue: false, count: undefined } };
