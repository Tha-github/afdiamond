# CLAUDE.md — Site estático A.F Diamond

## Objetivo
Site institucional ESTÁTICO de uma página (one-page), idêntico ao layout aprovado pelo cliente em /reference
(principalmente a imagem da página completa e o mockup desktop/mobile). Deve transmitir solidez técnica,
segurança operacional e foco em conversão. Conversão = clique no WhatsApp.

## REGRA Nº 1: FIDELIDADE À REFERÊNCIA
- O layout, a ordem das seções, os textos, as cores, as fontes e as proporções de /reference são a fonte da
  verdade. Antes de cada tarefa, abra e compare com a referência.
- NÃO inventar seções, NÃO redesenhar, NÃO "melhorar" o visual. Se algo não estiver na referência, perguntar
  ou omitir.
- Ao final de cada tarefa, comparar o resultado com a referência (desktop 1440px e mobile 390px) e listar
  as diferenças restantes.

## REGRA Nº 2: SITE ESTÁTICO, SEM BACK-END
- Proibido: servidor, API routes, SSR, banco de dados, Resend ou qualquer envio de e-mail, formulário que
  envie dados a servidor, variáveis de ambiente secretas, serverless functions.
- Stack: Vite + React 18 + TypeScript + Tailwind CSS. Sem Next.js. Sem bibliotecas pesadas.
- Dependências permitidas: react, react-dom, lucide-react (ícones). Animações em CSS puro.
- Saída: `npm run build` gera /dist com HTML/CSS/JS/imagens estáticos, que podem ser hospedados em qualquer lugar.
- Página única com âncoras (#inicio, #atuacao, #petroleo, #commodities, #ouro, #galeria, #contato) e seletor PT/EN.

## Conversão via WhatsApp
- Número: +55 11 94329-0617 → https://wa.me/5511943290617
- Todos os links de WhatsApp usam a mensagem padrão solicitada no briefing e o helper `whatsappLink()` em `src/lib/whatsapp.ts`.
- Botão flutuante de WhatsApp em todas as telas.
- Links âncora do menu fazem scroll suave; os botões de ação vão ao WhatsApp.

## Dados da empresa (fonte única: /src/content/company.ts)
- Razão social: A.F Diamond International Petroleum & Commodities LTDA
- Marca: "A.F diamond" — tagline: "Conexões que geram oportunidades"
- CNPJ: 68.673.627/0001-47
- Responsável: Ahmed Farouk (advogado egípcio, contratos comerciais internacionais)
- Sede: Assis, São Paulo (SP)
- Filial: Rua Domingos Paiva, 152 — Brás, São Paulo (SP) — Apto 1604, Bloco A
- WhatsApp: +55 11 94329-0617
- Os e-mails corporativo e pessoal informados no briefing aparecem no contato e no rodapé.

## Design (extraído da referência)
- Cores: azul-marinho `#021A33`, azul profundo `#00162B` e superfícies `#0C2C4C`, amostrados no mockup institucional. Acentos dourados, branco e off-white.
- Tipografia: Montserrat Bold (700) nos títulos, Medium (500) nos textos de apoio e Regular (400) nos controles e rótulos.
  Eyebrows em caixa-alta com letter-spacing largo. Fonte self-hosted.
- Ordem das seções (da referência): Header > Hero > Serviços > Derivados de petróleo (+ faixa de 4 itens) >
  Commodities alimentícias > Ouro e metais preciosos > CTA final > Footer.
- Mobile-first, responsivo (390 / 768 / 1440px).

## Conteúdo e conformidade
- Sem preços, volumes, "garantia bancária", prazos garantidos, depoimentos ou certificações inventados.
- A empresa representa e intermedeia; não afirmar posse de produto ou de estrutura logística.
- Rodapé: logo, frase institucional, direitos autorais, endereços e mapas.
- Os logotipos do material fornecido aparecem sob a nomenclatura neutra “Conexões comerciais e institucionais”. A confirmação de vínculos e da autorização de uso consta no inventário de imagens.
- Fotos do advogado e das atividades institucionais em `public/images/gallery`.

## Estrutura
/reference            imagens do cliente (não publicar)
/public/images/...    imagens otimizadas (webp)
/src/components       Header, Hero, Services, Petroleum, Commodities, Gold, FinalCta, Footer, WhatsAppFloat
/src/content          company.ts, copy.ts (todos os textos)
/src/lib              whatsapp.ts
/docs                 image-todo.md, deploy.md

## Convenções
- TypeScript estrito, sem `any`. Textos em `src/content/copy.ts`, `en.ts` e `details.ts`.
- HTML semântico, alt text real, foco visível, contraste AA.
- Ao final de cada tarefa: rodar `npm run build` e `npx tsc --noEmit`, resumir o feito e as diferenças
  restantes em relação à referência.

## Definition of Done
Build estático sem erros; visual idêntico à referência em desktop e mobile; todos os CTAs abrem o WhatsApp
com mensagem correta; Lighthouse mobile ≥ 90; nenhum texto lorem; nenhum dado sensível exposto.
