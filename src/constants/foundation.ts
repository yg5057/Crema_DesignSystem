// ─── Font ────────────────────────────────────────────────────────────
export const FONT = "'Pretendard Variable', 'Pretendard', -apple-system, sans-serif";

// ── Color Primitive ──────────────────────────────────────────────────
export type ColorSwatch = { step: string | number; hex: string };

export const PRIMITIVE_COLORS: Record<string, ColorSwatch[]> = {
  Gray: [
    { step: 900, hex: '#1C1C1C' },
    { step: 800, hex: '#3D3D3D' },
    { step: 700, hex: '#595959' },
    { step: 600, hex: '#6E6E6E' },
    { step: 500, hex: '#8C8C8C' },
    { step: 400, hex: '#ADADAD' },
    { step: 300, hex: '#C7C7C7' },
    { step: 200, hex: '#DCDCDC' },
    { step: 100, hex: '#EFEFEF' },
    { step: 50, hex: '#F7F7F7' },
  ],
  Orange: [
    { step: 900, hex: '#6B1E07' },
    { step: 800, hex: '#8E2A0D' },
    { step: 700, hex: '#B83A16' },
    { step: 600, hex: '#D14721' },
    { step: 500, hex: '#E55A2B' },
    { step: 400, hex: '#EC7A55' },
    { step: 300, hex: '#F2A080' },
    { step: 200, hex: '#F6C4AD' },
    { step: 100, hex: '#FAE0D5' },
    { step: 50, hex: '#FDF3EE' },
  ],
  Red: [
    { step: 900, hex: '#7A0D0D' },
    { step: 800, hex: '#A01515' },
    { step: 700, hex: '#BE1C1C' },
    { step: 600, hex: '#D42222' },
    { step: 500, hex: '#E53B3B' },
    { step: 400, hex: '#EE6B6B' },
    { step: 300, hex: '#F49898' },
    { step: 200, hex: '#F9C3C3' },
    { step: 100, hex: '#FDE9E9' },
  ],
  Green: [
    { step: 900, hex: '#0D4A2E' },
    { step: 800, hex: '#17663F' },
    { step: 700, hex: '#1E8750' },
    { step: 600, hex: '#22A361' },
    { step: 500, hex: '#2ABD70' },
    { step: 400, hex: '#54CC8E' },
    { step: 300, hex: '#7DDBA9' },
    { step: 200, hex: '#A8EBC4' },
    { step: 100, hex: '#D2F5E2' },
  ],
  Yellow: [
    { step: 900, hex: '#7A5600' },
    { step: 800, hex: '#9C6E00' },
    { step: 700, hex: '#BD9400' },
    { step: 600, hex: '#D4AE00' },
    { step: 500, hex: '#EDD024' },
    { step: 400, hex: '#F2DC58' },
    { step: 300, hex: '#F5E884' },
    { step: 200, hex: '#F9F2B0' },
    { step: 100, hex: '#FCF8D7' },
    { step: 50, hex: '#FEFDF0' },
  ],
  Common: [
    { step: 'Black', hex: '#000000' },
    { step: 'White', hex: '#FFFFFF' },
  ],
  Transparency: [
    { step: '87%', hex: 'rgba(0,0,0,0.87)' },
    { step: '70%', hex: 'rgba(0,0,0,0.70)' },
    { step: '55%', hex: 'rgba(0,0,0,0.55)' },
    { step: '38%', hex: 'rgba(0,0,0,0.38)' },
    { step: '12%', hex: 'rgba(0,0,0,0.12)' },
  ],
};

