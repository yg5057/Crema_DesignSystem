import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Select } from '@/components/molecules';

const OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'scheduled', label: '예정' },
  { value: 'done', label: '완료' },
];

function ControlledSelect({ initial }: { initial?: string }) {
  const [value, setValue] = useState<string | undefined>(initial);
  return <Select options={OPTIONS} value={value} onChange={setValue} />;
}

const meta: Meta<typeof Select> = {
  title: 'Molecules/Select',
  component: Select,
  tags: ['autodocs'],
  decorators: [(Story) => <div className='h-[180px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = { render: () => <ControlledSelect initial='scheduled' /> };
export const Empty: Story = { render: () => <ControlledSelect /> };
