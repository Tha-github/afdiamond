/**
 * Lighthouse mobile (3 execuções) + desktop sobre o /dist. Somente desenvolvimento.
 *   npm run build && npm run lighthouse
 * Usa `npx lighthouse@12` (não fica no package.json) e o Edge/Chrome instalado.
 * Relatórios HTML/JSON em qa/.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { preview } from 'vite';
import { chromium } from 'playwright';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
const debugPort = 9229;

mkdirSync('qa', { recursive: true });
const server = await preview({ preview: { port: 4177, strictPort: true }, logLevel: 'silent' });
const url = 'http://localhost:4177/';
const cli = process.env.LIGHTHOUSE_CLI;
const launcher = cli ? process.execPath : 'npx';
const base = [...(cli ? [cli] : ['-y', 'lighthouse@12']), url, '--quiet', `--port=${debugPort}`,
  '--only-categories=performance,accessibility,best-practices,seo', '--output=json', '--output=html'];
const runs = [
  ['mobile-1', []], ['mobile-2', []], ['mobile-3', []], ['desktop', ['--preset=desktop']],
];

function run(command, args, shell = false) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', shell });
    child.once('error', reject);
    child.once('exit', (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} terminou com ${signal ?? code}`));
    });
  });
}

let browser;
try {
  browser = await chromium.launch({
    ...(chrome ? { executablePath: chrome } : {}),
    args: [`--remote-debugging-port=${debugPort}`],
  });
  for (const [name, extra] of runs) {
    await run(launcher, [...base, ...extra, `--output-path=qa/lighthouse-${name}`], !cli && process.platform === 'win32');
    await run(process.execPath, ['scripts/lh-summary.cjs', `qa/lighthouse-${name}.report.json`, name]);
  }
} finally {
  await browser?.close();
  await new Promise((r) => server.httpServer.close(r));
}
