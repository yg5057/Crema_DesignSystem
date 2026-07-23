import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from '@/components/molecules';

const ITEMS = [
  { key: 'chat', label: '채팅', count: 12 },
  { key: 'files', label: '공유된 자료' },
];

function ControlledTabs() {
  const [value, setValue] = useState('chat');
  return <Tabs items={ITEMS} value={value} onChange={setValue} className='w-[480px]' />;
}

const meta: Meta<typeof Tabs> = {
  title: 'Molecules/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = { render: () => <ControlledTabs /> };
