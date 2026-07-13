import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "주문하기", variant: "primary", size: "md" },
  argTypes: {
    variant: { control: "radio", options: ["primary", "secondary", "ghost"] },
    size: { control: "radio", options: ["sm", "md", "lg"] },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: "secondary", children: "장바구니 담기" } };
export const Ghost: Story = { args: { variant: "ghost", children: "더 보기" } };
export const Disabled: Story = { args: { disabled: true, children: "품절" } };
export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4xs">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
