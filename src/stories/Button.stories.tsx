import type { Meta, StoryObj } from '@storybook/react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: '텍스트', variant: 'primary', size: 'md', shape: 'square' },
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary', 'white', 'soft', 'ghost'] },
    size: { control: 'radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    shape: { control: 'radio', options: ['square', 'pill'] },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const White: Story = { args: { variant: 'white' } };
export const Soft: Story = { args: { variant: 'soft' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: () => (
    <div className='flex flex-col items-center gap-4xs'>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div key={size} className='flex items-center gap-4xs'>
          <Button size={size}>텍스트</Button>
          <Button size={size} variant='secondary'>텍스트</Button>
          <Button size={size} variant='white'>텍스트</Button>
          <Button size={size} disabled>텍스트</Button>
        </div>
      ))}
    </div>
  ),
};

export const Pill: Story = {
  render: () => (
    <div className='flex flex-col items-center gap-4xs'>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className='flex items-center gap-4xs'>
          <Button size={size} shape='pill'>텍스트</Button>
          <Button size={size} shape='pill' variant='secondary'>텍스트</Button>
          <Button size={size} shape='pill' variant='white'>텍스트</Button>
          <Button size={size} shape='pill' disabled>텍스트</Button>
        </div>
      ))}
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div className='flex w-[520px] flex-col gap-4xs'>
      <Button variant='soft' fullWidth>
        <Plus size={16} /> 일정 추가
      </Button>
      <Button variant='soft' fullWidth disabled>
        <Plus size={16} /> 일정 추가
      </Button>
      <Button variant='white' fullWidth>
        <X size={16} /> 추가된 일정 삭제
      </Button>
    </div>
  ),
};
