import assert from 'node:assert/strict';
import { test } from 'node:test';
import { role, createBrowserPage, visit } from './support.mjs';

const withPage = createBrowserPage();
const casePaths = ['/work/patitas-seguras', '/work/factoryfix', '/work/k4connect'];
const fragment = '/work/patitas-seguras#ai-assisted-engineering';

for (const width of [390, 1440]) {
  test(`navigation, skip link and fragment at ${width}px`, async () => {
    await withPage(width, async page => {
      const mobile = width === 390;
      const current = async (name, exact) => {
        const actual = await page.evaluate(name => {
          const nav = [...document.querySelectorAll('header nav')].find(nav => nav.getClientRects().length);
          const link = [...nav.querySelectorAll('a')].find(link => link.textContent === name);
          return [link.hasAttribute('data-active'), link.getAttribute('aria-current')];
        }, name);
        assert.deepEqual(actual, [true, exact ? 'page' : null]);
      };
      const open = async () => {
        if (mobile) {
          await role(page, 'button', 'Open navigation menu').click();
          await page.waitForFunction(() => document.querySelector('header button[aria-expanded=true]'));
        }
      };
      for (const path of casePaths) {
        await visit(page, path);
        await open();
        await current('Work', false);
      }
      await visit(page, '/work');
      await open();
      await current('Work', true);
      if (mobile) {
        await page.focus('header button');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Escape');
        assert.deepEqual(await page.evaluate(() => [
          document.activeElement.tagName,
          document.activeElement.getAttribute('aria-expanded'),
          getComputedStyle(document.activeElement).outlineStyle,
        ]), ['BUTTON', 'false', 'solid']);
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('header button[aria-expanded=true]'));
      }
      await role(page, 'link', 'About').click();
      await page.waitForFunction(() => location.pathname === '/about');
      if (mobile) assert.equal(await page.$eval('header button', button => button.getAttribute('aria-expanded')), 'false');
      await open();
      await current('About', true);

      await visit(page, '/resume');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'main');

      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      const positioned = () => page.waitForFunction(() => {
        const target = document.getElementById('ai-assisted-engineering');
        if (!target) return false;
        const header = document.querySelector('header').getBoundingClientRect().bottom;
        const top = target.getBoundingClientRect().top;
        return top >= header && top < header + 40 && getComputedStyle(document.documentElement).scrollBehavior === 'auto';
      });
      await visit(page, fragment);
      await positioned();
      await visit(page, '/about');
      await role(page, 'link', 'Explore my AI-assisted engineering workflow').click();
      await page.waitForFunction(() => location.hash === '#ai-assisted-engineering');
      await positioned();
    });
  });
}

test('English is the first-visit default while an explicit Spanish choice persists', async () => {
  await withPage(1440, async page => {
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'es-AR,es;q=0.9,en;q=0.8' });
    await visit(page, '/');
    assert.equal(await page.$eval('html', element => element.lang), 'en');
    assert.equal(await page.$eval('.desktop-language-switcher button[lang="en"]', element => element.getAttribute('aria-current')), 'true');
    assert.equal(await page.$eval('.desktop-language-switcher button[lang="es"]', element => element.getAttribute('aria-current')), null);
    assert.equal(await page.evaluate(() => document.cookie.includes('NEXT_LOCALE=es')), false);

    await role(page, 'button', 'Switch to ES').click();
    await page.waitForFunction(() => location.pathname === '/es');
    assert.equal(await page.$eval('html', element => element.lang), 'es');
    assert.ok(await page.evaluate(() => document.cookie.includes('NEXT_LOCALE=es')));

    await visit(page, '/');
    assert.equal(new URL(page.url()).pathname, '/es');
    assert.equal(await page.$eval('.desktop-language-switcher button[lang="es"]', element => element.getAttribute('aria-current')), 'true');
  });
});

for (const width of [390, 1440]) {
  test(`language switching preserves route, query, hash and locale preference at ${width}px`, async () => {
    await withPage(width, async page => {
      const mobile = width === 390;
      const path = '/work/patitas-seguras?source=portfolio#ai-assisted-engineering';
      await visit(page, path);
      if (mobile) await role(page, 'button', 'Open navigation menu').click();
      await role(page, 'button', 'Switch to ES').click();
      await page.waitForFunction(() => location.pathname === '/es/work/patitas-seguras' && location.search === '?source=portfolio' && location.hash === '#ai-assisted-engineering');
      assert.match(await page.$eval('html', element => element.lang), /^es$/);
      assert.ok(await page.evaluate(() => document.cookie.includes('NEXT_LOCALE=es')));
      if (mobile) {
        assert.equal(await page.$eval('header button[aria-controls="mobile-navigation"]', button => button.getAttribute('aria-expanded')), 'false');
        await role(page, 'button', 'Abrir menú de navegación').click();
      }
      await role(page, 'button', 'Cambiar a EN').click();
      await page.waitForFunction(() => location.pathname === '/work/patitas-seguras' && location.search === '?source=portfolio' && location.hash === '#ai-assisted-engineering');
      assert.match(await page.$eval('html', element => element.lang), /^en$/);
      assert.ok(await page.evaluate(() => document.cookie.includes('NEXT_LOCALE=en')));
    });
  });
}