// ── Color Semantic ────────────────────────────────────────────────────
export const SEMANTIC_COLORS = {
  Label: [
    { name: 'white', ref: 'CommonWhite', hex: '#FFFFFF' },
    { name: 'deep', ref: 'Gray/900', hex: '#1C1C1C' },
    { name: 'strong', ref: 'Gray/800', hex: '#3D3D3D' },
    { name: 'default', ref: 'Gray/700', hex: '#595959' },
    { name: 'subtle', ref: 'Gray/600', hex: '#6E6E6E' },
    { name: 'subtler', ref: 'Gray/500', hex: '#8C8C8C' },
    { name: 'active', ref: 'Orange/700', hex: '#B83A16' },
    { name: 'primary', ref: 'Orange/500', hex: '#E55A2B' },
    { name: 'error', ref: 'Red/500', hex: '#E53B3B' },
  ],
  Fill: [
    { name: 'white', ref: 'CommonWhite', hex: '#FFFFFF' },
    { name: 'footerGray', ref: 'Gray/50', hex: '#F7F7F7' },
    { name: 'inputGray', ref: 'Gray/100', hex: '#EFEFEF' },
    { name: 'disabled', ref: 'Gray/200', hex: '#DCDCDC' },
    { name: 'light', ref: 'Gray/300', hex: '#C7C7C7' },
    { name: 'medium', ref: 'Gray/400', hex: '#ADADAD' },
    { name: 'active', ref: 'Orange/700', hex: '#B83A16' },
    { name: 'primary', ref: 'Orange/500', hex: '#E55A2B' },
    { name: 'tooltipOrange', ref: 'Orange/200', hex: '#F6C4AD' },
    { name: 'SelectedOrange', ref: 'Orange/100', hex: '#FAE0D5' },
    { name: 'timerRed', ref: 'Red/200', hex: '#F9C3C3' },
    { name: 'foodBarGreen', ref: 'Green/500', hex: '#2ABD70' },
    { name: 'numberYellow', ref: 'Yellow/500', hex: '#EDD024' },
    { name: 'bannerYellow', ref: 'Yellow/100', hex: '#FCF8D7' },
  ],
  Border: [
    { name: 'white', ref: 'CommonWhite', hex: '#FFFFFF' },
    { name: 'strong', ref: 'Gray/900', hex: '#1C1C1C' },
    { name: 'medium', ref: 'Gray/600', hex: '#6E6E6E' },
    { name: 'light', ref: 'Gray/400', hex: '#ADADAD' },
    { name: 'subtle', ref: 'Gray/300', hex: '#C7C7C7' },
    { name: 'subtler', ref: 'Gray/200', hex: '#DCDCDC' },
    { name: 'primary', ref: 'Orange/500', hex: '#E55A2B' },
    { name: 'secondary', ref: 'Orange/200', hex: '#F6C4AD' },
    { name: 'error', ref: 'Red/500', hex: '#E53B3B' },
  ],
  Background: [
    { name: 'default', ref: 'CommonWhite', hex: '#FFFFFF' },
    { name: 'plain', ref: 'CommonWhite', hex: '#FFFFFF' },
  ],
  Opacity: [
    { name: 'deep', ref: 'Transparency/87', hex: 'rgba(0,0,0,0.87)' },
    { name: 'strong', ref: 'Transparency/70', hex: 'rgba(0,0,0,0.70)' },
    { name: 'medium', ref: 'Transparency/55', hex: 'rgba(0,0,0,0.55)' },
    { name: 'light', ref: 'Transparency/38', hex: 'rgba(0,0,0,0.38)' },
    { name: 'subtle', ref: 'Transparency/12', hex: 'rgba(0,0,0,0.12)' },
  ],
};

