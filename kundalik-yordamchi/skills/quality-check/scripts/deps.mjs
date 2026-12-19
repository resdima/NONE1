// Loads the pinned audit tools (package.json) from a folder outside the plugin, installing them once.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DEPS = process.env.KY_AUDIT_DEPS || path.join(os.homedir(), '.kundalik-yordamchi', 'audit-deps');
const pkg = fs.readFileSync(path.join(HERE, 'package.json'), 'utf8');
if (!fs.existsSync(path.join(DEPS, 'node_modules', 'lighthouse')) || !fs.existsSync(path.join(DEPS, 'package.json')) || fs.readFileSync(path.join(DEPS, 'package.json'), 'utf8') !== pkg) {
  console.log('Installing audit tools once (free npm packages, ~110 MB) into ' + DEPS + ' ...');
  fs.mkdirSync(DEPS, { recursive: true });
  fs.writeFileSync(path.join(DEPS, 'package.json'), pkg);
  execSync('npm install --no-audit --no-fund --loglevel=error', { cwd: DEPS, stdio: 'inherit' });
}
const req = createRequire(path.join(DEPS, 'package.json'));
const load = async name => import(pathToFileURL(req.resolve(name)).href);
const fn = m => (typeof m.default === 'function' ? m.default : m.default?.default || m.default);

const pw = await load('playwright');
export const chromium = pw.chromium || pw.default.chromium;
export const AxeBuilder = fn(await load('@axe-core/playwright'));
export const loadLighthouse = async () => fn(await load('lighthouse'));

// Installed Chrome or Edge first (no download), else Playwright's own Chromium.
export function findBrowser(extra) {
  const c = [extra, process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    path.join(os.homedir(), 'AppData/Local/Google/Chrome/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'];
  return c.find(p => typeof p === 'string' && fs.existsSync(p));
}
