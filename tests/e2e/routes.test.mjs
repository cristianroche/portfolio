import assert from 'node:assert/strict';
import { test } from 'node:test';
import { requireTool } from './tools.mjs';
import { base, missing, routes, spanishRoutes, createBrowserPage, visit } from './support.mjs';

const withPage = createBrowserPage();
const axe = requireTool.resolve('axe-core/axe.min.js');
const wcag = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const width of [320, 390, 768, 1440]) {
  test(`public routes and responsive shell at ${width}px`, async () => {
    await withPage(width, async page => {
      const errors = [];
      const links = new Set();
      const missingPaths = new Set([missing, `/es${missing}`]);
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error' && !(page.url().endsWith(missing) && /status of 404/.test(message.text()))) {
          errors.push(message.text());
        }
      });
      page.on('requestfailed', request => {
        if (request.url().startsWith(base + '/') && request.failure()?.errorText !== 'net::ERR_ABORTED') {
          errors.push(`${request.url()} ${request.failure()?.errorText}`);
        }
      });
      page.on('response', response => {
        if (response.url().startsWith(base + '/') && response.status() >= 400 && !missingPaths.has(new URL(response.url()).pathname)) {
          errors.push(`${response.status()} ${response.url()}`);
        }
      });
      const expectedRoutes = { ...routes, ...spanishRoutes, [missing]: 'This page isn’t available.', [`/es${missing}`]: 'Esta página no está disponible.' };
      for (const [path, heading] of Object.entries(expectedRoutes)) {
        const isMissing = path === missing || path === `/es${missing}`;
        await visit(page, path, isMissing ? 404 : 200);
        const rendered = await page.evaluate(async () => {
          await document.fonts.ready;
          const images = [...document.images].filter(image => image.getClientRects().length);
          await Promise.allSettled(images.map(image => { image.loading = 'eager'; return image.decode(); }));
          const heading = document.querySelector('main h1');
          return {
            heading: heading?.textContent,
            headingVisible: Boolean(heading?.getClientRects().length) && getComputedStyle(heading).visibility === 'visible',
            scrollWidth: document.documentElement.scrollWidth,
            footer: document.querySelector('footer').getBoundingClientRect().bottom + scrollY,
            height: document.documentElement.scrollHeight,
            broken: images.filter(image => !image.naturalWidth).map(image => image.currentSrc),
            nav: [...document.querySelectorAll('header button, header nav')].filter(element => element.getClientRects().length).map(element => element.getAttribute('aria-label')),
            font: document.querySelector('.resume-highlights li') && parseFloat(getComputedStyle(document.querySelector('.resume-highlights li')).fontSize),
            links: [...document.links].map(link => link.href),
          };
        });
        assert.equal(rendered.heading, heading, path);
        assert.ok(rendered.headingVisible, path);
        assert.ok(rendered.scrollWidth <= width, `${path} overflows at ${width}px`);
        assert.deepEqual(rendered.broken, [], path);
        const spanish = path.startsWith('/es/');
        assert.deepEqual(rendered.nav, width <= 800 ? [spanish ? 'Navegación móvil' : 'Mobile navigation'] : [spanish ? 'Navegación principal' : 'Main navigation']);
        assert.ok(Math.abs(rendered.footer - rendered.height) < 2, path);
        if (isMissing) assert.equal(Math.round(rendered.footer), 900);
        if ((path === '/resume' || path === '/es/resume') && width <= 800) assert.ok(rendered.font >= 14);
        if (width === 1440) {
          for (const href of rendered.links) if (new URL(href).origin === base) links.add(href);
        }
        if (width === 390 || width === 1440) {
          await page.addScriptTag({ path: axe });
          const violations = await page.evaluate(async tags => {
            const result = await window.axe.run({ runOnly: { type: 'tag', values: tags } });
            return result.violations.map(item => [item.id, item.nodes.map(node => node.target)]);
          }, wcag);
          assert.deepEqual(violations, [], `${path} axe at ${width}px`);
        }
      }
      assert.deepEqual(errors, []);
      for (const href of links) {
        const url = new URL(href);
        const response = await fetch(url);
        assert.equal(response.status, url.pathname === missing ? 404 : 200, href);
        if (url.hash) {
          const html = await response.text();
          const exists = await page.evaluate((html, id) => Boolean(new DOMParser().parseFromString(html, 'text/html').getElementById(id)), html, decodeURIComponent(url.hash.slice(1)));
          assert.ok(exists, href);
        } else {
          await response.body?.cancel();
        }
      }
    });
  });
}
