import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from '@/components/molecules';

const meta: Meta<typeof TextField> = {
  title: 'Molecules/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { placeholder: '닉네임 입력값', helper: '이미 사용 중인 닉네임입니다.', maxLength: 10, showCount: true },
  decorators: [(Story) => <div className='w-[320px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: '닉네임 입력값', helper: undefined, showCount: false, maxLength: undefined } };
export const Disabled: Story = { args: { disabled: true, showCount: false } };
export const Error: Story = { args: { error: '이미 사용 중인 닉네임입니다.', helper: undefined, showCount: false, defaultValue: '닉네임 입력값' } };
