import { expect, test } from '@playwright/test';

test('language choice survives reload and applies to the archive', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.brand svg')).toHaveCSS('color', 'rgb(196, 18, 26)');
  const toggle = page.locator('button.languages');
  await expect(page).toHaveTitle('bldrn case');
  await toggle.click({ position: { x: 3, y: 4 } });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.locator('h1')).toHaveText('MOTION');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle('bldrn case');
  await expect(page.locator('body')).not.toContainText(/[а-яё]/i);
  await page.goto('/portfolio');
  await expect(page.locator('h1')).toHaveText('Work');
  await toggle.click();
  await expect(page.locator('h1')).toHaveText('Работы');
  await expect(page).toHaveTitle('bldrn case');
});

test('previews leave pointer handling to the card and disable PiP', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('video[disablepictureinpicture]')).toHaveCount(6);
  const preview = page.locator('.video-card-preview:not(:has(a)) video').first();
  await expect(preview).toHaveCSS('pointer-events', 'none');
  await expect(preview).toHaveJSProperty('disablePictureInPicture', true);
});

test('motion preferences, keyboard, themes and project links', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.video-youtube-overlay')).toHaveCount(4);
  const contacts = page.getByRole('button', {name:'Контакты'});
  await contacts.click();
  await page.keyboard.press('Escape');
  await expect(contacts).toBeFocused();
  await expect(page.locator('.contact-dropdown')).toBeHidden();
  const player = page.locator('video').first();
  await player.scrollIntoViewIfNeeded();
  await expect(player).toHaveJSProperty('paused',true);
  const mode = page.getByRole('button',{name:/Сменить тему/});
  await mode.click();
  await expect(page.locator('html')).toHaveAttribute('data-mode','Chrome');
  await mode.click();
  await expect(page.locator('.cat')).toBeVisible();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-mode','Xerox');
  await mode.click();
  await expect(page.locator('.cat')).toHaveCount(0);
});

test('first screen fonts and geometry stay stable on reload', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const measure = () => page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().filter(animation =>
      animation.effect?.getTiming().iterations !== Infinity
    ).map(animation => animation.finished));
    return ['h1','.hero-eyebrow','.mobile-hero-tagline','video'].map(selector => {
      const node = document.querySelector(selector)!;
      const rect = node.getBoundingClientRect();
      return [rect.top,rect.width,rect.height,getComputedStyle(node).fontFamily];
    });
  });
  const first = await measure();
  await page.reload();
  expect(await measure()).toEqual(first);
  expect(await page.locator('.cut').evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0);
});
