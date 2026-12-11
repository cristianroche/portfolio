import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { requireTool } from './tools.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const suite = fileURLToPath(new URL('./', import.meta.url));
const productionOrigin = 'https://portfolio.example.invalid';
const previewHost = 'preview.example.invalid';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function run(command, args, cwd, env) {
  const result = spawnSync(command, args, { cwd, env, stdio: 'inherit' });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${command} ${args.join(' ')} failed`);
}

async function freePort() {
  const socket = createServer();
  socket.listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const { port } = socket.address();
  await new Promise((done, reject) => socket.close(error => error ? reject(error) : done()));
  return port;
}

async function addPublishingFixtures(project) {
  const registryPath = join(project, 'src/data/insights.ts');
  const registry = await readFile(registryPath, 'utf8');
  const fixtures = [
    { slug: 'e2e-fixture-published', draft: false },
    { slug: 'e2e-fixture-draft', draft: true },
  ];
  const additions = [];
  for (const [index, item] of fixtures.entries()) {
    const contentPaths = {};
    const imports = [];
    for (const locale of ['en', 'es']) {
      const contentPath = `content/insights/${locale}/${item.slug}.mdx`;
      await import('node:fs/promises').then(({ mkdir }) => mkdir(join(project, `content/insights/${locale}`), { recursive: true }));
      await writeFile(join(project, contentPath), `This ${locale} article exists only in the temporary regression build.\n`, { flag: 'wx' });
      contentPaths[locale] = contentPath;
      imports.push(`import Fixture${index}${locale.toUpperCase()} from '../../${contentPath}';`);
    }
    const metadata = { ...item, slug: item.slug, description: 'An isolated fixture for testing editorial publication behavior.', category: 'engineering-leadership', tags: ['regression'], publicationDate: '2026-01-01' };
    additions.push(`${imports.join('\n')}\ninsightRegistry.push({ ...${JSON.stringify(metadata)}, localized: { en: { title: 'Published regression fixture', description: 'An isolated English fixture for editorial publication behavior.', contentPath: ${JSON.stringify(contentPaths.en)}, Content: Fixture${index}EN, tags: ['regression'] }, es: { title: 'Artículo de prueba publicado', description: 'Una prueba aislada para validar la publicación editorial.', contentPath: ${JSON.stringify(contentPaths.es)}, Content: Fixture${index}ES, tags: ['regresión'] } } });`);
  }
  await writeFile(registryPath, `${registry}\n${additions.join('\n')}\n`);
}

async function buildAndTest(project, work, preview) {
  const env = { ...process.env, NEXT_PUBLIC_SITE_URL: productionOrigin, NEXT_TELEMETRY_DISABLED: '1' };
  for (const name of ['NODE_ENV', 'VERCEL_ENV', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL']) delete env[name];
  if (preview) Object.assign(env, { VERCEL_ENV: 'preview', VERCEL_URL: previewHost });
  await rm(join(project, '.next'), { recursive: true, force: true });
  run(npm, ['run', 'build'], project, env);

  const standalone = join(project, '.next/standalone');
  await cp(join(project, '.next/static'), join(standalone, '.next/static'), { recursive: true });
  await cp(join(project, 'public'), join(standalone, 'public'), { recursive: true });
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, ['server.js'], {
    cwd: standalone, env: { ...env, HOSTNAME: '127.0.0.1', PORT: String(port) }, stdio: 'inherit',
  });
  const exited = once(server, 'exit');
  try {
    const deadline = Date.now() + 15_000;
    while (true) {
      if (server.exitCode !== null || Date.now() > deadline) throw new Error('Standalone server failed to start');
      const response = await fetch(base, { signal: AbortSignal.timeout(1000) }).catch(() => null);
      if (response?.ok) {
        await response.body?.cancel();
        break;
      }
      await delay(100);
    }
    const files = preview
      ? ['seo.test.mjs']
      : ['routes.test.mjs', 'navigation.test.mjs', 'resume.test.mjs', 'seo.test.mjs'];
    run(process.execPath, ['--test', '--test-concurrency=1', ...files.map(file => join(suite, file))], root, {
      ...env, E2E_BASE: base, E2E_ORIGIN: preview ? `https://${previewHost}` : productionOrigin,
      E2E_WORK: work, E2E_PREVIEW_FIXTURES: preview ? '1' : '0',
      ...(env.E2E_TOOLS_DIR && { E2E_TOOLS_DIR: resolve(env.E2E_TOOLS_DIR) }),
    });
  } finally {
    server.kill();
    await exited;
  }
}

for (const name of ['puppeteer-core', 'axe-core']) {
  try {
    requireTool.resolve(name);
  } catch {
    throw new Error(`${name} is required in the pre-provisioned E2E_TOOLS_DIR. See README.md.`);
  }
}
assert.ok(process.env.CHROME_BIN, 'Set CHROME_BIN to an installed Chromium executable.');
run('pdfinfo', ['-v'], root, process.env);
const work = await mkdtemp(join(tmpdir(), 'portfolio-e2e-'));
const project = join(work, 'project');
const start = performance.now();
try {
  for (const entry of ['src', 'public', 'content', 'package.json', 'package-lock.json', 'next.config.ts', 'postcss.config.mjs', 'tsconfig.json', 'next-env.d.ts', 'node_modules']) {
    await cp(join(root, entry), join(project, entry), { recursive: true, verbatimSymlinks: true });
  }
  await buildAndTest(project, work, false);
  await addPublishingFixtures(project);
  await buildAndTest(project, work, true);
} finally {
  console.log(`Production regression suite elapsed ${((performance.now() - start) / 1000).toFixed(1)} seconds.`);
  if (process.env.E2E_KEEP_ARTIFACTS === '1') console.log(`Artifacts: ${work}`);
  else await rm(work, { recursive: true, force: true });
}
