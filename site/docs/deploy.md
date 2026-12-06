# Publicação do site estático

## Preparar a pasta de entrega

Use Node.js 24 no ambiente de build. O domínio padrão é `https://afdiamondinternational.com.br`. Defina a variável de ambiente `SITE_URL` se o endereço de publicação for diferente, incluindo a subpasta quando necessário. Isso define as URLs do canonical, Open Graph, Twitter Card, JSON-LD e sitemap. Os arquivos que o navegador carrega usam caminhos relativos e funcionam em raiz ou subpasta.

```bash
npm ci
npm run build
npm run preview
```

Abra a URL exibida pelo preview. Confira a página, as fontes e os botões do WhatsApp. O artefato de publicação é `dist/`, com `index.html` na raiz. O host só precisa servir arquivos estáticos. Em uma subpasta, acesse a URL com barra final, como `/institucional/`, para que os caminhos relativos sejam resolvidos corretamente.

## Netlify por arrastar e soltar

1. Entre no painel e abra o Netlify Drop.
2. Arraste a pasta `dist/` inteira para a área de upload. Abra a URL `*.netlify.app` informada pelo painel.
3. Para atualizar, gere outro build e arraste a nova pasta `dist/` para a área de deploy do mesmo projeto.

[Documentação da Netlify](https://docs.netlify.com/deploy/create-deploys/)

## GitHub Pages

1. Crie uma branch separada `gh-pages` para publicação. Coloque o conteúdo de `dist/` na raiz dessa branch, com `index.html` e `assets/` lado a lado. Inclua um arquivo vazio `.nojekyll` na raiz. Faça commit e push dessa branch.
2. No repositório, abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `gh-pages` e `/(root)`, e salve.
3. Abra a URL indicada em **Settings → Pages**. Em um site de projeto, o endereço normalmente termina em `/repositorio/`. Para atualizar, substitua os arquivos da branch de publicação pelo novo conteúdo de `dist/` e preserve o `.nojekyll`.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Hostinger ou cPanel

1. Na Hostinger, abra **Websites → Manage site → Files → File Manager**. No cPanel, abra **Files → File Manager**.
2. Entre na raiz pública do domínio, normalmente `public_html/`. Para publicar em subpasta, crie e abra, por exemplo, `public_html/institucional/`.
3. Envie o conteúdo de `dist/` mantendo a estrutura. Se usar ZIP, compacte o conteúdo e extraia na pasta de destino. Confirme que `index.html` ficou diretamente nessa pasta. Se o painel apresentar alterações em preparação, use **Deploy** para aplicá-las.
4. Abra a URL pública do domínio ou da subpasta por HTTPS.

[Gerenciador de arquivos da Hostinger](https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/) · [Gerenciador de arquivos do cPanel](https://docs.cpanel.net/cpanel/files/file-manager/110/)

## Cloudflare Pages por Direct Upload

1. No painel, abra **Workers & Pages → Create application** e escolha **Drag and drop your files** para criar um projeto Pages com Direct Upload.
2. Informe o nome do projeto, arraste `dist/` e selecione **Deploy site**.
3. Abra a URL `*.pages.dev`. Para atualizar o mesmo projeto, crie um novo deployment de produção e envie o novo build.

[Documentação do Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Conferir a versão publicada

- Verifique a página em desktop e mobile, as fontes, os ícones, os links do WhatsApp e a URL absoluta do canonical.
- Abra `sitemap.xml` e `og.jpg` na URL publicada. Crawlers procuram `robots.txt` na raiz do domínio. Se o site estiver em subpasta e você controlar a raiz do domínio, configure ali a referência ao sitemap da subpasta.
- Para regenerar a imagem social depois de receber o hero final, rode `npm run og` antes de `npm run build`.