// ── Typography ────────────────────────────────────────────────────────
export const TYPOGRAPHY = [
  { hierarchy: 'Display1', weight: 600, size: 40, lineHeight: 56, letterSpacing: 0 },
  { hierarchy: 'Display2', weight: 700, size: 32, lineHeight: 48, letterSpacing: -0.5 },
  { hierarchy: 'Title1', weight: 700, size: 32, lineHeight: 48, letterSpacing: 0 },
  { hierarchy: 'Title2/Bold', weight: 700, size: 24, lineHeight: 36, letterSpacing: 0 },
  { hierarchy: 'Title2/Medium', weight: 500, size: 24, lineHeight: 36, letterSpacing: 0 },
  { hierarchy: 'Title3', weight: 700, size: 20, lineHeight: 34, letterSpacing: 0 },
  { hierarchy: 'Title4', weight: 700, size: 18, lineHeight: 18, letterSpacing: 0 },
  { hierarchy: 'Heading1', weight: 600, size: 32, lineHeight: 48, letterSpacing: -0.5 },
  { hierarchy: 'Heading2', weight: 700, size: 24, lineHeight: 24, letterSpacing: 0 },
  { hierarchy: 'Body1', weight: 400, size: 16, lineHeight: 24, letterSpacing: 0 },
  { hierarchy: 'Body2', weight: 600, size: 14, lineHeight: 17, letterSpacing: 0 },
  { hierarchy: 'Body3', weight: 400, size: 12, lineHeight: 17, letterSpacing: 0 },
  { hierarchy: 'Label1/Semibold', weight: 600, size: 20, lineHeight: 20, letterSpacing: 0 },
  { hierarchy: 'Label1/Regular', weight: 400, size: 20, lineHeight: 20, letterSpacing: 0 },
  { hierarchy: 'Label2', weight: 700, size: 18, lineHeight: 18, letterSpacing: 0 },
  { hierarchy: 'Label3/Semibold', weight: 600, size: 16, lineHeight: 16, letterSpacing: 0 },
  { hierarchy: 'Label3/Medium', weight: 500, size: 16, lineHeight: 16, letterSpacing: 0 },
  { hierarchy: 'Label4/Bold', weight: 700, size: 14, lineHeight: 14, letterSpacing: 0 },
  { hierarchy: 'Label4/Semibold', weight: 600, size: 14, lineHeight: 14, letterSpacing: -0.5 },
  { hierarchy: 'Label4/Medium', weight: 500, size: 14, lineHeight: 14, letterSpacing: 0 },
  { hierarchy: 'Label5/Bold', weight: 700, size: 12, lineHeight: 12, letterSpacing: 0 },
  { hierarchy: 'Label5/Semibold', weight: 600, size: 12, lineHeight: 12, letterSpacing: 0 },
  { hierarchy: 'Label5/Medium', weight: 500, size: 12, lineHeight: 12, letterSpacing: 0 },
  { hierarchy: 'Caption1', weight: 500, size: 16, lineHeight: 19, letterSpacing: 0 },
  { hierarchy: 'Caption2/Bold', weight: 700, size: 14, lineHeight: 14, letterSpacing: 0 },
  { hierarchy: 'Caption2/Medium', weight: 500, size: 14, lineHeight: 14, letterSpacing: 0 },
  { hierarchy: 'Caption3', weight: 400, size: 12, lineHeight: 18, letterSpacing: 0 },
];

// ── Spacing ───────────────────────────────────────────────────────────
export const SPACING = [
  { name: 'none', primitive: 'unit-0', px: 0 },
  { name: '7xs', primitive: 'unit-2', px: 2 },
  { name: '6xs', primitive: 'unit-4', px: 4 },
  { name: '5xs', primitive: 'unit-8', px: 8 },
  { name: '4xs', primitive: 'unit-12', px: 12 },
  { name: '3xs', primitive: 'unit-16', px: 16 },
  { name: '2xs', primitive: 'unit-20', px: 20 },
  { name: 'xs', primitive: 'unit-24', px: 24 },
  { name: 'sm', primitive: 'unit-28', px: 28 },
  { name: 'md', primitive: 'unit-32', px: 32 },
  { name: 'lg', primitive: 'unit-36', px: 36 },
  { name: 'xl', primitive: 'unit-40', px: 40 },
  { name: '2xl', primitive: 'unit-44', px: 44 },
  { name: '3xl', primitive: 'unit-48', px: 48 },
  { name: '4xl', primitive: 'unit-52', px: 52 },
  { name: '5xl', primitive: 'unit-56', px: 56 },
  { name: '6xl', primitive: 'unit-60', px: 60 },
  { name: '7xl', primitive: 'unit-64', px: 64 },
];

// ── Shape ─────────────────────────────────────────────────────────────
export const RADIUS = [
  { name: 'none', primitive: 'unit-0', px: 0 },
  { name: 'radius-3xs', primitive: 'unit-2', px: 2 },
  { name: 'radius-2xs', primitive: 'unit-4', px: 4 },
  { name: 'radius-xs', primitive: 'unit-8', px: 8 },
  { name: 'radius-sm', primitive: 'unit-12', px: 12 },
  { name: 'radius-md', primitive: 'unit-16', px: 16 },
  { name: 'radius-lg', primitive: 'unit-20', px: 20 },
  { name: 'radius-xl', primitive: 'unit-24', px: 24 },
  { name: 'radius-2xl', primitive: 'unit-28', px: 28 },
  { name: 'radius-3xl', primitive: 'unit-32', px: 32 },
  { name: 'radius-circle', primitive: 'unit-999', px: 999 },
];

