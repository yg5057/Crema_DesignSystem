import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from '@/components/atoms';

const meta: Meta<typeof Toggle> = {
  title: 'Atoms/Toggle',
  component: Toggle,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Toggle>;

export const On: Story = { args: { defaultChecked: true } };
export const Off: Story = { args: { defaultChecked: false } };
export const Disabled: Story = { args: { disabled: true } };

export const States: Story = {
  render: () => (
    <div className='flex items-center gap-4xs'>
      <Toggle defaultChecked />
      <Toggle />
      <Toggle disabled />
    </div>
  ),
};
