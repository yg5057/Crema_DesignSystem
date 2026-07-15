import type { Meta, StoryObj } from '@storybook/react';
import { Settings, Mic, Video, ScreenShare, Phone } from 'lucide-react';
import { IconButton } from '@/components/atoms';

const meta: Meta<typeof IconButton> = {
  title: 'Atoms/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: { variant: 'default', size: 'md', 'aria-label': '설정' },
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'danger', 'ghost'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
  render: (args) => (
    <IconButton {...args}>
      <Settings size={20} />
    </IconButton>
  ),
};

export const CallBar: Story = {
  name: '통화 컨트롤 예시',
  render: () => (
    <div className='flex items-center gap-4xs'>
      <IconButton size='lg' aria-label='설정'><Settings size={20} /></IconButton>
      <IconButton size='lg' aria-label='마이크'><Mic size={20} /></IconButton>
      <IconButton size='lg' aria-label='카메라'><Video size={20} /></IconButton>
      <IconButton size='lg' aria-label='화면 공유'><ScreenShare size={20} /></IconButton>
      <IconButton size='lg' variant='danger' aria-label='통화 종료'><Phone size={20} /></IconButton>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className='flex items-center gap-4xs'>
      <IconButton size='sm' aria-label='설정'><Settings size={16} /></IconButton>
      <IconButton size='md' aria-label='설정'><Settings size={20} /></IconButton>
      <IconButton size='lg' aria-label='설정'><Settings size={24} /></IconButton>
    </div>
  ),
};
