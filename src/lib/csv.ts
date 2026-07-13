import { BORDER_WEIGHT, BREAKPOINTS, PRIMITIVE_COLORS, RADIUS, SEMANTIC_COLORS, SHADOWS, SPACING, TYPOGRAPHY } from '@/constants/foundation';

function downloadCSV(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const CSV_GENERATORS: Record<string, () => void> = {
  colors_primitive: () => {
    const rows: string[][] = [['Group', 'Step', 'Hex']];
    Object.entries(PRIMITIVE_COLORS).forEach(([group, swatches]) => {
      swatches.forEach((s) => {
        rows.push([group, String(s.step), s.hex]);
      });
    });
    downloadCSV('crema_colors_primitive.csv', rows);
  },
  colors_semantic: () => {
    const rows: string[][] = [['Group', 'Name', 'Reference', 'Hex']];
    Object.entries(SEMANTIC_COLORS).forEach(([group, tokens]) => {
      tokens.forEach((t) => rows.push([group, t.name, t.ref, t.hex]));
    });
    downloadCSV('crema_colors_semantic.csv', rows);
  },
  typography: () => {
    const rows: string[][] = [['Hierarchy', 'Font-Weight', 'Size (px)', 'Line Height (px)', 'Letter Spacing']];
    TYPOGRAPHY.forEach((t) => rows.push([t.hierarchy, String(t.weight), String(t.size), String(t.lineHeight), String(t.letterSpacing)]));
    downloadCSV('crema_typography.csv', rows);
  },
  spacing: () => {
    const rows: string[][] = [['Variable Name', 'Primitive Variable', 'Pixel']];
    SPACING.forEach((s) => rows.push([s.name, s.primitive, String(s.px) + 'px']));
    downloadCSV('crema_spacing.csv', rows);
  },
  shape: () => {
    const rows: string[][] = [['Variable Name', 'Primitive Variable', 'Pixel']];
    RADIUS.forEach((r) => rows.push([r.name, r.primitive, String(r.px) + 'px']));
    BORDER_WEIGHT.forEach((b) => rows.push([b.name, '', String(b.px) + 'px']));
    downloadCSV('crema_shape.csv', rows);
  },
  shadow: () => {
    const rows: string[][] = [['Name', 'Layer', 'X', 'Y', 'Blur', 'Spread', 'Color', 'Opacity', 'CSS']];
    SHADOWS.forEach((s) => s.layers.forEach((l, i) => rows.push([s.name, String(i + 1), String(l.x), String(l.y), String(l.blur), String(l.spread), l.color, l.opacity, i === 0 ? s.css : ''])));
    downloadCSV('crema_shadow.csv', rows);
  },
  breakpoints: () => {
    const rows: string[][] = [['Name', 'Min Width', 'Max Width', 'Columns', 'Gutter', 'Margin', 'Note']];
    BREAKPOINTS.forEach((b) =>
      rows.push([b.name, String(b.minWidth) + 'px', b.maxWidth ? String(b.maxWidth) + 'px' : '∞', String(b.columns), String(b.gutter) + 'px', String(b.margin) + 'px', b.note]),
    );
    downloadCSV('crema_breakpoints.csv', rows);
  },
};

export function downloadAll() {
  Object.values(CSV_GENERATORS).forEach((fn) => fn());
}
