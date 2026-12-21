import { expect, test } from '@playwright/test';

test('desktop poster stays centered and shows the first row', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[1024, 600], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440]]) {
    await page.setViewportSize({ width, height });
    const frame = (await page.locator('.proof').boundingBox())!;
    const top = (await page.locator('.hero-eyebrow').boundingBox())!;
    const bottom = (await page.locator('.mobile-hero-caption').boundingBox())!;
    const art = (await page.locator('.hero-title').boundingBox())!;
    const edit = (await page.locator('.hero-backdrop').boundingBox())!;
    expect(edit.y).toBeGreaterThanOrEqual(art.y + art.height - 0.5);
    expect(edit.y + edit.height).toBeLessThanOrEqual(bottom.y);
    const video = (await page.locator('video').first().boundingBox())!;
    expect(Math.abs(top.y + bottom.y + bottom.height - 2 * frame.y - frame.height)).toBeLessThan(2);
    expect(Math.abs(art.x + art.width / 2 - width / 2)).toBeLessThan(1);
    expect(height - video.y).toBeGreaterThan(45);
  }
});

test('only the central YouTube icon highlights on hover', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/');
  await page.locator('nav a[href="#projects"]').click();
  const card = page.locator('.video-card').filter({ has: page.locator('.video-youtube-overlay') }).first();
  const preview = card.locator('.video-card-preview');
  const caption = card.locator('.video-youtube-caption svg');
  const overlay = card.locator('.video-youtube-overlay svg');
  const frame = await preview.evaluate(el => getComputedStyle(el).outlineColor);
  const stroke = await caption.evaluate(el => getComputedStyle(el).stroke);
  await expect(overlay).toHaveCSS('opacity', '0');
  await card.locator('h3').hover();
  await expect(overlay).toHaveCSS('opacity', '1');
  await expect(overlay).toHaveCSS('stroke', 'rgb(184, 187, 194)');
  await expect(caption).toHaveCSS('stroke', stroke);
  await expect(preview).toHaveCSS('outline-color', frame);
  expect(await preview.evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');
});

test('desktop design remains unchanged', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Reference is for the approved desktop layout.');
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.hero')).toHaveScreenshot('desktop-hero.png', {
    animations: 'disabled', maxDiffPixelRatio: 0.001,
  });
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.locator('.about-portrait img').evaluate((img: HTMLImageElement) => img.decode());
  await page.addStyleTag({ content: '.site-header { visibility: hidden; }' });
  await expect(page.locator('.about-panel')).toHaveScreenshot('desktop-about.png', {
    animations: 'disabled', maxDiffPixelRatio: 0.001,
  });
});
