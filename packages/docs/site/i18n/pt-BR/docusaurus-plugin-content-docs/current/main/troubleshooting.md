---
title: Solução de problemas
slug: /troubleshooting
description: Diagnostique erros comuns do site do WordPress Playground, incluindo falhas de inicialização, problemas com SQLite, armazenamento do navegador e recuperação de Playgrounds salvos.
---

<!-- title: Troubleshooting -->

<!-- description: Diagnose common WordPress Playground website errors, including boot failures, SQLite issues, browser storage, and saved Playground recovery. -->

<!-- # Troubleshooting WordPress Playground -->

# Solução de problemas no WordPress Playground

<!--
This page covers errors from the Playground website itself, saved Playgrounds,
browser storage, and WordPress boot. For Blueprint-specific errors, see
[Troubleshoot and debug Blueprints](/blueprints/troubleshoot-and-debug).
-->

Esta página cobre erros do próprio site do Playground, Playgrounds salvos,
armazenamento do navegador e inicialização do WordPress. Para erros específicos
de Blueprint, consulte [Solução de problemas e depuração de Blueprints](/blueprints/troubleshoot-and-debug).

<!-- ## Playground looks broken -->

## O Playground parece quebrado

<!-- Try these first: -->

Tente isto primeiro:

<!--
- Use the Playground **Refresh page** button instead of refreshing the browser tab. Browser refresh (Cmd+R or F5) starts the whole Playground app again.
- Open the same URL in a private window to rule out saved-site or browser-storage state.
- Disable browser extensions that block JavaScript, WebAssembly, storage, workers, or network requests.
- Check browser developer tools for Console and Network errors.
- If the URL includes `?site-slug=...`, try removing that query parameter to start a new autosaved Playground. Use `?storage=temp` when you need a truly temporary site.
-->

- Use o botão **Refresh page** do Playground. Recarregar a aba do navegador (Cmd+R ou F5) reinicia todo o aplicativo.
- Abra a mesma URL em uma janela privativa para descartar problemas com o estado do site salvo ou com o armazenamento do navegador.
- Desative as extensões do navegador que bloqueiam JavaScript, WebAssembly, armazenamento, workers ou requisições de rede.
- Procure erros nas abas Console e Network das ferramentas de desenvolvimento do navegador.
- Se a URL incluir `?site-slug=...`, remova esse parâmetro para iniciar um Playground com salvamento automático. Para um site temporário, use `?storage=temp`.

<!-- ## A clean site says the MySQL extension is missing -->

## Um site limpo diz que a extensão MySQL está ausente

<!-- You may see a WordPress error page like this: -->

Você pode ver uma página de erro do WordPress como esta:

```text
Your PHP installation appears to be missing the MySQL extension which is required by WordPress.
```

<!--
In Playground, this usually means WordPress did not load the SQLite integration
that lets WordPress run without MySQL. Playground runs WordPress in WebAssembly
and uses SQLite instead of a MySQL server.
-->

No Playground, isso geralmente significa que o WordPress não carregou a
integração SQLite que permite executar o WordPress sem MySQL. O Playground
executa o WordPress em WebAssembly e usa SQLite em vez de um servidor MySQL.

<!-- Try these steps: -->

Tente estes passos:

<!--
- Start a fresh Playground at https://playground.wordpress.net/ to confirm the public site can boot.
- If the URL includes a saved site, remove `?site-slug=...` and load a new Playground. Add `?storage=temp` only when you need an ephemeral site.
- If this happened after importing a ZIP, confirm the import did not include a custom `wp-content/db.php` that overrides Playground's SQLite setup.
- If this happened in the CLI, do not use `--skip-sqlite-setup` unless you provide your own database integration.
- If this happened with a Blueprint, see the [Blueprint troubleshooting page](/blueprints/troubleshoot-and-debug).
-->

- Abra um novo Playground em https://playground.wordpress.net/ para confirmar que o site público consegue iniciar.
- Se a URL apontar para um site salvo, remova `?site-slug=...` e carregue um novo Playground. Adicione `?storage=temp` apenas se precisar de um site temporário.
- Se o problema ocorreu após importar um ZIP, confira se ele incluía um `wp-content/db.php` personalizado que substitui a configuração do SQLite.
- Na CLI, use `--skip-sqlite-setup` apenas se você fornecer sua própria integração com o banco de dados.
- Se o problema ocorreu com um Blueprint, consulte a [página de solução de problemas de Blueprints](/blueprints/troubleshoot-and-debug).

<!--
If you are writing a Blueprint and need to add the SQLite integration plugin,
`plugins` goes at the top level:
-->

