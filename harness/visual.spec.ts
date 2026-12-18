import { expect, test } from '@playwright/test';

test('Button visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-button--primary&viewMode=story');
  await expect(page.getByRole('button', { name: '텍스트' })).toHaveScreenshot('button-primary.png', { animations: 'disabled' });
});

for (const { name, id, width } of [
  { name: 'pc', id: 'certification', width: 1280 },
  { name: 'mobile', id: 'empty-coffee-chat', width: 360 },
]) {
  test(`Modal visual regression ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/iframe.html?id=organisms-modal--${id}&viewMode=story`);
    await page.getByRole('button', { name: '모달 열기' }).click();
    await expect(page.getByRole('dialog')).toHaveScreenshot(`modal-${name}.png`, { animations: 'disabled' });
  });

  test(`HomeSearch visual regression ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/iframe.html?id=patterns-homesearch--responsive&viewMode=story');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('#storybook-root section')).toHaveScreenshot(`home-search-${name}.png`, { animations: 'disabled' });
  });
}
