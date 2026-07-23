import type { Meta, StoryObj } from '@storybook/react';
import { Coffee } from 'lucide-react';
import { Button } from '@/components/Button';
import { ListRow, StarRating } from '@/components/molecules';

const meta: Meta<typeof ListRow> = {
  title: 'Molecules/ListRow',
  component: ListRow,
  tags: ['autodocs'],
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
  decorators: [(Story) => <div className='w-[720px]'><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof ListRow>;

const OutlineButton = ({ children, disabled = false }: { children: string; disabled?: boolean }) => (
  <button
    type='button'
    disabled={disabled}
    className='inline-flex h-md items-center rounded-2xs border-sm border-line-primary bg-fill-white px-4xs text-label4-semibold text-label-primary disabled:border-none disabled:bg-fill-disabled disabled:text-label-subtler'
  >
    {children}
  </button>
);

export const Active: Story = {
  render: () => (
    <ListRow
      name='열글자닉네임까지가능'
      date='25.08.26 (수)'
      time='19:00 ~ 19:30 (30분)'
      state='active'
      actions={
        <>
          <Button size='sm'>
            커피챗 입장하기 <Coffee size={14} />
          </Button>
          <OutlineButton>사전자료</OutlineButton>
        </>
      }
    />
  ),
};

export const Default: Story = {
  render: () => (
    <ListRow name='열글자닉네임까지가능' date='25.08.26 (수)' time='19:00 ~ 19:30 (30분)' actions={<OutlineButton>사전자료</OutlineButton>} />
  ),
};

export const Disabled: Story = {
  render: () => (
    <ListRow
      name='열글자닉네임까지가능'
      date='25.08.20 (수)'
      time='19:00 ~ 19:30 (30분)'
      state='disabled'
      actions={<OutlineButton disabled>사전자료</OutlineButton>}
    />
  ),
};

export const WithReview: Story = {
  name: '리뷰 포함',
  render: () => (
    <div className='overflow-hidden rounded-sm shadow-card'>
      <ListRow name='열글자닉네임까지가능' date='25.08.30 (수)' time='19:00 ~ 19:30 (30분)' actions={<OutlineButton>편집</OutlineButton>} className='rounded-b-none shadow-none' />
      <div className='flex flex-col gap-4xs bg-fill-footer-gray px-xl py-3xs'>
        <StarRating value={5} showValue />
        <p className='text-label4-medium leading-relaxed text-label-strong'>
          리뷰내용 스포일러 방지하기 위해 최대 100자로 제한
          <br />
          리뷰내용 스포일러 방지하기 위해 최대 100자로 제한
        </p>
      </div>
    </div>
  ),
};
