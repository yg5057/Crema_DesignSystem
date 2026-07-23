import type { Meta, StoryObj } from '@storybook/react';
import { CoffeeChatBanner } from '@/components/organisms';

const meta: Meta<typeof CoffeeChatBanner> = {
  title: 'Organisms/CoffeeChatBanner',
  component: CoffeeChatBanner,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof CoffeeChatBanner>;

export const Default: Story = {
  args: {
    category: '디자인',
    tags: ['직무 전환', '포트폴리오', '자소서', '면접', '합격 경험', '실무'],
    title: '실내디자인이나 프로덕트 디자인이나 같은 디자인 아닌가요?',
    rating: 4.5,
    count: 10,
    keywords: ['당연히아님', '비전공자', '서류광탈', '편한분위기', '인테리어조언불가'],
  },
};

export const 별점없음: Story = {
  args: {
    category: '디자인',
    tags: ['직무 전환', '포트폴리오'],
    title: '실내디자인이나 프로덕트 디자인이나 같은 디자인 아닌가요?',
  },
};
