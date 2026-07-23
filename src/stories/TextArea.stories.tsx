import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from '@/components/molecules';

const meta: Meta<typeof TextArea> = {
  title: 'Molecules/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  args: { placeholder: '사전 전달 내용을 작성해주세요. 자세할수록 선배가 참고하기에 용이합니다.', maxLength: 500, rows: 5 },
  decorators: [(Story) => <div className='w-[480px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof TextArea>;

export const Default: Story = {};
export const Short: Story = { args: { maxLength: 60, rows: 2 } };
