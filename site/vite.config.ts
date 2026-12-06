import { readFile, writeFile } from 'node:fs/promises';
import { posix, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { company } from './src/content/company.ts';
import { whatsappLink } from './src/lib/whatsapp.ts';

const SITE_URL = (process.env.SITE_URL ?? 'https://afdiamondinternational.com.br').replace(/\/$/, '');

/** Fontes principais (acima da dobra) que recebem <link rel="preload">. */
const PRELOAD_FONTS = [/montserrat-latin-wght-normal-.*\.woff2$/];

function organizationJsonLd(): string {
  const address = (a: typeof company.headquarters) => ({
    '@type': 'PostalAddress',
    ...(a.street ? { streetAddress: [a.street, a.complement, a.district].filter(Boolean).join(', ') } : {}),
    addressLocality: a.city,
    addressRegion: a.state,
    addressCountry: 'BR',
  });
  const phone = `+${company.whatsapp.e164}`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.brand,
    legalName: company.legalName,
    taxID: company.cnpj,
    slogan: company.tagline,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo/01.png`,
    image: `${SITE_URL}/og.jpg`,
    address: [address(company.headquarters), address(company.branch)],
    telephone: company.landline.e164,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: phone,
      url: whatsappLink(),
      availableLanguage: ['Portuguese', 'English'],
      areaServed: ['BR', 'Latin America'],
    },
    email: company.email,
  };
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

function siteMeta(): Plugin {
  let outDir = 'dist';
  return {
    name: 'af-site-meta',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const out = html.replaceAll('%SITE_URL%', SITE_URL);
        const tags: { tag: string; attrs?: Record<string, string>; children?: string; injectTo: 'head' }[] = [
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: organizationJsonLd(),
            injectTo: 'head',
          },
        ];
        // Preload das fontes principais (somente no build, quando os nomes com hash existem)
        for (const file of Object.keys(ctx.bundle ?? {})) {
          if (PRELOAD_FONTS.some((re) => re.test(file))) {
            tags.unshift({
              tag: 'link',
              attrs: { rel: 'preload', href: `./${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
              injectTo: 'head',
            });
          }
        }
        // Ao mover o CSS para o HTML, as URLs passam a ser relativas ao index.html.
        let inlined = out;
        for (const [file, chunk] of Object.entries(ctx.bundle ?? {})) {
          if (chunk.type !== 'asset' || !file.endsWith('.css')) continue;
          const href = `href="./${file}"`;
          const at = inlined.indexOf(href);
          if (at === -1) continue;
          const start = inlined.lastIndexOf('<link', at);
          const end = inlined.indexOf('>', at) + 1;
          if (start === -1 || !inlined.slice(start, end).includes('rel="stylesheet"')) continue;
          const css = String(chunk.source).replace(/url\((["']?)\.\//g, `url($1./${posix.dirname(file)}/`);
          inlined = `${inlined.slice(0, start)}<style>${css}</style>${inlined.slice(end)}`;
          delete ctx.bundle?.[file];
        }
        return { html: inlined, tags };
      },
    },
    // Mantém os arquivos de public válidos e sincroniza o domínio do build.
    async closeBundle() {
      for (const name of ['robots.txt', 'sitemap.xml']) {
        const file = resolve(outDir, name);
        const text = await readFile(file, 'utf8').catch(() => null);
        if (text === null) continue;
        await writeFile(file, text.replaceAll('https://www.dominio.com.br', SITE_URL));
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), siteMeta()],
  css: { postcss: {} },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
