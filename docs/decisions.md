# Decisões técnicas

## 2026-11-25 — Setup inicial

- **Roteamento i18n:** next-intl v4, `localePrefix: 'always'` → todas as rotas sob `/pt-BR/...` e `/en/...`;
  `/` redireciona para o idioma detectado (padrão `pt-BR`). `getDirection()` em `src/i18n/routing.ts`
  já prevê RTL para `ar`.
- **Tokens:** definidos uma única vez em `@theme` (`src/app/globals.css`); o Tailwind v4 gera tanto as
  CSS variables (`--color-gold-500`) quanto as utilities (`bg-gold-500`).
- **Contraste:** `gold-500` (#B8892D) tem ~3:1 sobre branco — não passa AA para texto pequeno. Em fundo
  claro, textos dourados usam `gold-700` (#7F5C1C, ~6:1). Botão dourado usa texto `navy-950`.
- **E-mails:** `CEO_EMAIL`/`CONTACT_EMAIL` só são lidos em `src/lib/env.server.ts` (`server-only`).
- **TypeScript 5.x** fixado (o Next 15 ainda não suporta oficialmente o TS 6).
- **Husky:** não configurado — o projeto ainda não é um repositório git.
- **`/design-system`:** página temporária com `noindex, nofollow`. **Remover antes do lançamento.**

## 2026-11-25 — Layout global

- **Rotas localizadas** (`routing.pathnames`): pastas em PT (`/atuacao`, `/petroleo`, `/contato`,
  `/privacidade`, `/termos`) com URLs em EN (`/en/services`, `/en/petroleum`, `/en/contact`,
  `/en/privacy-policy`, `/en/terms`). Hrefs internos são tipados — link para rota inexistente quebra o `tsc`.
- **Páginas provisórias** (`createStubPage`) para todas as rotas do menu/rodapé, evitando links quebrados.
  Privacidade e Termos exibem aviso de "em revisão jurídica" — **precisam do texto final antes do lançamento.**
- **Analytics declarativo:** elementos com `data-track="<evento>"` + `data-track-location` são rastreados por
  `<AnalyticsClickTracker />` (delegação de clique). Mantém Header/Footer/Button como server components.
  `trackEvent` só chama `window.gtag`, que só existirá após consentimento.
- **Drawer mobile:** `<dialog>` nativo com `showModal()` (fundo inerte, ESC nativo) + focus trap manual no Tab.
- **Header:** navegação completa a partir de `xl` (1280px); abaixo disso, hambúrguer (+ CTA a partir de `sm`).
  Com 5 links + PT/EN + CTA, não cabia em 1024px sem apertar.
- **Botão flutuante do WhatsApp:** dourado com ícone navy (sem logo do WhatsApp — regra de logos de terceiros).
  O verde oficial com ícone branco também ficaria abaixo de 3:1 de contraste.

## 2026-11-26 — Home (primeira metade)

- **Animações:** Framer Motion (`LazyMotion` + `m.*`, `MotionConfig reducedMotion="user"`) via `<Reveal>` nas
  seções abaixo da dobra. **O hero usa animação CSS** (`animate-fade-up`), não Framer: conteúdo acima da dobra
  precisa aparecer antes da hidratação (LCP e conversão). O H1 não é animado. Um `<noscript>` no layout
  força a visibilidade do conteúdo animado quando não há JavaScript.
- **Hero:** altura `min(100svh − header, 52rem)` — evita hero gigante em telas altas.
- **tailwind-merge:** `cn()` usa `extendTailwindMerge` com os tokens customizados do `@theme`. Sem isso,
  `text-heading`/`text-display` eram lidos como cor e descartados. **Ao criar token novo no globals.css,
  registrar também em `src/lib/utils.ts`.**
- **Imagem do hero:** placeholder raster gerado (40 KB, JPG), servido por `next/image` com `priority` e blur.
  Metadados em `src/content/images.ts`.

## 2026-11-26 — Página /petroleo

- **Catálogo:** `src/content/products.ts` (slugs, categoria, imagem); textos técnicos em `messages.Products.items.<slug>`.
  Cada card mostra sempre 3 atributos (`a1..a3`) — chaves fixas para manter as mensagens tipadas.
- **Parâmetros técnicos** são "de referência" (valores usuais das normas citadas); a página deixa claro que a
  especificação final é contratual e confirmada por inspeção independente. Ureia e enxofre não têm norma única
  internacional → "especificação comercial definida em contrato". Gasóleo D2 cita ASTM D396 nº 2 **ou** GOST 305.
  **Recomendado: revisão técnica dos valores pelo cliente antes do lançamento.**
- **RFQ:** botão do card leva a `/contato?product=<slug>` (`/en/contact?product=...`). O nome do parâmetro é
  `RFQ_PRODUCT_PARAM`; o formulário deve validar com `isProductSlug()`.
- **Componentes reutilizáveis** criados para as próximas páginas de produto: `PageHero` (com breadcrumb),
  `ProductCard`, `CustomRequestCard`, `ProcessTimeline`, `ComplianceNotice`, `CtaBand`, `JsonLd`.
- **JSON-LD:** `Service` com `OfferCatalog` (ofertas **sem preço**) + `BreadcrumbList`. Provider sem e-mail.
- **Metadados:** `pageMetadata()` agora gera Open Graph por página (antes herdava o título da home).
- **Tipografia:** títulos com `lining-nums` — a Playfair usa algarismos old-style por padrão.

## 2026-11-26 — Página /commodities

- **Abas (filtro por categoria):** `CategoryTabs` segue o padrão WAI-ARIA Tabs (setas, Home/End, tabindex
  itinerante, ativação automática). Todas as seções são renderizadas no HTML (SEO e funcionamento sem JS);
  o filtro só aplica `hidden`. As abas sincronizam com o hash: `/commodities#gold` abre "Ouro e metais".
  As âncoras usam chaves em inglês nos dois idiomas (`#sugar`, `#grains`, `#coffee`, `#cotton`, `#meat`, `#gold`).
- **Catálogo:** `products.ts` passou a ter `CardProductSlug` (petróleo + alimentícias, com card) e
  `ProductSlug` (inclui `gold`, sem card/imagem). `isProductSlug()` aceita todos.
- **Café** dividido em arábica e conilon (antes era um item só), para a seção não ficar com um card isolado.
- **Mapa de cortes bovinos:** SVG próprio (`BeefCutMap`), 17 regiões com nomenclatura brasileira e
  equivalente internacional. O SVG é `aria-hidden` (mouse/toque); a lista de botões com `aria-pressed` é o
  controle acessível. O CTA do corte envia `?product=beef&cut=<corte>` (`RFQ_CUT_PARAM`).
- **Halal:** texto em bloco próprio, sem selos/logos de certificadoras.
- **Ouro:** seção em grafite, sem imagens, com due diligence reforçada (origem legal, KYC/AML, cadeia de
  custódia em linha com o Guia da OCDE, sanções).
- **ProductCard:** selo "Sob consulta" movido para a imagem (evitava quebra dos títulos em cards estreitos) e
  nota "Especificações completas sob consulta" em todos os cards.
- **Valores técnicos** (ICUMSA, polarização, umidade etc.) são de referência — **revisar com o cliente.**
