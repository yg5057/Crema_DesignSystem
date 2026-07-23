import type { Meta, StoryObj } from '@storybook/react';
import { LabeledToggle } from '@/components/molecules';

const meta: Meta<typeof LabeledToggle> = {
  title: 'Molecules/LabeledToggle',
  component: LabeledToggle,
  tags: ['autodocs'],
  args: { label: '커피챗 공개 여부', defaultChecked: true },
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

type Story = StoryObj<typeof LabeledToggle>;

export const Default: Story = {};
export const Off: Story = { args: { defaultChecked: false } };
