import assert from 'node:assert/strict';
import { after, before } from 'node:test';
import { requireTool } from './tools.mjs';

export const base = process.env.E2E_BASE;
export const origin = process.env.E2E_ORIGIN;
export const routes = {
  '/': 'Cristian Roche',
  '/about': 'Engineering leadership with a hands-on mindset.',
  '/work': 'Engineering leadership in practice.',
  '/work/patitas-seguras': 'From Concept to Platform: Building a Pet Care Marketplace',
  '/work/factoryfix': 'Engineering Leadership, Growth & Platform Modernization',
  '/work/k4connect': 'Technical Leadership in a Connected Living Ecosystem',
  '/resume': 'Cristian Roche',
  '/insights': 'Insights on Engineering, Leadership & AI',
  '/contact': "Let’s build something meaningful.",
};
export const spanishRoutes = {
  '/es': 'Cristian Roche',
  '/es/about': 'Liderazgo en ingeniería con una mirada práctica.',
  '/es/work': 'Liderazgo de ingeniería en acción.',
  '/es/work/patitas-seguras': 'Del concepto a la plataforma: un marketplace de cuidado de mascotas',
  '/es/work/factoryfix': 'Liderazgo de ingeniería, crecimiento y modernización de plataforma',
  '/es/work/k4connect': 'Liderazgo técnico en un ecosistema de vida conectada',
  '/es/resume': 'Cristian Roche',
  '/es/insights': 'Ideas sobre ingeniería, liderazgo y producto.',
  '/es/contact': 'Construyamos algo significativo.',
};
export const allRoutes = { ...routes, ...spanishRoutes };
export const missing = '/__e2e_missing__';

export function createBrowserPage() {
  let browser;
  before(async () => {
    browser = await requireTool('puppeteer-core').launch({
      executablePath: process.env.CHROME_BIN,
      headless: true,
      args: process.env.E2E_CHROME_NO_SANDBOX === '1' ? ['--no-sandbox'] : [],
    });
  });
  after(async () => { await browser?.close(); });
  return async (width, run) => {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900 });
    await page.setCacheEnabled(false);
    try {
      await run(page);
    } finally {
      await page.close();
    }
  };
}

export async function visit(page, path, status = 200) {
  const response = await page.goto(base + path, { waitUntil: 'load' });
  assert.equal(response.status(), status, path);
}

export function role(page, type, name) {
  return page.locator(`::-p-aria([name="${name}"][role="${type}"])`);
}
