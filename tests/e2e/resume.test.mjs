import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { base, role, createBrowserPage, visit } from './support.mjs';

const withPage = createBrowserPage();
const work = process.env.E2E_WORK;

test('executive and technical resume downloads serve the original PDFs and suggest stable filenames', async () => {
  const options = [
    { url: '/resume.pdf', file: 'Cristian_Roche_Executive_Resume.pdf', label: 'Download Executive Resume' },
    { url: '/resume-technical.pdf', file: 'Cristian_Roche_Technical_Resume.pdf', label: 'Download Technical Resume' },
  ];
  const files = new Map();
  for (const option of options) {
    const response = await fetch(base + option.url);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^application\/pdf\b/);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
    assert.deepEqual(bytes, await readFile(`public${option.url}`));
    files.set(option.file, bytes);
  }

  await withPage(390, async page => {
    await visit(page, '/resume');
    const directory = join(work, 'download');
    await mkdir(directory);
    const session = await page.createCDPSession();
    await session.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: directory, eventsEnabled: true });
    for (const option of options) {
      assert.deepEqual(await page.$$eval('main a[download]', links => links.map(link => [link.getAttribute('href'), link.getAttribute('download')]),), options.map(({ url, file }) => [url, file]));
      const downloadPromise = new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Download did not finish')), 10_000);
        const listener = event => {
          if (event.state === 'inProgress') return;
          clearTimeout(timeout);
          session.off('Browser.downloadProgress', listener);
          if (event.state === 'completed') resolve(event);
          else reject(new Error(`Download ended in state ${event.state}`));
        };
        session.on('Browser.downloadProgress', listener);
      });
      const [download] = await Promise.all([downloadPromise, role(page, 'link', option.label).click()]);
      const downloadedPath = download.filePath ?? join(directory, option.file);
      assert.deepEqual(await readFile(downloadedPath), files.get(option.file));
      assert.equal(download.filePath?.split(/[\\/]/).at(-1) ?? option.file, option.file);
    }
  });
});

for (const width of [390, 1440]) {
  test(`resume prints two A4 pages at ${width}px`, async () => {
    await withPage(width, async page => {
      await page.evaluateOnNewDocument(() => { window.print = () => { window.testPrintInvoked = true; }; });
      await visit(page, '/resume');
      await page.waitForNetworkIdle();
      await role(page, 'button', 'Print Resume').click();
      assert.equal(await page.evaluate(() => window.testPrintInvoked), true);
      await page.emulateMediaType('print');
      assert.deepEqual(await page.evaluate(() => [
        getComputedStyle(document.querySelector('header')).display,
        getComputedStyle(document.querySelector('.resume-actions')).display,
        getComputedStyle(document.querySelector('.resume-highlights li')).listStyleType,
        Boolean(document.querySelector('.resume-highlights li').getClientRects().length),
      ]), ['none', 'none', 'disc', true]);
      const output = join(work, `resume-print-${width}.pdf`);
      await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true });
      const details = execFileSync('pdfinfo', [output], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
      assert.match(details, /^Pages:\s+2\s*$/m);
      assert.match(details, /^Page size:.*\(A4\)/m);
    });
  });
}
