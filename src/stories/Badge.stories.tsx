import type { Meta, StoryObj } from '@storybook/react';
import { MicOff, Clock } from 'lucide-react';
import { Badge } from '@/components/atoms';

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: '대상', variant: 'filled', size: 'md', shape: 'pill' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'soft', 'outline', 'soft-outline', 'outline-gray', 'filled-gray', 'plain', 'dark', 'success', 'warning', 'count'],
    },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    shape: { control: 'radio', options: ['pill', 'rounded'] },
  },
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Filled: Story = {};

export const Count: Story = { args: { variant: 'count', children: '12' } };

export const Status: Story = {
  name: '상태 (후배/선배)',
  render: () => (
    <div className='flex gap-4xs'>
      <Badge variant='success' size='sm'>후배</Badge>
      <Badge variant='warning' size='sm'>선배</Badge>
    </div>
  ),
};

export const Target: Story = {
  name: '대상 뱃지',
  render: () => (
    <div className='flex items-center gap-4xs'>
      <Badge variant='filled'>대상</Badge>
      <Badge variant='soft'>대상</Badge>
      <Badge variant='outline'>대상</Badge>
      <Badge variant='outline-gray'>대상</Badge>
      <Badge variant='filled-gray'>대상</Badge>
    </div>
  ),
};

export const Text: Story = {
  name: '텍스트 뱃지',
  render: () => (
    <div className='flex flex-col items-start gap-4xs'>
      <div className='flex items-center gap-4xs'>
        <Badge variant='plain' shape='rounded'>여덟글자여덟글자</Badge>
        <Badge variant='dark' shape='rounded' icon={<MicOff size={12} />}>후배_홍길동</Badge>
      </div>
      <div className='flex items-center gap-4xs'>
        <Badge variant='plain' shape='rounded' size='lg'>여덟글자까지가능</Badge>
        <Badge variant='soft-outline' shape='rounded' size='lg'>여덟글자여덟글자</Badge>
        <Badge variant='plain' shape='rounded' size='lg'>15:00 ~ 23:00</Badge>
      </div>
      <div className='flex items-center gap-4xs'>
        <Badge variant='filled' shape='rounded' size='lg'>여덟글자까지가능</Badge>
        <Badge variant='filled' shape='rounded' size='lg'>여덟글자여덟글자</Badge>
        <Badge variant='plain' shape='rounded' size='lg' icon={<Clock size={14} />}>15:00 ~ 23:00</Badge>
      </div>
    </div>
  ),
};
