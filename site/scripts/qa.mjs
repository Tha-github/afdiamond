/**
 * QA visual e responsivo (somente desenvolvimento — não entra no bundle).
 *
 *   npm run build && npm run qa
 *
 * - Sobe o /dist com `vite preview` (porta 4174).
 * - Para 390, 768, 1024 e 1440px: screenshot da página inteira e de cada seção em qa/screenshots/.
 * - Verifica: scroll horizontal, elementos que vazam a viewport, texto cortado, alvos de toque < 44px,
 *   links do WhatsApp, âncoras sob o header fixo, menu mobile (aria-expanded, ESC, foco preso).
 * - Usa o Microsoft Edge/Chrome instalado (channel), sem baixar navegadores.
 *
 * Saída: relatório no terminal + qa/report.json. Exit code 1 se houver falhas.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { preview } from 'vite';
import { chromium } from 'playwright';

const WIDTHS = [390, 768, 1024, 1440];
const SECTIONS = ['inicio', 'atuacao', 'petroleo', 'commodities', 'ouro', 'responsavel', 'galeria', 'contato'];
const OUT = 'qa/screenshots';
const WA_PREFIX = 'https://wa.me/5511943290617';
const WA_MESSAGE = 'Olá! Gostaria de saber mais sobre consultoria e intermediação de commodities e derivados de petróleo.';

const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: 'silent' });
const base = 'http://localhost:4174/';

async function launch() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      /* tenta o próximo */
    }
  }
  return chromium.launch(); // requer `npx playwright install chromium`
}

const browser = await launch();
await mkdir(OUT, { recursive: true });

const report = { failures: [], warnings: [], info: [] };
const fail = (w, msg) => report.failures.push(`[${w}px] ${msg}`);
const warn = (w, msg) => report.warnings.push(`[${w}px] ${msg}`);

