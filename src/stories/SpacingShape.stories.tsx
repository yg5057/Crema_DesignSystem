import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = { title: "Tokens/Spacing & Shape" };
export default meta;

const spacing: [string, string][] = [
  ["none","0px"],["7xs","2px"],["6xs","4px"],["5xs","8px"],["4xs","12px"],
  ["3xs","16px"],["2xs","20px"],["xs","24px"],["sm","28px"],["md","32px"],
  ["lg","36px"],["xl","40px"],["2xl","44px"],["3xl","48px"],["4xl","52px"],
  ["5xl","56px"],["6xl","60px"],["7xl","64px"],
];

const radius: [string, string][] = [
  ["none","0px"],["3xs","2px"],["2xs","4px"],["xs","8px"],["sm","12px"],
  ["md","16px"],["lg","20px"],["xl","24px"],["2xl","28px"],["3xl","32px"],["circle","999px"],
];

export const Spacing: StoryObj = {
  render: () => (
    <div className="space-y-5xs font-sans">
      {spacing.map(([name, px]) => (
        <div key={name} className="flex items-center gap-3xs">
          <code className="w-[80px] text-caption3 text-label-subtler">{name}</code>
          <code className="w-[48px] text-caption3 text-label-subtler">{px}</code>
          <div className="h-4 bg-fill-primary" style={{ width: px }} />
        </div>
      ))}
    </div>
  ),
};

export const Radius: StoryObj = {
  render: () => (
    <div className="flex flex-wrap gap-3xs font-sans">
      {radius.map(([name, px]) => (
        <div key={name} className="text-center">
          <div
            className="h-16 w-16 border-lg border-line-primary bg-fill-selected-orange"
            style={{ borderRadius: px }}
          />
          <p className="mt-6xs text-label5-medium text-label-subtle">{name}</p>
        </div>
      ))}
    </div>
  ),
};

const shadows: [string, string][] = [
  ["dropdown", "shadow-dropdown"],
  ["card", "shadow-card"],
  ["emphasize", "shadow-emphasize"],
];

export const Shadow: StoryObj = {
  render: () => (
    <div className="flex gap-md bg-fill-footer-gray p-md font-sans">
      {shadows.map(([name, cls]) => (
        <div key={name} className={`${cls} h-28 w-40 rounded-sm bg-fill-white p-4xs`}>
          <p className="text-label4-semibold text-label-strong">shadow-{name}</p>
        </div>
      ))}
    </div>
  ),
};

const weights: [string, string][] = [
  ["sm", "border-sm"],
  ["md", "border-md"],
  ["lg", "border-lg"],
];

export const BorderWeight: StoryObj = {
  render: () => (
    <div className="flex gap-md font-sans">
      {weights.map(([name, cls]) => (
        <div key={name} className={`${cls} h-20 w-32 rounded-xs border-line-strong p-4xs`}>
          <p className="text-label5-medium text-label-subtle">border-{name}</p>
        </div>
      ))}
    </div>
  ),
};
