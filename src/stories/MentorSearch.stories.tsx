import type { Meta, StoryObj } from '@storybook/react';
import { MentorSearch } from '@/components/pages/MentorSearch';

const meta: Meta<typeof MentorSearch> = {
  title: 'Pages/MentorSearch',
  component: MentorSearch,
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof MentorSearch>;
export const Responsive: Story = {};
