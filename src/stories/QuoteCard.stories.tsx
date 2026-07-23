import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@/components/atoms';
import { QuoteCard } from '@/components/molecules';

const meta: Meta<typeof QuoteCard> = {
  title: 'Molecules/QuoteCard',
  component: QuoteCard,
  tags: ['autodocs'],
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
  decorators: [(Story) => <div className='w-[560px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof QuoteCard>;

export const Default: Story = {
  render: () => (
    <QuoteCard title="실내디자인에서 '실내' 빼기" extra={<Badge variant='soft-outline' size='sm'>직무 전환</Badge>}>
      작은 프로젝트 경험을 설득력 있게 담는 것부터 시작해서 포트폴리오를 완성했어요
    </QuoteCard>
  ),
};
