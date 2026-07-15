import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '@/components/atoms';

const meta: Meta<typeof Checkbox> = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Checked: Story = { args: { defaultChecked: true } };
export const Unchecked: Story = {};
export const WithLabel: Story = { args: { defaultChecked: true, label: '약관에 동의합니다' } };
export const Disabled: Story = { args: { disabled: true, label: '선택 불가' } };

export const States: Story = {
  render: () => (
    <div className='flex items-center gap-4xs'>
      <Checkbox defaultChecked />
      <Checkbox />
      <Checkbox defaultChecked />
    </div>
  ),
};
