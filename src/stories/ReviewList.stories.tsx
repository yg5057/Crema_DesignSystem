import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ReviewItem, ReviewList, type Review } from '@/components/organisms';

const REVIEWS: Review[] = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  rating: 4.5,
  content: '리뷰내용 스포일러 방지하기 위해 최대 100자로 제한\n리뷰내용 스포일러 방지하기 위해 최대 100자로 제한',
  author: '닉네임',
  date: '2025.08.26',
}));

function PagedReviewList() {
  const [page, setPage] = useState(1);
  return <ReviewList reviews={REVIEWS} page={page} totalPages={5} onPageChange={setPage} className='w-[720px]' />;
}

const meta: Meta<typeof ReviewList> = {
  title: 'Organisms/ReviewList',
  component: ReviewList,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof ReviewList>;

export const Default: Story = { render: () => <PagedReviewList /> };

export const 페이지네이션없음: Story = {
  render: () => <ReviewList reviews={REVIEWS.slice(0, 2)} className='w-[720px]' />,
};

export const 리뷰한건: Story = {
  render: () => <ReviewItem review={REVIEWS[0]} className='w-[720px]' />,
};
