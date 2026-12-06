/**
 * Gera /public/og.jpg (1200×630) e /public/apple-touch-icon.png (180×180) a partir da composição do hero.
 * Somente desenvolvimento (Playwright + Edge/Chrome instalado):  npm run og
 *
 * Enquanto não houver foto licenciada do hero, usa o mesmo gradiente de pôr do sol do placeholder.
 * Quando existir /public/images/hero/hero.webp, ele é usado como fundo automaticamente — rode de novo.
 */
import { existsSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const root = resolve(import.meta.dirname, '..');
// Fontes embutidas como data: URI (páginas about:blank não carregam file://)
const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(resolve(root, 'node_modules/@fontsource', pkg, 'files', file)).toString('base64')}`;
const heroPhoto = resolve(root, 'public/images/hero/hero.webp');

const SKY = [
  'radial-gradient(ellipse 38% 22% at 72% 63%, rgba(255,196,120,0.85) 0%, rgba(232,140,62,0.45) 40%, transparent 100%)',
  'linear-gradient(180deg, var(--black-matte) 0%, #303032 28%, #575052 46%, #b9733f 58%, #e0a058 63.5%, #2d2828 64.5%, var(--black-surface) 78%, var(--black-deep) 100%)',
].join(', ');
const background = existsSync(heroPhoto)
  ? `url("data:image/webp;base64,${readFileSync(heroPhoto).toString('base64')}") center / cover no-repeat`
  : SKY;

// Textos lidos do bloco `hero:` de src/content/copy.ts e de company.ts (fonte única, sem build)
const copySrc = await readFile(resolve(root, 'src/content/copy.ts'), 'utf8');
const heroBlock = copySrc.slice(copySrc.indexOf('\n  hero: {'));
const companySrc = await readFile(resolve(root, 'src/content/company.ts'), 'utf8');
const pick = (src, key) => {
  const value = src.match(new RegExp(`${key}: '([^']+)'`))?.[1];
  if (!value) throw new Error(`Texto "${key}" não encontrado`);
  return value;
};
const copy = {
  eyebrow: pick(heroBlock, 'eyebrow'),
  titleLead: pick(heroBlock, 'titleLead'),
  titleHighlight: pick(heroBlock, 'titleHighlight'),
  tagline: pick(companySrc, 'tagline'),
};

const tokens = (await readFile(resolve(root, 'src/index.css'), 'utf8')).match(/:root \{[^}]+}/)?.[0];
const css = `
${tokens}
@font-face { font-family: 'Playfair Display'; font-weight: 400; src: url(${font('playfair-display', 'playfair-display-latin-400-normal.woff2')}); }
@font-face { font-family: 'Playfair Display'; font-weight: 600; src: url(${font('playfair-display', 'playfair-display-latin-600-normal.woff2')}); }
@font-face { font-family: 'Inter'; font-weight: 600; src: url(${font('inter', 'inter-latin-600-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; }
.og { position: relative; width: 1200px; height: 630px; background: ${background}; color: #fff; }
.og::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, color-mix(in srgb,var(--black-deep) 96%,transparent) 0%, color-mix(in srgb,var(--black-matte) 88%,transparent) 38%, color-mix(in srgb,var(--black-matte) 40%,transparent) 66%, transparent 90%); }
.c { position: absolute; inset: 0; z-index: 1; padding: 64px 80px; display: flex; flex-direction: column; justify-content: center; }
.logo { position: absolute; top: 56px; left: 80px; display: inline-flex; flex-direction: column; align-items: center; }
.logo b { font: 600 34px/1 'Playfair Display'; letter-spacing: -0.01em; }
.logo b span { font-weight: 400; }
.logo i { font: normal 600 8.5px/1 Inter; letter-spacing: 0.2em; text-transform: uppercase; margin-top: 8px;
  display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.logo i::before, .logo i::after { content: ''; width: 18px; height: 1px; background: var(--gold-solid); }
.eyebrow { font: 600 15px/1 Inter; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold-solid); margin-top: 40px; }
h1 { font: 600 58px/1.1 'Playfair Display'; margin-top: 22px; max-width: 760px; text-wrap: balance; }
h1 span { text-wrap: balance; }
h1 span { display: block; color: var(--gold-solid); }
.rule { width: 64px; height: 3px; background: var(--gold-solid); margin-top: 34px; }
`;

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="og"><div class="c">
  <div class="logo"><b>A.F <span>diamond</span></b><i>${copy.tagline}</i></div>
  <p class="eyebrow">${copy.eyebrow}</p>
  <h1>${copy.titleLead}<span>${copy.titleHighlight}</span></h1>
  <div class="rule"></div>
</div></div></body></html>`;

async function launch() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* próximo */
    }
  }
  return chromium.launch();
}

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(root, 'public/og.jpg'), type: 'jpeg', quality: 85 });

await browser.close();
console.log('public/og.jpg (1200x630) gerado.');