for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  page.on('pageerror', (error) => fail(width, error.message));
  page.on('response', (response) => {
    if (response.url().startsWith(base) && response.status() >= 400) {
      fail(width, `${response.status()} ${response.url()}`);
    }
  });
  await page.route('https://www.google.com/maps/**', (route) => route.fulfill({ status: 200, body: '' }));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  // 0. Skip-link: primeiro Tab mostra o link; Enter leva o foco ao <main>
  await page.keyboard.press('Tab');
  const skip = await page.evaluate(() => {
    const a = document.activeElement;
    const r = a?.getBoundingClientRect();
    return { href: a?.getAttribute('href'), visible: !!r && r.width > 1 && r.top >= 0 && r.top < innerHeight };
  });
  if (skip.href !== '#conteudo' || !skip.visible) fail(width, `skip-link: primeiro Tab foca ${skip.href} (visível: ${skip.visible})`);
  await page.keyboard.press('Enter');
  const mainFocused = await page.evaluate(() => document.activeElement?.id === 'conteudo');
  if (!mainFocused) fail(width, 'skip-link: Enter não move o foco para <main>');
  await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });

  // 1. Scroll horizontal + elementos vazando
  const overflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const style = getComputedStyle(el);
      if (style.position === 'fixed' && style.visibility === 'hidden') continue;
      if (el.closest('[aria-hidden="true"]') && el.closest('#mobile-menu')) continue;
      if (r.right > vw + 1 || r.left < -1) {
        // ignora quem está dentro de um ancestral com overflow oculto que o contém
        let clipped = false;
        for (let p = el.parentElement; p; p = p.parentElement) {
          const s = getComputedStyle(p);
          if (s.overflowX === 'hidden' || s.overflow === 'hidden' || s.visibility === 'hidden') {
            clipped = true;
            break;
          }
        }
        if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
      }
    }
    return { scrollWidth: document.documentElement.scrollWidth, vw, offenders: offenders.slice(0, 10) };
  });
  if (overflow.scrollWidth > overflow.vw) fail(width, `scroll horizontal: ${overflow.scrollWidth} > ${overflow.vw}`);
  overflow.offenders.forEach((o) => fail(width, `elemento vaza a viewport: ${o}`));

  // 2. Texto cortado (conteúdo maior que a caixa sem quebra)
  const clippedText = await page.evaluate(() =>
    [...document.querySelectorAll('h1,h2,h3,p,a,span,li,dd,dt,figcaption')]
      .filter((el) => el.children.length === 0 && el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0)
      .filter((el) => getComputedStyle(el).display !== 'inline' && !el.closest('.sr-only'))
      .map((el) => `"${el.textContent.trim().slice(0, 40)}"`)
      .slice(0, 10),
  );
  clippedText.forEach((t) => fail(width, `texto cortado: ${t}`));

  // 3. Alvos de toque (mobile/tablet)
  if (width < 1024) {
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('a[href], button')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && !el.closest('#mobile-menu') && (r.height < 24 || r.width < 24);
        })
        .map((el) => `"${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`),
    );
    small.forEach((t) => warn(width, `alvo de toque < 24px: ${t}`));
  }

  // 4. Links do WhatsApp
  const wa = await page.evaluate((prefix) => {
    const links = [...document.querySelectorAll('a[href*="wa.me"]')];
    return links.map((a) => ({
      href: a.href,
      ok: a.href.startsWith(prefix + '?') && a.target === '_blank' &&
        a.relList.contains('noopener') && a.relList.contains('noreferrer'),
      text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 40),
    }));
  }, WA_PREFIX);
  wa.filter((l) => !l.ok).forEach((l) => fail(width, `link WhatsApp inválido: ${l.text} → ${l.href}`));
  if (!wa.length || wa.some(({ href }) => new URL(href).searchParams.get('text') !== WA_MESSAGE)) {
    fail(width, 'mensagem padrão do WhatsApp divergente');
  }
  if (width === 1440) {
    report.info.push(
      ...wa.map((l) => `WhatsApp: "${l.text}" → ${decodeURIComponent(l.href.split('text=')[1] ?? '(sem mensagem)')}`),
    );
  }

  // 5. Screenshots
  await page.screenshot({ path: `${OUT}/full-${width}.png`, fullPage: true });
  for (const id of SECTIONS) {
    const el = page.locator(`#${id}`);
    if ((await el.count()) === 0) {
      fail(width, `seção #${id} não encontrada`);
      continue;
    }
    await el.screenshot({ path: `${OUT}/${id}-${width}.png` });
  }
  await page.locator('footer').screenshot({ path: `${OUT}/footer-${width}.png` });

  // 6. Âncoras: seção começa logo abaixo do header fixo
  for (const id of ['atuacao', 'petroleo', 'commodities', 'galeria', 'contato']) {
    await page.evaluate((i) => {
      document.documentElement.style.scrollBehavior = 'auto';
      location.hash = '';
      location.hash = i;
    }, id);
    await page.waitForTimeout(50);
    const gap = await page.evaluate((i) => {
      const h = document.querySelector('header').getBoundingClientRect().bottom;
      const top = document.getElementById(i).getBoundingClientRect().top;
      const maxScroll = document.documentElement.scrollHeight - innerHeight;
      return { delta: Math.round(top - h), atBottom: Math.abs(scrollY - maxScroll) < 2 };
    }, id);
    if (Math.abs(gap.delta) > 2 && !gap.atBottom) fail(width, `âncora #${id} fica ${gap.delta}px do header`);
  }

  // 7. Menu mobile
  if (width < 1024) {
    await page.evaluate(() => scrollTo(0, 0));
    const toggle = page.locator('button[aria-controls="mobile-menu"]');
    if ((await toggle.getAttribute('aria-expanded')) !== 'false') fail(width, 'menu: aria-expanded inicial ≠ false');
    await toggle.click();
    await page.waitForTimeout(350);
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') fail(width, 'menu: aria-expanded não vira true');
    const inside = await page.evaluate(() => document.getElementById('mobile-menu').contains(document.activeElement));
    if (!inside) fail(width, 'menu: foco não entrou no drawer');
    await page.screenshot({ path: `${OUT}/menu-open-${width}.png` });
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    const trapped = await page.evaluate(() => document.getElementById('mobile-menu').contains(document.activeElement));
    if (!trapped) fail(width, 'menu: foco escapou do drawer com Tab');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(350);
    if ((await toggle.getAttribute('aria-expanded')) !== 'false') fail(width, 'menu: ESC não fecha');
    const back = await page.evaluate(() => document.activeElement?.getAttribute('aria-controls') === 'mobile-menu');
    if (!back) fail(width, 'menu: foco não volta ao botão após ESC');
  }

  const contactHrefs = await page.locator('footer a[href]').evaluateAll((nodes) => nodes.map((a) => a.getAttribute('href')));
  for (const href of ['tel:+551132074428', 'mailto:ceo@afdiamondinternational.com.br', 'mailto:ahmedfarouk_lawyer@hotmail.com']) {
    if (!contactHrefs.includes(href)) fail(width, `rodapé: falta ${href}`);
  }

  await page.getByRole('button', { name: 'EN — English', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  if (!(await page.locator('h1').innerText()).includes('petroleum products')) fail(width, 'hero não traduzido');
  if (!(await page.locator('#petroleo').innerText()).includes('Heavy fuel oil')) fail(width, 'derivados não traduzidos');
  if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) {
    fail(width, 'scroll horizontal em inglês');
  }
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.lang === 'en');

  const photoButtons = page.locator('#galeria button[aria-haspopup="dialog"]');
  const photoCount = await photoButtons.count();
  const photoButton = photoButtons.first();
  await photoButton.click();
  const lightbox = page.getByRole('dialog', { name: 'Company photo gallery' });
  await lightbox.getByText(`Photo 1 of ${photoCount}`, { exact: true }).waitFor();
  await page.keyboard.press('ArrowRight');
  await lightbox.getByText(`Photo 2 of ${photoCount}`, { exact: true }).waitFor();
  await lightbox.locator('img').evaluate((image) => image.decode());
  await page.keyboard.press('Escape');
  await lightbox.waitFor({ state: 'hidden' });
  if (!(await photoButton.evaluate((button) => document.activeElement === button))) fail(width, 'galeria: foco não voltou à foto');

  await page.getByRole('button', { name: 'PT — Português', exact: true }).click();
  await page.waitForFunction(() => document.documentElement.lang === 'pt-BR');
  await page.close();
}

await browser.close();
await new Promise((r) => server.httpServer.close(r));

await writeFile('qa/report.json', JSON.stringify(report, null, 2));
console.log(`\nScreenshots: ${OUT}/`);
console.log(`\nFalhas (${report.failures.length}):`);
report.failures.forEach((f) => console.log('  ✗', f));
console.log(`\nAvisos (${report.warnings.length}):`);
report.warnings.forEach((w) => console.log('  !', w));
console.log('\nInfo:');
report.info.forEach((i) => console.log('  ·', i));
process.exit(report.failures.length ? 1 : 0);
