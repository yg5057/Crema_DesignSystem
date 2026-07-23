import type { Meta, StoryObj } from '@storybook/react';
import { InfoBanner } from '@/components/molecules';

const meta: Meta<typeof InfoBanner> = {
  title: 'Molecules/InfoBanner',
  component: InfoBanner,
  tags: ['autodocs'],
  args: {
    items: [
      { label: '대상', content: '전공과 다른 직무를 준비하는 취준생' },
      { label: '상황', content: '"내가 이 길을 가도 괜찮을까?" 고민될 때' },
      { label: '내용', content: '비전공자로서 겪은 현실적인 어려움과 성장 경험' },
    ],
  },
  decorators: [(Story) => <div className='w-[560px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof InfoBanner>;

export const Default: Story = {};
