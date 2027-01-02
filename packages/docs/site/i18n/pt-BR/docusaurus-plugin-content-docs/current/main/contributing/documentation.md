---
slug: /contributing/documentation
title: Contribuições para a documentação
description: Um guia sobre como contribuir para a documentação do Playground, desde abrir issues até enviar pull requests.
---

<!--
# Documentation contributions
-->

# Contribuições para a documentação

<!--
[WordPress Playground's documentation site](/) is maintained by volunteers like you, who'd love your help.
-->

O [site de documentação do WordPress Playground](/) é mantido por voluntários como você, que adorariam sua ajuda.

<!--
All documentation-related issues are labeled [`[Type] Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Documentation%22) or [`[Type] Developer Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Developer%20Documentation%22) in the [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) repository. Browse the list of open issues to find one you'd like to work on. Alternatively, if you believe something is missing from the current documentation, open an issue to discuss your suggestion.
-->

Todas as issues relacionadas à documentação são rotuladas como [`[Type] Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Documentation%22) ou [`[Type] Developer Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Developer%20Documentation%22) no repositório [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground). Navegue pela lista de issues abertas para encontrar uma na qual você gostaria de trabalhar. Alternativamente, se você acredita que algo está faltando na documentação atual, abra uma issue para discutir sua sugestão.

<!--
## How can I contribute?
-->

<a id="como-posso-contribuir"></a>

## Como posso contribuir? {#how-can-i-contribute}

<!--
You can contribute by [opening an issue in the project repository](https://github.com/WordPress/wordpress-playground/issues/new) and describing what you'd like to add or change.
-->

Você pode contribuir [abrindo uma issue no repositório do projeto](https://github.com/WordPress/wordpress-playground/issues/new) e descrevendo o que você gostaria de adicionar ou alterar.

<!--
If you feel up to it, write the content in the issue description, and the project contributors will take care of the rest.
-->

Se você se sentir à vontade, escreva o conteúdo na descrição da issue, e os contribuidores do projeto cuidarão do resto.

<!--
Would you like to see the documentation in your language? Check the [Translation section](/contributing/translations).
-->

Gostaria de ver a documentação no seu idioma? Confira a [seção de Traduções](/contributing/translations).

<!--
If you want to make a small documentation change without setting up a local development environment, see [Contribute with the GitHub web interface](/contributing/github-ui).
-->

Para fazer uma pequena alteração sem configurar um ambiente de desenvolvimento local, consulte [Como contribuir pela interface web do GitHub](/contributing/github-ui).

<!--
### Forking the repo, edit files locally and opening Pull Requests
-->

### Fazer fork do repositório, editar arquivos localmente e abrir Pull Requests

<!--
If you are familiar with markdown, you can [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) the `wordpress-playground` repo and propose changes and new documentation pages by submitting a Pull Request.
-->

Se você conhece Markdown, pode [criar um fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) do repositório `wordpress-playground` e propor alterações ou novas páginas em um pull request.

<!--
The process of creating a branch to open new PRs with translated pages on the [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) repository is the same than contributing to other WordPress repositories such as gutenberg:
https://developer.wordpress.org/block-editor/contributors/code/git-workflow/
-->

O processo de criação de uma branch para abrir novos PRs com páginas traduzidas no repositório [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) é o mesmo que contribuir para outros repositórios do WordPress, como o gutenberg:
https://developer.wordpress.org/block-editor/contributors/code/git-workflow/

<!--
The documentation files (`.md` files) are stored in Playground's GitHub repository, [under `/packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs).
-->

Os arquivos de documentação (arquivos `.md`) são armazenados no repositório GitHub do Playground, [em `/packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) para versão em inglês e [`/packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n) para outros idiomas.

<!--
### Edit in the browser
-->

### Editar no navegador

<!--
You can edit existing files or add new documentation pages directly from the GitHub website. This approach does not require Git, a terminal, or a local development environment.
-->

Você pode editar arquivos ou adicionar páginas de documentação diretamente no site do GitHub, sem instalar o Git, usar um terminal ou configurar um ambiente de desenvolvimento local.

<!--
For the full step-by-step workflow, see [Contribute with the GitHub web interface](/contributing/github-ui).
-->

Para ver o passo a passo, consulte [Como contribuir pela interface web do GitHub](/contributing/github-ui).

<!--
### Local preview
-->

### Pré-visualização local

<!--
Clone the repository and navigate to the directory on your device. Now run the following commands:
-->

Clone o repositório e navegue para o diretório em seu dispositivo. Agora execute os seguintes comandos:

```bash
npm install
npm run build:docs
npm run dev:docs
```

<!--
The documentation site opens in a new browser tab and refreshes automatically with each change. Continue to edit the relevant file in your code editor and test the changes in real-time.
-->

O site da documentação abrirá em uma nova aba do navegador e será atualizado automaticamente a cada alteração. Continue a editar o arquivo relevante em seu editor de código e teste as alterações em tempo real.

<!--
### Generated handbook manifest
-->

### Como o manifesto do manual é gerado

<!--
The documentation build generates `manifest.json` alongside `translation-availability.json`
in `dist/docs/build`. Both use Docusaurus's `postBuild` hook and run only for the default
locale. The deployed manifest is available at
`https://wordpress.github.io/wordpress-playground/manifest.json`.
-->

A compilação da documentação gera `manifest.json` e `translation-availability.json` em `dist/docs/build`. Ambos usam o gancho `postBuild` do Docusaurus e são gerados apenas para o idioma padrão. O manifesto publicado está disponível em `https://wordpress.github.io/wordpress-playground/manifest.json`.

<!--
When adding a page, add its Markdown source and reference it in `sidebars.js`.
The manifest uses Docusaurus's resolved document titles and slugs, plus the sidebar
hierarchy and order. Removing or moving a page updates the manifest on the next build.
Drafts, unlisted pages, and pages marked `orphan: true` are excluded. A page missing
from the sidebar without one of these flags fails manifest generation.
-->

Ao adicionar uma página, crie o arquivo Markdown e inclua uma referência a ele em `sidebars.js`. O manifesto usa os títulos e slugs determinados pelo Docusaurus e segue a hierarquia e a ordem da barra lateral. Ao remover ou mover uma página, o manifesto é atualizado na próxima compilação. Rascunhos, páginas não listadas e páginas com `orphan: true` ficam de fora. A geração falha se uma página ausente da barra lateral não tiver uma dessas marcações.

<!--
The generator preserves existing handbook URLs that differ from Docusaurus routes,
and uses the generated Markdown versions of the Steps and Playground API Client pages.
The English redirect plugin uses the same entries. Changes to these exceptions belong
in `plugins/generate-handbook-manifest.js`.
-->

O gerador preserva as URLs do manual que diferem das rotas do Docusaurus e usa as versões geradas em Markdown das páginas de etapas e do cliente da API do Playground. O plugin de redirecionamento em inglês usa as mesmas entradas. Para alterar essas exceções, edite `plugins/generate-handbook-manifest.js`.

<!--
The generated manifest uses absolute raw GitHub URLs for its Markdown sources so the
handbook importer can fetch them even though the JSON is hosted on GitHub Pages.
The committed `packages/docs/site/manifest.json` is retained for the existing importer
during migration. Switch the importer's manifest URL to the deployed endpoint above
before removing that legacy snapshot; builds do not update it.
-->

O manifesto gerado usa URLs absolutas dos arquivos Markdown originais no GitHub (raw). Assim, o importador do manual consegue baixá-los mesmo com o JSON hospedado no GitHub Pages. O arquivo `packages/docs/site/manifest.json` permanece no repositório para atender ao importador atual durante a migração. Antes de remover essa cópia, configure o importador para usar a URL do manifesto publicado acima. As compilações não atualizam a cópia antiga.

<!--
To check the build plugins, run `npx nx run docs-site:test-plugins`.
-->

Para verificar os plugins de compilação, execute `npx nx run docs-site:test-plugins`.