Se você estiver escrevendo um Blueprint e precisar adicionar o plugin de
integração SQLite, `plugins` fica no nível superior:

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["sqlite-database-integration"],
	"steps": [
		{
			"step": "login",
			"username": "admin"
		}
	]
}
```

<!-- ## Error connecting to the SQLite database -->

## Error connecting to the SQLite database

<!--
This means Playground loaded the SQLite integration, but WordPress still could
not connect to the database.
-->

Isso significa que o Playground carregou a integração SQLite, mas o WordPress
ainda não conseguiu se conectar ao banco de dados.

<!-- Common causes: -->

Causas comuns:

<!--
- A saved Playground's browser storage is stale or incomplete.
- An imported site ZIP contains an incompatible database file or database drop-in.
- A mounted local directory is missing files that WordPress needs.
- Browser storage was cleared, evicted, or blocked.
-->

- O armazenamento do navegador de um Playground salvo está desatualizado ou incompleto.
- Um ZIP de site importado contém um arquivo de banco de dados ou drop-in de banco de dados incompatível.
- Um diretório local montado não tem arquivos de que o WordPress precisa.
- O armazenamento do navegador foi limpo, removido ou bloqueado.

<!-- Recommended recovery: -->

Recuperação recomendada:

<!--
1. Start a fresh Playground without `site-slug`.
2. If the fresh site works, the issue is tied to the saved site or imported archive.
3. Export accessible files from the broken saved site using **Files**, **Export**, or a local directory copy, if available.
4. Re-import the site into a new Playground, or rebuild it from its Blueprint.
-->

1. Inicie um novo Playground sem `site-slug`.
2. Se o novo site funcionar, o problema está no site salvo ou no arquivo importado.
3. Exporte os arquivos acessíveis do site com problemas usando **Files**, **Export** ou uma cópia do diretório local, se disponível.
4. Importe o site em um novo Playground ou recrie-o a partir do Blueprint.

<!-- ## NotAllowedError -->

## NotAllowedError

<!--
`NotAllowedError` usually means the browser blocked an operation that requires
user permission or a supported browser context. In Playground, this often
relates to saved sites or local directory access.
-->

`NotAllowedError` geralmente significa que o navegador bloqueou uma operação
que exige permissão do usuário ou um contexto de navegador compatível. No
Playground, isso costuma estar relacionado a sites salvos ou acesso a
diretórios locais.

<!-- You may see this exact message: -->

Você pode ver esta mensagem exata:

```text
The request is not allowed by the user agent or the platform in the current context.
```

<!-- Try: -->

Tente:

<!--
- Open Playground in a normal top-level browser tab, not inside a restricted iframe.
- Reopen the site from **Your Playgrounds** in the Dock.
- If the site used a local directory, Playground cannot currently re-select the directory after its saved permission expires. The files remain on disk; use them directly or recreate the Playground from an exported ZIP or Blueprint, if available.
- Confirm the browser supports the file or storage API being used. Chrome and Edge generally have the broadest local directory support.
- Check whether private browsing mode, enterprise policy, or browser settings block storage access.
-->

- Abra o Playground em uma aba normal do navegador, fora de um iframe com restrições.
- Reabra o site em **Your Playgrounds** no Dock.
- Se o site usava um diretório local, o Playground ainda não permite selecioná-lo novamente quando a permissão salva expira. Os arquivos continuam no disco. Use-os diretamente ou recrie o Playground a partir de um ZIP exportado ou de um Blueprint, se disponível.
- Confirme se o navegador oferece suporte à API de arquivos ou armazenamento em uso. Em geral, Chrome e Edge oferecem o suporte mais amplo a diretórios locais.
- Verifique se a navegação privativa, uma política da organização ou as configurações do navegador bloqueiam o acesso ao armazenamento.

<!-- ## NoModificationAllowedError -->

## NoModificationAllowedError

<!--
`NoModificationAllowedError` means the browser or filesystem refused a write.
This can happen when a saved local directory became read-only, permission was
lost, or browser storage is unavailable.
-->

`NoModificationAllowedError` significa que o navegador ou sistema de arquivos
recusou uma gravação. Isso pode acontecer quando um diretório local salvo se
tornou somente leitura, a permissão foi perdida ou o armazenamento do navegador
está indisponível.

<!-- You may see this exact message: -->

Você pode ver esta mensagem exata:

```text
An attempt was made to write to a file or directory which could not be modified due to the state of the underlying filesystem.
```

<!-- Try: -->

Tente:

<!--
- If the Playground still opens, use **Export → Download as .zip** before starting over.
- Check that the target folder still exists and is writable.
- Avoid system-protected folders or synced folders that temporarily lock files.
- Start a fresh Playground with `?storage=temp` if you only need a temporary test site.
- Use [Playground CLI](/developers/local-development/wp-playground-cli) for local development that needs reliable filesystem persistence.
-->

- Se o Playground ainda abrir, use **Export → Download as .zip** antes de começar de novo.
- Verifique se a pasta de destino ainda existe e permite gravação.
- Evite pastas protegidas pelo sistema ou pastas sincronizadas que bloqueiam arquivos temporariamente.
- Para um site de teste temporário, inicie um novo Playground com `?storage=temp`.
- Para desenvolvimento local com armazenamento persistente no disco, use a [CLI do Playground](/developers/local-development/wp-playground-cli).

<!-- ## Saved Playground cannot reload -->

## Playground salvo não recarrega

<!--
Saved Playgrounds are stored in browser storage or in a local directory you
selected. They are not hosted on a remote server.
-->

Playgrounds salvos são armazenados no armazenamento do navegador ou em um
diretório local que você selecionou. Eles não são hospedados em um servidor
remoto.

<!-- If a saved Playground cannot reload: -->

Se um Playground salvo não recarregar:

<!--
- Confirm you are using the same browser and browser profile where it was saved.
- Check whether browser data was cleared or storage was disabled.
- If the site was saved to a local directory, confirm the directory still exists and has not moved.
- If the URL includes `?site-slug=...`, remove it to start a fresh autosaved Playground.
- Recreate the saved site from its original Blueprint or import ZIP if storage was lost.
-->

- Confirme que você está usando o mesmo navegador e perfil em que salvou o site.
- Verifique se os dados do navegador foram apagados ou se o armazenamento foi desativado.
- Se você salvou o site em um diretório local, confira se ele ainda existe e está no mesmo lugar.
- Se a URL incluir `?site-slug=...`, remova o parâmetro para iniciar um Playground com salvamento automático.
- Se os dados foram perdidos, recrie o site a partir do Blueprint original ou importe o ZIP.

<!--
## Browser storage and persistence
-->

## Armazenamento no navegador e persistência

<!--
New Playgrounds are autosaved when browser storage and saving are available. Open **Your Playgrounds** in the Dock to recover recent autosaves or saved Playgrounds. Playground keeps up to five recent autosaves.
-->

O Playground salva os novos sites automaticamente quando o armazenamento do navegador e o salvamento estão disponíveis. Abra **Your Playgrounds** no Dock para recuperar sites salvos ou cópias automáticas recentes. O Playground mantém até cinco dessas cópias.

<!--
Click the **Autosaved** or **Unsaved** status in the Dock to open the storage
choices. Select **Save in browser storage**, or select **Save in a local
directory** and choose a directory dedicated to that Playground before
clicking **Save**. Matching files in the directory may be overwritten. Use
**Export** to download a portable ZIP. A browser refresh can recover a stored
or autosaved Playground, but `?storage=temp` creates a temporary Playground
that is discarded on refresh or tab close.
-->

Clique em **Autosaved** ou **Unsaved** no Dock para abrir as opções de armazenamento. Selecione **Save in browser storage** ou escolha **Save in a local directory** e selecione um diretório exclusivo para o Playground antes de clicar em **Save**. Arquivos com o mesmo nome podem ser sobrescritos. Use **Export** para baixar um ZIP portátil. Recarregar a aba pode recuperar um Playground salvo manual ou automaticamente. Com `?storage=temp`, o Playground é temporário e será descartado ao recarregar ou fechar a aba.

<!--
For longer-running local development, prefer the [Playground CLI](/developers/local-development/wp-playground-cli), which persists site files on disk.
-->

Para projetos locais de longa duração, prefira a [CLI do Playground](/developers/local-development/wp-playground-cli), que mantém os arquivos do site no disco.

<!--
See [the Dock guide](/web-instance) for the current Dock destinations and export workflow.
-->

Consulte o [guia do Dock](/web-instance) para conhecer as ferramentas disponíveis e o fluxo de exportação.

<!-- ## When to start fresh -->

## Quando começar do zero

<!-- Start a fresh Playground when: -->

Inicie um Playground novo quando:

<!--
- You only need to test whether the public Playground site is working.
- The URL points to a saved `site-slug` that no longer loads.
- You are debugging whether an error comes from Playground itself or from a plugin, theme, Blueprint, or imported site.
- Browser storage or local directory access is suspected to be broken.
-->

- Você só precisa testar se o site público do Playground está funcionando.
- A URL aponta para um `site-slug` salvo que não carrega mais.
- Você está depurando se um erro vem do próprio Playground ou de um plugin, tema, Blueprint ou site importado.
- Há suspeita de problema no armazenamento do navegador ou no acesso a diretório local.

<!-- Use this URL for a clean site: -->

Use esta URL para um site limpo:

```text
https://playground.wordpress.net/
```

<!-- ## Report a Playground issue -->

## Relatar um problema do Playground

<!--
If the problem reproduces on a fresh Playground, please
[open an issue](https://github.com/WordPress/wordpress-playground/issues) and
include:
-->

Se o problema for reproduzido em um Playground novo,
[abra uma issue](https://github.com/WordPress/wordpress-playground/issues) e
inclua:

<!--
- The full Playground URL.
- The browser and operating system.
- Whether you used a saved site, imported ZIP, Blueprint, local directory, or CLI.
- The exact error name and message.
- Console and Network details from browser developer tools.
-->

- A URL completa do Playground.
- O navegador e o sistema operacional.
- Se você usou um site salvo, ZIP importado, Blueprint, diretório local ou CLI.
- O nome e a mensagem exatos do erro.
- Detalhes das abas Console e Network das ferramentas de desenvolvedor do navegador.
