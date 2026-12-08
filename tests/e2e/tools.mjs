import { createRequire } from 'node:module';
import { resolve } from 'node:path';

export const requireTool = process.env.E2E_TOOLS_DIR
  ? createRequire(resolve(process.env.E2E_TOOLS_DIR, 'package.json'))
  : createRequire(import.meta.url);
