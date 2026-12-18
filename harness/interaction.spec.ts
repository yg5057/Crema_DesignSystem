import { expect, test } from '@playwright/test';

test('Button enabled and disabled states', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-button--primary&viewMode=story');
  await expect(page.getByRole('button', { name: '텍스트' })).toBeEnabled();
  await page.goto('/iframe.html?id=atoms-button--disabled&viewMode=story');
  await expect(page.getByRole('button', { name: '텍스트' })).toBeDisabled();
});

test('Checkbox toggles with the label', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-checkbox--with-label&viewMode=story');
  const checkbox = page.getByRole('checkbox', { name: '약관에 동의합니다' });
  await expect(checkbox).toBeChecked();
  await page.getByText('약관에 동의합니다').click();
  await expect(checkbox).not.toBeChecked();
  await page.getByText('약관에 동의합니다').click();
  await expect(checkbox).toBeChecked();
});

test('TextField enforces max length and updates count', async ({ page }) => {
  await page.goto('/iframe.html?id=molecules-textfield--default&viewMode=story');
  const input = page.getByRole('textbox');
  await input.pressSequentially('123456789012');
  await expect(input).toHaveValue('1234567890');
  await expect(page.getByText('10/10')).toBeVisible();
});

test('Select opens, selects and closes', async ({ page }) => {
  await page.goto('/iframe.html?id=molecules-select--default&viewMode=story');
  await page.getByRole('button', { name: '예정' }).click();
  await expect(page.getByRole('listbox')).toBeVisible();
  await page.getByRole('option', { name: '완료' }).click();
  await expect(page.getByRole('button', { name: '완료' })).toBeVisible();
  await expect(page.getByRole('listbox')).not.toBeVisible();
});

test('Tabs switch active state', async ({ page }) => {
  await page.goto('/iframe.html?id=molecules-tabs--default&viewMode=story');
  await page.getByRole('tab', { name: '공유된 자료' }).click();
  await expect(page.getByRole('tab', { name: '공유된 자료' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tab', { name: /채팅/ })).toHaveAttribute('aria-selected', 'false');
});

for (const { name, id, width } of [
  { name: 'PC', id: 'certification', width: 1280 },
  { name: 'Mobile', id: 'empty-coffee-chat', width: 360 },
]) {
  test(`Modal ${name} opens, fits viewport, closes and restores focus`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/iframe.html?id=organisms-modal--${id}&viewMode=story`);
    const trigger = page.getByRole('button', { name: '모달 열기' });
    await trigger.click();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    expect((await modal.boundingBox())?.width).toBe(width === 360 ? 328 : 408);
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await modal.getByRole('button', { name: '확인' }).click();
    await expect(modal).not.toBeVisible();
    await trigger.click();
    await modal.getByRole('button', { name: '등록하러 가기' }).click();
    await expect(modal).not.toBeVisible();
  });
}

test('HomeSearch PC and Mobile render and select a tag', async ({ page }) => {
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/iframe.html?id=patterns-homesearch--responsive&viewMode=story');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const search = page.getByRole('searchbox', { name: '커피챗 검색' });
    await page.getByRole('button', { name: '비전공자' }).click();
    await expect(search).toHaveValue('비전공자');
    await expect(page.getByRole('button', { name: '비전공자' })).toHaveAttribute('aria-pressed', 'true');
    const size = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(size.width).toBeLessThanOrEqual(size.viewport);
  }
});
