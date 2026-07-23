import type { Meta, StoryObj } from '@storybook/react';
import { NotFound } from '@/components/organisms';

const meta: Meta<typeof NotFound> = {
  title: 'Organisms/NotFound',
  component: NotFound,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

type Story = StoryObj<typeof NotFound>;

export const Default: Story = {};
