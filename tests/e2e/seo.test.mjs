import assert from 'node:assert/strict';
import { test } from 'node:test';
import { base, origin, routes, createBrowserPage, visit } from './support.mjs';

const withPage = createBrowserPage();
const preview = process.env.E2E_PREVIEW_FIXTURES === '1';
const publishedFixture = '/insights/e2e-fixture-published';
const draftFixture = '/insights/e2e-fixture-draft';

test(`SEO and publication in ${preview ? 'preview fixtures' : 'production'}`, async () => {
  await withPage(1440, async page => {
    async function xml(path, root, selector) {
      const response = await fetch(base + path);
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type'), /xml/);
      const parsed = await page.evaluate((source, selector) => {
        const doc = new DOMParser().parseFromString(source, 'application/xml');
        return { root: doc.documentElement.localName, error: Boolean(doc.querySelector('parsererror')), urls: [...doc.querySelectorAll(selector)].map(item => item.textContent) };
      }, await response.text(), selector);
      assert.equal(parsed.root, root);
      assert.equal(parsed.error, false);
      return parsed.urls;
    }

    const urls = await xml('/sitemap.xml', 'urlset', 'url > loc');
    const feed = await xml('/insights/feed.xml', 'rss', 'item > link');
    assert.equal(new Set(urls).size, urls.length);
    assert.ok(urls.every(url => new URL(url).origin === origin));
    const articleUrls = urls.filter(url => new URL(url).pathname.startsWith('/insights/'));
    assert.deepEqual([...feed].sort(), [...articleUrls].sort());

    const robots = await fetch(base + '/robots.txt');
    assert.equal(robots.status, 200);
    const directives = await robots.text();
    assert.match(directives, /^Allow: \/$/m);
    if (preview) assert.doesNotMatch(directives, /^Sitemap:/m);
    else assert.ok(directives.includes(`Sitemap: ${origin}/sitemap.xml`));

    await visit(page, '/insights');
    const catalog = await page.$$eval('main a[href^="/insights/"]', links =>
      [...new Set(links.map(link => link.getAttribute('href')).filter(path => path !== '/insights/feed.xml'))],
    );
    assert.deepEqual(catalog.sort(), articleUrls.map(url => new URL(url).pathname).sort());

    const paths = [...Object.keys(routes), ...catalog];
    assert.deepEqual([...urls].sort(), paths.map(path => origin + path).sort());
    if (preview) {
      assert.ok(catalog.includes(publishedFixture));
      assert.ok(!catalog.includes(draftFixture));
      await visit(page, draftFixture, 404);
      assert.equal((await fetch(base + '/og' + draftFixture)).status, 404);
      await visit(page, publishedFixture);
      assert.match(await page.$eval('main h1', el => el.textContent), /Published regression fixture/);
      assert.match(await page.$eval('main', el => el.textContent), /This article exists only in the temporary regression build/);
    }
    await visit(page, '/insights/__e2e_missing__', 404);
    assert.equal((await fetch(base + '/og/insights/__e2e_missing__')).status, 404);

    const titles = new Set();
    const descriptions = new Set();
    const images = new Set();
    for (const path of paths) {
      await visit(page, path);
      const metadata = await page.evaluate(() => {
        const meta = name => document.querySelector(`meta[property="${name}"], meta[name="${name}"]`)?.content;
        return {
          title: document.title,
          description: meta('description'),
          robots: meta('robots'),
          canonical: document.querySelector('link[rel=canonical]')?.href,
          og: ['og:title', 'og:description', 'og:url', 'og:image'].map(meta),
          structured: [...document.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent)),
        };
      });
      assert.ok(metadata.title && !titles.has(metadata.title), path);
      assert.ok(metadata.description?.trim() && !descriptions.has(metadata.description), path);
      assert.equal(metadata.canonical, origin + path);
      assert.equal(Boolean(metadata.robots?.includes('noindex')), preview);
      assert.ok(metadata.og.every(Boolean), path);
      assert.equal(new URL(metadata.og[2]).href, origin + path);
      assert.equal(new URL(metadata.og[3]).origin, origin);
      assert.ok(metadata.structured.some(entry => entry['@type'] === 'Person'), path);
      if (catalog.includes(path)) assert.ok(metadata.structured.some(entry => entry['@type'] === 'BlogPosting'), path);
      titles.add(metadata.title);
      descriptions.add(metadata.description);
      images.add(new URL(metadata.og[3]).pathname);
    }
    for (const image of images) {
      const response = await fetch(base + image);
      assert.equal(response.status, 200, image);
      assert.match(response.headers.get('content-type'), /^image\//, image);
      if (image.startsWith('/og')) {
        const bytes = Buffer.from(await response.arrayBuffer());
        assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1200, 630]);
      } else {
        await response.body?.cancel();
      }
    }
  });
});
