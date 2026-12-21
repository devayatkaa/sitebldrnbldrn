import { expect, test } from '@playwright/test';

test('mobile composition survives rotation, browser chrome and longer text', async ({ page }, info) => {
  test.skip(info.project.name === 'desktop', 'Desktop has its own visual reference.');
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const original = page.viewportSize()!;
  const sizes = [original, { width: original.height, height: original.width }, original,
    { ...original, height: Math.max(300, original.height - 100) }];
  if (info.project.name === 'android-393x873') {
    sizes.push(...[384, 400, 420].map(width => ({ width, height: 873 })));
  }
  for (const size of sizes) {
    await page.setViewportSize(size);
    if (size.width > 1023) continue;
    const failures = await page.evaluate(() => {
      const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const header = rect('.site-header');
      const eyebrow = rect('.mobile-hero-eyebrow');
      const title = rect('.mobile-motion-title');
      const caption = rect('.mobile-hero-caption');
      const projects = rect('#projects');
      const errors: string[] = [];
      if (header.bottom > eyebrow.top || eyebrow.bottom > title.top || title.bottom > caption.top || caption.bottom > projects.top) errors.push('Main content overlaps');
      for (const selector of ['.site-header', '.mobile-motion-title', 'h1', '.mobile-hero-tagline', '#projects', '.video-card-preview']) {
        const box = rect(selector);
        if (box.left < -1 || box.right > innerWidth + 1) errors.push(`Overflow: ${selector}`);
      }
      const edit = rect('.mobile-edit-background');
      const preview = rect('.video-card-preview');
      const projectGap = preview.top - caption.bottom;
      if (projectGap < 20 || projectGap > 64) errors.push('Hero-to-project spacing is unbalanced');
      if (edit.top < title.bottom - 0.5 || edit.bottom > caption.top) errors.push('EDIT overlaps adjacent text');
      if (edit.left < 0 || edit.right > innerWidth) errors.push('EDIT exceeds viewport');
      const blade = rect('.brand svg');
      const cell = rect('.brand');
      if (Math.abs(blade.top + blade.bottom - cell.top - cell.bottom) > 1 ||
          Math.abs(blade.left + blade.right - cell.left - cell.right) > 1) errors.push('Blade is off center');
      if (getComputedStyle(document.querySelector('.mobile-edit-background')!).scale !== 'none') errors.push('Distorted lettering');
      return errors;
    });
    expect(failures).toEqual([]);
  }
  await page.setViewportSize(original);
  await page.screenshot({ path: info.outputPath('mobile-hero.png') });
  await page.locator('.mobile-hero-tagline').evaluate(node => { node.textContent += ' — монтаж, внимание к деталям и выразительные кадры'; });
  const caption = (await page.locator('.mobile-hero-caption').boundingBox())!;
  const projects = (await page.locator('#projects').boundingBox())!;
  expect(caption.y + caption.height).toBeLessThanOrEqual(projects.y);
  await expect(page.locator('.hero img')).toHaveCount(0);
  expect(await page.locator('.hero').evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => page.locator('.spark').evaluate(el => el.getAnimations().length)).toBe(1);
});