export const BORDER_WEIGHT = [
  { name: 'border-weight-sm', px: 1 },
  { name: 'border-weight-md', px: 1.5 },
  { name: 'border-weight-lg', px: 2 },
];

// ── Shadow ────────────────────────────────────────────────────────────
export const SHADOWS = [
  {
    name: 'dropdown',
    layers: [{ x: 0, y: 4, blur: 10, spread: 0, color: '#000000', opacity: '12%' }],
    css: '0px 4px 10px 0px rgba(0,0,0,0.12)',
  },
  {
    name: 'card',
    layers: [
      { x: 0, y: 0, blur: 4, spread: 0, color: '#5F5F60', opacity: '12%' },
      { x: 0, y: 2, blur: 8, spread: 0, color: '#5F5F60', opacity: '8%' },
    ],
    css: '0px 0px 4px 0px rgba(95,95,96,0.12), 0px 2px 8px 0px rgba(95,95,96,0.08)',
  },
  {
    name: 'emphasize',
    layers: [
      { x: 0, y: 0, blur: 1.5, spread: 0, color: '#000000', opacity: '38%' },
      { x: 0, y: 4, blur: 12, spread: 0, color: '#000000', opacity: '4%' },
    ],
    css: '0px 0px 1.5px 0px rgba(0,0,0,0.38), 0px 4px 12px 0px rgba(0,0,0,0.04)',
  },
];

// ── Icon Sizes ────────────────────────────────────────────────────────
export const ICON_SIZES = [
  { name: 'icon-xs', px: 12 },
  { name: 'icon-sm', px: 16 },
  { name: 'icon-md', px: 18 },
  { name: 'icon-base', px: 20 },
  { name: 'icon-lg', px: 24 },
  { name: 'icon-xl', px: 32 },
];

// ── Breakpoints ───────────────────────────────────────────────────────
export const BREAKPOINTS = [
  { name: 'Mobile', minWidth: 360, maxWidth: 767, columns: 4, gutter: 16, margin: 16, note: '4 Column Grid' },
  { name: 'Tablet', minWidth: 768, maxWidth: 1023, columns: 8, gutter: 16, margin: 24, note: '8 Column Grid' },
  { name: 'PC (Nav)', minWidth: 1024, maxWidth: 1279, columns: 12, gutter: 20, margin: 32, note: '12 Column Grid' },
  { name: 'PC (Desktop)', minWidth: 1280, maxWidth: null, columns: 12, gutter: 20, margin: 40, note: '12 Column Grid, max-width 1280px' },
];

// ── Navigation ────────────────────────────────────────────────────────
export type PageKey =
  | 'color-primitive'
  | 'color-semantic'
  | 'typography'
  | 'spacing'
  | 'shape'
  | 'shadow'
  | 'icon'
  | 'breakpoint'
  | 'atoms'
  | 'molecules'
  | 'organisms';

export type NavItem = { key: PageKey; label: string; num: string };

export const COMPONENT_NAV_ITEMS: NavItem[] = [
  { key: 'atoms', label: 'Atoms', num: '09' },
  { key: 'molecules', label: 'Molecules', num: '10' },
  { key: 'organisms', label: 'Organisms', num: '11' },
];

export const NAV_ITEMS: NavItem[] = [
  { key: 'color-primitive', label: 'Color Primitive', num: '01' },
  { key: 'color-semantic', label: 'Color Semantic', num: '02' },
  { key: 'typography', label: 'Typography', num: '03' },
  { key: 'spacing', label: 'Spacing', num: '04' },
  { key: 'shape', label: 'Shape', num: '05' },
  { key: 'shadow', label: 'Shadow', num: '06' },
  { key: 'icon', label: 'Icon', num: '07' },
  { key: 'breakpoint', label: 'Breakpoint', num: '08' },
];
