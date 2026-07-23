import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from '@/components/molecules';

function ControlledPagination({ initial = 1, totalPages = 10 }: { initial?: number; totalPages?: number }) {
  const [page, setPage] = useState(initial);
  return <Pagination page={page} totalPages={totalPages} onChange={setPage} />;
}

const meta: Meta<typeof Pagination> = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Pagination>;

export const FirstWindow: Story = { render: () => <ControlledPagination initial={1} /> };
export const SecondWindow: Story = { render: () => <ControlledPagination initial={6} /> };
