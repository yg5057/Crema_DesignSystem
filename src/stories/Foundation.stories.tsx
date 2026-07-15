import type { Meta, StoryObj } from '@storybook/react';
import { ColorPrimitivePage } from '@/components/foundation/color-primitive';
import { ColorSemanticPage } from '@/components/foundation/color-semantic';
import { TypographyPage } from '@/components/foundation/typography';
import { SpacingPage } from '@/components/foundation/spacing';
import { ShapePage } from '@/components/foundation/shape';
import { ShadowPage } from '@/components/foundation/shadow';
import { IconPage } from '@/components/foundation/icon';
import { BreakpointPage } from '@/components/foundation/breakpoint';

const meta: Meta = {
  title: 'Foundation',
  // 페이지와 동일하게 회색 배경 위에서 흰색 카드가 보이도록 설정
  parameters: { backgrounds: { default: 'fill/footer-gray' } },
};
export default meta;

export const ColorPrimitive: StoryObj = { render: () => <ColorPrimitivePage /> };
export const ColorSemantic: StoryObj = { render: () => <ColorSemanticPage /> };
export const Typography: StoryObj = { render: () => <TypographyPage /> };
export const Spacing: StoryObj = { render: () => <SpacingPage /> };
export const Shape: StoryObj = { render: () => <ShapePage /> };
export const Shadow: StoryObj = { render: () => <ShadowPage /> };
export const Icon: StoryObj = { render: () => <IconPage /> };
export const Breakpoint: StoryObj = { render: () => <BreakpointPage /> };
