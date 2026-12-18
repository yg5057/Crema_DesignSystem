import { expect, test } from '@playwright/test';

test.use({ trace: 'off' });

test('all Storybook stories render without runtime errors', async ({ page, request }) => {
  test.setTimeout(300_000);
  const response = await request.get('/index.json');
  expect(response.ok()).toBeTruthy();
  const index = await response.json() as { entries: Record<string, { id: string; type: string }> };
  const stories = Object.values(index.entries).filter((entry) => entry.type === 'story');
  expect(stories.length).toBeGreaterThan(0);
  let errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  for (const story of stories) {
    await test.step(story.id, async () => {
      errors = [];
      await page.goto(`/iframe.html?id=${story.id}&viewMode=story`, { waitUntil: 'domcontentloaded' });
      await expect.soft(page.locator('#storybook-root > *').first(), story.id).toBeAttached();
      await expect.soft(page.locator('#error-display'), story.id).not.toBeVisible();
      expect.soft(errors, `${story.id}: browser errors`).toEqual([]);
    });
  }
  console.log(`${stories.length} stories checked`);
});
