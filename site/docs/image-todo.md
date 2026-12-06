# Inventário de imagens para publicação

O favicon, o ícone para dispositivos Apple e a imagem social estão no build. A imagem social atual usa a composição do hero com gradiente.

Use fotos próprias ou com licença comercial documentada. Arquivos de referência do cliente servem como guia de composição. A foto do responsável deve vir do próprio cliente.

| Área | Imagem a entregar | Arquivo em `public/images/` | Dimensões sugeridas |
|---|---|---|---|
| Marca | Logo oficial da A.F diamond, se houver vetor aprovado | `brand/af-diamond.svg` | SVG |
| Hero | Navio-tanque em terminal ao pôr do sol, assunto à direita | `hero/hero.webp` e `hero/hero-mobile.webp` | 2400 × 1350 e 900 × 1350 |
| Commodities | Foto original aprovada de ICUMSA 45 | `commodities/` | 800 px ou mais no lado maior |
| Galeria | Fotos confirmadas de transporte marítimo, logística e eventos da Câmara Árabe | `gallery/` | 1280 px ou mais no lado maior |

## Integrar os arquivos finais

1. Exporte as fotos em WebP e gere variantes menores com o mesmo enquadramento para os cartões e demais imagens responsivas. Use caminhos relativos à página, como `./images/commodities/acucar.webp`.
2. Preencha `src/content/images.ts` com os caminhos, dimensões reais, descrições alternativas que correspondam às fotos e as variantes em `srcSet`. O hero usa um recorte mobile próprio. Os componentes abaixo da dobra já recebem `sizes` e carregamento tardio.
3. Rode `npm run og` para gerar `public/og.jpg` (1200 × 630) com a foto final do hero. Rode o build e revalide os recortes, o contraste e o Lighthouse mobile.
