import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = { title: "Tokens/Typography" };
export default meta;

const styles: [string, string][] = [
  ["display1", "text-display1"],
  ["display2", "text-display2"],
  ["title1", "text-title1"],
  ["title2-bold", "text-title2-bold"],
  ["title2-medium", "text-title2-medium"],
  ["title3", "text-title3"],
  ["title4", "text-title4"],
  ["heading1", "text-heading1"],
  ["heading2", "text-heading2"],
  ["body1", "text-body1"],
  ["body2", "text-body2"],
  ["body3", "text-body3"],
  ["label1-semibold", "text-label1-semibold"],
  ["label1-regular", "text-label1-regular"],
  ["label2", "text-label2"],
  ["label3-semibold", "text-label3-semibold"],
  ["label3-medium", "text-label3-medium"],
  ["label4-bold", "text-label4-bold"],
  ["label4-semibold", "text-label4-semibold"],
  ["label4-medium", "text-label4-medium"],
  ["label5-bold", "text-label5-bold"],
  ["label5-semibold", "text-label5-semibold"],
  ["label5-medium", "text-label5-medium"],
  ["caption1", "text-caption1"],
  ["caption2-bold", "text-caption2-bold"],
  ["caption2-medium", "text-caption2-medium"],
  ["caption3", "text-caption3"],
];

export const Scale: StoryObj = {
  render: () => (
    <div className="space-y-3xs font-sans">
      {styles.map(([name, cls]) => (
        <div key={name} className="flex items-baseline gap-3xs border-b border-line-subtler pb-4xs">
          <code className="w-[180px] shrink-0 text-caption3 text-label-subtler">
            text-{name}
          </code>
          <p className={`${cls} text-label-deep`}>
            크레마 디자인 시스템 Pretendard 123
          </p>
        </div>
      ))}
    </div>
  ),
};
