import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const story = '/iframe.html?id=pages-mentorsearch--responsive&viewMode=story';

test('MentorSearch PC search, field and topic filters, sorting and pagination', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto(story);
  await expect(page.getByRole('status')).toHaveText('총 300건');
  const cards = page.getByRole('article');
  await expect(cards).toHaveCount(12);
  await expect(cards.first()).toContainText('성공의어머니');

  const pagination = page.getByRole('navigation', { name: '페이지네이션' });
  await pagination.getByRole('button', { name: '2', exact: true }).click();
  await expect(pagination.getByRole('button', { name: '2', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(cards.first()).toContainText('성공의어머니 2');

  const filters = page.getByRole('navigation', { name: '커피챗 필터' });
  await filters.getByRole('button', { name: '디자인', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('총 50건');
  await expect(filters.getByRole('button', { name: '디자인', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await filters.getByRole('button', { name: '직무 전환', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('총 25건');
  await expect(cards.first()).toContainText('프로덕트 디자이너');

  await filters.getByRole('button', { name: '직무 전환', exact: true }).click();
  await filters.getByRole('button', { name: '디자인', exact: true }).click();
  const sort = page.getByRole('button', { name: /^정렬/ });
  await sort.click();
  await page.getByRole('option', { name: '별점순' }).click();
  await expect(sort).toHaveText('별점순');
  await expect(cards.first().getByRole('group', { name: /별점 5.0/ })).toBeVisible();
  await sort.click();
  await page.getByRole('option', { name: '후기순' }).click();
  await expect(cards.first()).toContainText('RPG는인생');

  const search = page.getByRole('searchbox', { name: '커피챗 검색' });
  await search.fill('Java/Spring');
  await expect(page.getByRole('status')).toHaveText('총 25건');
  await expect(cards.first()).toContainText('백엔드 개발자');
  await search.fill('검색결과없는검색어');
  await expect(page.getByRole('status')).toHaveText('총 0건');
  await expect(page.getByText('조건에 맞는 선배를 찾지 못했어요.')).toBeVisible();
  await page.getByRole('button', { name: '필터 초기화' }).click();
  await expect(page.getByRole('status')).toHaveText('총 300건');
  await expect(search).toHaveValue('');
});

test('MentorSearch Mobile dropdowns, search and responsive layout', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(story);
  const field = page.getByRole('button', { name: '분야', exact: true });
  await field.click();
  await expect(field).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mentor-field-filter').getByRole('button', { name: '디자인', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('총 50건');
  const topic = page.getByRole('button', { name: '주제', exact: true });
  await topic.click();
  await expect(topic).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mentor-topic-filter').getByRole('button', { name: '직무 전환', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('총 25건');
  const selection = page.getByRole('button', { name: '디자인', exact: true });
  await selection.click();
  await page.keyboard.press('Escape');
  await expect(selection).toHaveAttribute('aria-expanded', 'false');
  await expect(selection).toBeFocused();
  await page.getByRole('searchbox', { name: '커피챗 검색' }).fill('김선배');
  await expect(page.getByRole('article').first()).toContainText('김선배');

  for (const width of [360, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

for (const { name, width, height } of [
  { name: 'pc', width: 1920, height: 1000 },
  { name: 'mobile', width: 360, height: 800 },
]) {
  test(`MentorSearch visual regression ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(story);
    const cards = page.getByRole('article');
    await expect(cards).toHaveCount(12);
    await expect.poll(() => page.locator('#storybook-root img:visible').evaluateAll((images) =>
      images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0),
    )).toBe(true);
    const image = await cards.first().locator('img').first().boundingBox();
    expect(image?.width).toBeGreaterThanOrEqual(62);
    expect(image?.height).toBeGreaterThanOrEqual(62);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page).toHaveScreenshot(`mentor-search-${name}.png`, { fullPage: true, animations: 'disabled' });
  });

  test(`MentorSearch accessibility ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(story);
    await expect(page.getByRole('article').first()).toBeVisible();
    for (const open of [false, true]) {
      if (open) await page.getByRole('button', { name: /^정렬/ }).click();
      const { violations } = await new AxeBuilder({ page }).include('#storybook-root').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(violations.flatMap(({ id, nodes }) => nodes.map(({ target }) => ({ id, target })))).toEqual([]);
    }
    const sort = page.getByRole('button', { name: /^정렬/ });
    await page.keyboard.press('Escape');
    await expect(sort).toHaveAttribute('aria-expanded', 'false');
    await expect(sort).toBeFocused();
  });
}
