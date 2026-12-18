import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const cases = [
  { id: 'atoms-button--primary', selector: '#storybook-root' },
  { id: 'atoms-checkbox--with-label', selector: '#storybook-root' },
  { id: 'molecules-tabs--default', selector: '#storybook-root' },
  { id: 'organisms-modal--certification', selector: 'dialog' },
];

// 최초 검사에서 발견한 기존 컴포넌트의 색상 대비 문제만 허용한다.
const knownContrast: Record<string, string[]> = {
  'atoms-button--primary': ['.inline-flex'],
  'molecules-tabs--default': ['.h-\\[18px\\]', '.text-label3-medium'],
};

for (const { id, selector } of cases) {
  test(`Accessibility ${id}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    if (selector === 'dialog') await page.getByRole('button', { name: '모달 열기' }).click();
    await expect(page.locator(selector)).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).include(selector).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const issues = violations.flatMap(({ id, nodes }) => nodes.map(({ target }) => ({ id, target })));
    const regressions = issues.filter((issue) => issue.id !== 'color-contrast' || issue.target.length !== 1 || !knownContrast[id]?.includes(String(issue.target[0])));
    if (issues.length > regressions.length) console.log(`${id}: ${issues.length - regressions.length} known contrast issues`);
    expect(regressions).toEqual([]);
  });
}
