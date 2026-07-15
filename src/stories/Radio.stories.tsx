import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from '@/components/atoms';

const meta: Meta<typeof Radio> = {
  title: 'Atoms/Radio',
  component: Radio,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Radio>;

export const Checked: Story = { args: { defaultChecked: true } };
export const Unchecked: Story = {};
export const WithLabel: Story = { args: { defaultChecked: true, label: '선택 항목' } };
export const Disabled: Story = { args: { disabled: true } };

export const Group: Story = {
  render: () => (
    <div className='flex items-center gap-4xs'>
      <Radio name='demo' />
      <Radio name='demo' defaultChecked />
    </div>
  ),
};
