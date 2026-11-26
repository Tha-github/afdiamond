# CLAUDE.md — Site A.F Diamond International

## Visão geral
Site institucional e de geração de leads da **A.F Diamond International Petroleum & Commodities LTDA**,
empresa de consultoria, representação e intermediação de derivados de petróleo, commodities
alimentícias (açúcar, soja, milho, café, algodão, carnes bovina e de aves, Halal), ouro e metais preciosos.
Público: compradores B2B internacionais (Oriente Médio, África, Ásia, Europa, América Latina) e
exportadores/produtores brasileiros.

**Tom:** solidez técnica, segurança operacional, foco em conversão. Sóbrio, claro, sem exageros.

## Dados da empresa (fonte única: /src/content/company.ts)
- Razão social: A.F Diamond International Petroleum & Commodities LTDA
- Marca: A.F diamond — tagline: "Conexões que geram oportunidades"
- CNPJ: 68.673.627/0001-47
- CEO / responsável: Ahmed Farouk Abdelkarim Khattab — advogado egípcio, especialista em contratos comerciais internacionais
- Sede: Assis, São Paulo (SP)
- Filial: Rua Domingos Paiva, 152 — Brás, São Paulo (SP) — Apto 1604, Bloco A
- WhatsApp: +55 11 94329-0617 (link: https://wa.me/5511943290617)
- E-mails (variáveis de ambiente, NÃO hardcodar o hotmail pessoal):
  - CONTACT_EMAIL=contato@DOMINIO.com.br
  - CEO_EMAIL=ceo@DOMINIO.com.br
  - Domínio pendente de confirmação: usar placeholder `afdiamondinternational.com.br`

## Stack
- Next.js 15 (App Router) + TypeScript estrito
- Tailwind CSS v4 + tokens em CSS variables
- next-intl (PT-BR padrão, EN; estrutura pronta para AR/RTL futuramente)
- React Hook Form + Zod (validação client e server)
- Resend (e-mail transacional) via Route Handler
- Framer Motion (animações sutis, respeitar prefers-reduced-motion)
- lucide-react (ícones de traço fino)
- Deploy: Vercel

## Design system
- Cores: azul-marinho profundo `#0B1F3A` (primária), azul-escuro `#071428`, dourado `#B8892D` (acento/CTA),
  branco `#FFFFFF`, off-white `#F6F4EF`, verde-escuro `#14532D` (apenas seção alimentícia), grafite `#1A1A1A` (seção ouro).
- Tipografia: títulos em serifa (Playfair Display ou Libre Baskerville), corpo em sans (Inter). Eyebrows em
  caixa-alta com letter-spacing largo.
- Componentes: botões dourados com seta, cards com borda fina, divisores verticais finos, ícones outline dourados.
- Referência visual: imagens em /reference (mockups desktop/mobile aprovados pelo cliente) e o layout de
  seções: Hero > Serviços > Petróleo > Commodities alimentícias > Ouro > CTA final > Footer.
- Mobile-first. Contraste AA mínimo. Foco visível em tudo que é interativo.

## Regras de conteúdo e conformidade (IMPORTANTE)
1. **Nunca** exibir preços, volumes disponíveis, "garantia bancária", prazos de entrega garantidos ou
   depoimentos/certificações inventados. Tudo que for comercial é "sob consulta / mediante qualificação".
2. Não afirmar posse de produto, refinaria, frota ou frigorífico. A empresa **representa e intermedeia**.
3. Halal: só mencionar atendimento a requisitos Halal via parceiros certificados, sem exibir selo de certificadora.
4. Mencionar conformidade: KYC/AML, sanções internacionais (OFAC/UE/ONU), contratos formais, documentação
   verificável. Frase padrão: "Operamos apenas com contrapartes qualificadas e em conformidade com sanções internacionais."
5. Rodapé sempre com razão social, CNPJ, endereços e "Imagens ilustrativas".
6. Imagens: usar somente /public/images/{ceo,products,hero,...}. Imagens de terceiros (flyers, prints, logos de
   outras empresas, selos) NÃO vão para produção — usar placeholders marcados com `TODO: substituir` e listar em
   /docs/image-todo.md. Fotos do CEO: usar apenas as enviadas pelo cliente (em /public/images/ceo).
7. LGPD: política de privacidade, consentimento no formulário, sem trackers antes do consentimento.
8. E-mail pessoal do CEO nunca aparece no front-end.

## Estrutura de pastas
/src/app/[locale]/(site)/...  páginas
/src/components/ui, /sections, /layout
/src/content/company.ts, products.ts, services.ts (dados tipados)
/src/messages/pt-BR.json, en.json
/src/lib/ (validators, email, analytics)
/public/images/...
/docs/ (image-todo.md, decisions.md)
/reference/ (mockups do cliente)

## Convenções
- Conteúdo textual sempre em arquivos de mensagens i18n, nunca hardcoded em JSX.
- Componentes server por padrão; "use client" só quando necessário.
- Sem `any`. ESLint + Prettier + `tsc --noEmit` devem passar antes de finalizar cada prompt.
- Commits pequenos, mensagem em inglês (conventional commits).
- Ao final de cada tarefa: rodar `npm run build`, listar o que foi feito e o que ficou pendente.

## Conversão (objetivo principal)
CTAs primários: "Fale com nossa equipe" (WhatsApp) e "Solicitar cotação / Request a Quote" (formulário RFQ).
Cada página termina com CTA. Eventos de analytics: click_whatsapp, submit_rfq, click_email, view_product.

## Definition of Done
Build sem erros, Lighthouse ≥ 90 (Perf/A11y/SEO/Best Practices) no mobile, i18n completo PT/EN, sem textos lorem,
sem links quebrados, formulário testado, checklist de conformidade acima verificado.