import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = { title: "Tokens/Colors" };
export default meta;

const primitives: Record<string, Record<string, string>> = {
  Gray: { 50:"#F7F7F7",100:"#EFEFEF",200:"#DCDCDC",300:"#C7C7C7",400:"#ADADAD",500:"#8C8C8C",600:"#6E6E6E",700:"#595959",800:"#3D3D3D",900:"#1C1C1C" },
  Orange: { 50:"#FDF3EE",100:"#FAE0D5",200:"#F6C4AD",300:"#F2A080",400:"#EC7A55",500:"#E55A2B",600:"#D14721",700:"#B83A16",800:"#8E2A0D",900:"#6B1E07" },
  Red: { 100:"#FDE9E9",200:"#F9C3C3",300:"#F49898",400:"#EE6B6B",500:"#E53B3B",600:"#D42222",700:"#BE1C1C",800:"#A01515",900:"#7A0D0D" },
  Green: { 100:"#D2F5E2",200:"#A8EBC4",300:"#7DDBA9",400:"#54CC8E",500:"#2ABD70",600:"#22A361",700:"#1E8750",800:"#17663F",900:"#0D4A2E" },
  Yellow: { 50:"#FEFDF0",100:"#FCF8D7",200:"#F9F2B0",300:"#F5E884",400:"#F2DC58",500:"#EDD024",600:"#D4AE00",700:"#BD9400",800:"#9C6E00",900:"#7A5600" },
};

const semanticGroups: Record<string, [string, string][]> = {
  "Label (text-label-*)": [
    ["white","#FFFFFF"],["deep","#1C1C1C"],["strong","#3D3D3D"],["DEFAULT","#595959"],
    ["subtle","#6E6E6E"],["subtler","#8C8C8C"],["active","#B83A16"],["primary","#E55A2B"],["error","#E53B3B"],
  ],
  "Fill (bg-fill-*)": [
    ["white","#FFFFFF"],["footer-gray","#F7F7F7"],["input-gray","#EFEFEF"],["disabled","#DCDCDC"],
    ["light","#C7C7C7"],["medium","#ADADAD"],["active","#B83A16"],["primary","#E55A2B"],
    ["tooltip-orange","#F6C4AD"],["selected-orange","#FAE0D5"],["timer-red","#F9C3C3"],
    ["foodbar-green","#2ABD70"],["number-yellow","#EDD024"],["banner-yellow","#FCF8D7"],
  ],
  "Border (border-line-*)": [
    ["white","#FFFFFF"],["strong","#1C1C1C"],["medium","#6E6E6E"],["light","#ADADAD"],
    ["subtle","#C7C7C7"],["subtler","#DCDCDC"],["primary","#E55A2B"],["secondary","#F6C4AD"],["error","#E53B3B"],
  ],
  "Dim / Opacity (bg-dim-*)": [
    ["deep","rgba(0,0,0,0.87)"],["strong","rgba(0,0,0,0.70)"],["medium","rgba(0,0,0,0.55)"],
    ["light","rgba(0,0,0,0.38)"],["subtle","rgba(0,0,0,0.12)"],
  ],
};

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="w-[120px]">
      <div className="h-14 rounded-2xs border-sm border-line-subtler" style={{ background: value }} />
      <p className="mt-6xs text-label5-semibold text-label-strong">{name}</p>
      <p className="text-caption3 text-label-subtler">{value}</p>
    </div>
  );
}

export const Primitive: StoryObj = {
  render: () => (
    <div className="space-y-md font-sans">
      {Object.entries(primitives).map(([group, steps]) => (
        <section key={group}>
          <h3 className="mb-4xs text-title3 text-label-deep">{group}</h3>
          <div className="flex flex-wrap gap-4xs">
            {Object.entries(steps).map(([step, hex]) => (
              <Swatch key={step} name={`${group.toLowerCase()}-${step}`} value={hex} />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Semantic: StoryObj = {
  render: () => (
    <div className="space-y-md font-sans">
      {Object.entries(semanticGroups).map(([group, items]) => (
        <section key={group}>
          <h3 className="mb-4xs text-title3 text-label-deep">{group}</h3>
          <div className="flex flex-wrap gap-4xs">
            {items.map(([name, value]) => (
              <Swatch key={name} name={name} value={value} />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};
