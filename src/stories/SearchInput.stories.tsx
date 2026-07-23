import type { Meta, StoryObj } from '@storybook/react';
import { SearchInput } from '@/components/molecules';

const meta: Meta<typeof SearchInput> = {
  title: 'Molecules/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  args: { placeholder: '어떤 커리어 고민이 있나요?', shape: 'pill', tone: 'gray' },
  argTypes: {
    shape: { control: 'radio', options: ['pill', 'bar'] },
    tone: { control: 'radio', options: ['gray', 'white'] },
  },
  decorators: [(Story) => <div className='w-[320px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof SearchInput>;

export const PillGray: Story = {};
export const PillWhite: Story = { args: { tone: 'white' } };
export const Bar: Story = {
  args: { shape: 'bar', placeholder: '커피챗 제목이나 태그를 검색해보세요!' },
  decorators: [(Story) => <div className='w-[480px]'><Story /></div>],
};
