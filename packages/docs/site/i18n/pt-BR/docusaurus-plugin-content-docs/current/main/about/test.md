---
title: Testar
slug: /about/test
description: Teste plugins e temas com várias versões do PHP e do WordPress no Playground e visualize pull requests no seu navegador.
---

<!--
# Test
-->

# Testar

<!--
Upgrade your QA process with the ability to review progress in your browser in a single click. When you're ready, push updates instantly.
-->

Aprimore seu processo de QA com a capacidade de revisar o progresso no seu navegador com um único clique. Quando estiver pronto, envie atualizações instantaneamente.

<!--
## Test any theme or plugin
-->

## Testar qualquer tema ou plugin

<!--
With Playground, you can test any plugin or theme. Use the [Query API](/developers/apis/query-api) to quickly load any plugin or theme published in wordpress.org [plugins](https://wordpress.org/plugins) and [themes](https://wordpress.org/themes/) directories.

For example, the following link will load the ["pendant" theme](https://wordpress.org/themes/pendant/) and the[ "gutenberg" plugin](https://wordpress.org/plugins/gutenberg/) on a Playground instance:

[https://playground.wordpress.net/?theme=pendant&plugin=gutenberg](https://playground.wordpress.net/?theme=pendant&plugin=gutenberg)

But you can also test [more elaborate configurations using blueprints](https://developer.wordpress.org/playground/blueprints/examples/), for example testing a plugin's code from a gist (see [blueprint](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) and [live demo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json))
-->

Com o Playground, você pode testar qualquer plugin ou tema. Use a [Query API](/developers/apis/query-api) para carregar rapidamente qualquer plugin ou tema publicado nos diretórios de [plugins](https://wordpress.org/plugins) e [temas](https://wordpress.org/themes/) do wordpress.org.

Por exemplo, o seguinte link carregará o tema ["pendant"](https://wordpress.org/themes/pendant/) e o plugin ["gutenberg"](https://wordpress.org/plugins/gutenberg/) em uma instância do Playground:

[https://playground.wordpress.net/?theme=pendant&plugin=gutenberg](https://playground.wordpress.net/?theme=pendant&plugin=gutenberg)

<!--
But you can also test [more elaborate configurations using blueprints](https://developer.wordpress.org/playground/blueprints/examples/). For example, learn how to [load a plugin from code stored in a GitHub Gist](/guides/for-plugin-developers/#plugin-from-code-in-a-file-or-gist-in-github), then inspect the [Blueprint source](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) or launch the [live demo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json).
-->

Você também pode testar [configurações mais elaboradas com Blueprints](https://developer.wordpress.org/playground/blueprints/examples/). Por exemplo, aprenda a [carregar um plugin a partir do código em um Gist do GitHub](/guides/for-plugin-developers/#plugin-from-code-in-a-file-or-gist-in-github), consulte o [código do Blueprint](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) ou abra a [demonstração](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json).

<!--
## Live preview pull requests
-->

## Visualização ao vivo de pull requests

<!--
Testing pull requests is one of the most exciting use cases for the Playground project. With Playground, you can enable a Live preview link on each Pull Request of a WordPress-related project in GitHub so that developers can see in action the effects of code in that Pull Request. Read more about this at [Preview WordPress Core Pull Requests with Playground](https://wptavern.com/preview-wordpress-core-pull-requests-with-playground#:~:text=Previewing%20WordPress%20Pull%20Requests%20requires,testing%20and%20team%20workflows%20difficult.).

There are some public implementations of this use case such as [WordPress Core PR previewer](https://playground.wordpress.net/wordpress.html) and [Gutenberg PR previewer](https://playground.wordpress.net/gutenberg.html). Users can input the PR number or URL to be redirected to a WordPress instance, powered by Playground, where the changes from the PR are applied.

GitHub actions such as [WP Playground PR Preview](https://github.com/vcanales/action-wp-playground-pr-preview) allows you to add PR previews powered by WP Playground on any repository. For example, this feature [was enabled](https://github.com/WordPress/twentytwentyfive/pull/359) in the [WordPress/twentytwentyfive](https://github.com/WordPress/twentytwentyfive) repository.
-->

Testar pull requests é um dos casos de uso mais emocionantes do projeto Playground. Com o Playground, você pode habilitar um link de visualização ao vivo em cada Pull Request de um projeto relacionado ao WordPress no GitHub para que os desenvolvedores possam ver em ação os efeitos do código nesse Pull Request. Leia mais sobre isso em [Preview WordPress Core Pull Requests with Playground](https://wptavern.com/preview-wordpress-core-pull-requests-with-playground#:~:text=Previewing%20WordPress%20Pull%20Requests%20requires,testing%20and%20team%20workflows%20difficult.).

<!--
There are some public implementations of this use case such as [WordPress Core PR previewer](https://playground.wordpress.net/wordpress.html) and [Gutenberg PR previewer](https://playground.wordpress.net/gutenberg.html). Users can input the PR number or URL to be redirected to a WordPress instance, powered by Playground, where the changes from the PR are applied.
-->

Você pode testar PRs nas prévias públicas do [núcleo do WordPress](https://playground.wordpress.net/wordpress.html) e do [Gutenberg](https://playground.wordpress.net/gutenberg.html). Informe o número ou a URL do PR para abrir uma instância do WordPress com as alterações aplicadas pelo Playground.

<!--
You can add automated PR preview buttons to your own plugin or theme repository using the WordPress Playground PR Preview GitHub Action. When someone opens a pull request, the action automatically adds a button that launches a configured WordPress instance with the changes ready to test. For detailed setup instructions and advanced configurations, see the [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview) guide.
-->

Use a ação WordPress Playground PR Preview do GitHub Actions para adicionar botões de prévia ao repositório do seu plugin ou tema. Quando alguém abre um pull request, a ação adiciona automaticamente um botão que inicia uma instância do WordPress com as alterações prontas para teste. Para saber como configurar a ação e explorar opções avançadas, consulte [Como adicionar botões de prévia de PRs com o GitHub Actions](/guides/github-action-pr-preview).

<!--
## Clone your site and experiment in a private sandbox.
-->

## Clone seu site e experimente em uma sandbox privada.

<!--
With the [Sandbox Site powered by Playground](https://wordpress.org/plugins/playground/) plugin you can create a private WordPress Playground copy of your site to test plugins safely or do any other experiments on your site's replica without uploading any data to the cloud and without affecting the original site.
-->

Com o plugin [Sandbox Site powered by Playground](https://wordpress.org/plugins/playground/) você pode criar uma cópia privada do WordPress Playground do seu site para testar plugins com segurança ou fazer qualquer outro experimento na réplica do seu site sem fazer upload de dados para a nuvem e sem afetar o site original.

<!--
## Test different WordPress and PHP versions.
-->

## Testar diferentes versões do WordPress e PHP.

<!--
With Playground, you can quickly test any major WordPress or PHP version by _customizing its settings_ or using a custom blueprint with the `preferredVersions` property.

For example, you can always test the latest development version of WordPress, also called [Beta Nightly](https://wordpress.org/download/beta-nightly/), from this link: [https://playground.wordpress.net/?wp=nightly](https://playground.wordpress.net/?wp=nightly)

During the Beta period of any WordPress release, you can also test the latest WordPress Beta or RC release with theme test data and debugging plugins (see [blueprint](https://github.com/WordPress/blueprints/blob/trunk/blueprints/beta-rc/blueprint.json) and [live demo). ](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/beta-rc/blueprint.json)

You can also load any [theme, plugin](/developers/apis/query-api), or [configuration](/blueprints) in any of the available WordPress and PHP versions to check how they work in that environment.

The [WordPress Playground: the ultimate learning, testing, & teaching tool for WordPress](https://www.youtube.com/watch?v=dN_LaenY8bI) provides a great overview of the testing possibilities with Playground.
-->

Com o Playground, você pode testar rapidamente qualquer versão principal do WordPress ou PHP _personalizando suas configurações_ ou usando um blueprint personalizado com a propriedade `preferredVersions`.

Por exemplo, você pode sempre testar a versão mais recente de desenvolvimento do WordPress, também chamada de [Beta Nightly](https://wordpress.org/download/beta-nightly/), a partir deste link: [https://playground.wordpress.net/?wp=nightly](https://playground.wordpress.net/?wp=nightly)

Durante o período Beta de qualquer lançamento do WordPress, você também pode testar o último lançamento Beta ou RC do WordPress com dados de teste de tema e plugins de depuração (veja [blueprint](https://github.com/WordPress/blueprints/blob/trunk/blueprints/beta-rc/blueprint.json) e [demonstração ao vivo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/beta-rc/blueprint.json))

Você também pode carregar qualquer [tema, plugin](/developers/apis/query-api) ou [configuração](/blueprints) em qualquer uma das versões disponíveis do WordPress e PHP para verificar como eles funcionam nesse ambiente.

O [WordPress Playground: the ultimate learning, testing, & teaching tool for WordPress](https://www.youtube.com/watch?v=dN_LaenY8bI) fornece uma excelente visão geral das possibilidades de teste com o Playground.
