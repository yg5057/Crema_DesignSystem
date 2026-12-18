import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/atoms';
import { Modal } from '@/components/organisms';

function Example({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type='button' onClick={() => setOpen(true)}>모달 열기</Button>
      <Modal open={open} title={title} onClose={() => setOpen(false)} confirmLabel='등록하러 가기' onConfirm={() => setOpen(false)}>
        <p className='whitespace-pre-line'>{content}</p>
      </Modal>
    </>
  );
}

const meta: Meta<typeof Example> = {
  title: 'Organisms/Modal',
  component: Example,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Example>;

export const Certification: Story = {
  args: {
    title: '선배 인증이 완료되었습니다!',
    content: '지금부터 커피챗을 등록할 수 있어요.\n당신만이 들려줄 수 있는 특별한 경험을\n후배와 함께 나눠보세요.',
  },
};

export const EmptyCoffeeChat: Story = {
  args: {
    title: '등록한 커피챗이 없습니다.',
    content: '나의 커피챗을 확인하기 위해서는\n커피챗 등록이 필요합니다.\n마이페이지에서 커피챗을 등록해주세요.',
  },
};
