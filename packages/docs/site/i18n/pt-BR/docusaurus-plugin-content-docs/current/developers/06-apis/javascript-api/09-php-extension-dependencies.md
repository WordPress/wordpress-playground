---
title: Dependências de extensões PHP
slug: /developers/apis/javascript-api/php-extension-dependencies
description: Vincule dependências WebAssembly ao compilar extensões personalizadas do PHP.wasm.
---

<!-- # PHP extension dependencies -->

# Dependências de extensões PHP

<!--
Custom PHP.wasm extensions can only link WebAssembly code built with the same
Emscripten toolchain and JSPI ABI as the PHP runtime. Native host libraries from
`/usr/lib`, Homebrew, apt, or npm packages cannot be linked into the final
`.so`.
-->

Extensões personalizadas do PHP.wasm só podem vincular código WebAssembly compilado com a mesma
toolchain do Emscripten e a mesma ABI JSPI do runtime do PHP. Bibliotecas nativas do sistema, vindas de
`/usr/lib`, do Homebrew, do apt ou de pacotes npm, não podem ser vinculadas ao `.so`
final.

<!--
Build dependencies as static WebAssembly archives and pass their headers and
archives to `@php-wasm/compile-extension`.
-->

Compile as dependências como arquivos estáticos WebAssembly e passe os headers e
os arquivos `.a` delas para o `@php-wasm/compile-extension`.

<!-- ## Playground-built dependencies -->

## Dependências compiladas pelo Playground {#playground-built-dependencies}

<!--
Some libraries already have recipes in `packages/php-wasm/compile`. Run these
commands from the root of a wordpress-playground checkout: the helper mounts
that checkout's `packages/php-wasm/compile` directory at `/php-wasm-compile`.
Build the JSPI target and pass the mounted path inside the helper container.
The example builds the `zlib-probe` test extension from the same checkout:
-->

Algumas bibliotecas já têm instruções de compilação em `packages/php-wasm/compile`. Execute os comandos na raiz da cópia local de wordpress-playground. A ferramenta monta o diretório `packages/php-wasm/compile` dessa cópia em `/php-wasm-compile`. Compile para JSPI e informe o caminho montado dentro do contêiner da ferramenta. O exemplo compila a extensão de teste `zlib-probe` da mesma cópia.

```bash
make -C packages/php-wasm/compile libz_jspi

npx @php-wasm/compile-extension \
	--source packages/php-wasm/compile-extension/tests/fixtures/zlib-probe \
	--name zlib_probe \
	--php-versions 8.4 \
	--extra-cflags "-I/php-wasm-compile/libz/jspi/dist/root/lib/include" \
	--extra-ldflags "/php-wasm-compile/libz/jspi/dist/root/lib/lib/libz.a"
```

<!--
Use the `jspi` archive for custom extension builds.
-->

Use o arquivo `jspi` para compilar extensões personalizadas.

<!--
When you run the helper from npm in another project, Playground-built libraries
are not mounted. Vendor the dependency instead, as described below.
-->

Quando você executa a ferramenta pelo npm em outro projeto, as bibliotecas compiladas pelo Playground não são montadas. Nesse caso, inclua a dependência no projeto conforme descrito a seguir.

<!-- ## Vendored dependencies -->

## Dependências incluídas no projeto {#vendored-dependencies}

<!--
If the dependency is not built by Playground, vendor the source under your
extension directory and build it with Emscripten before the extension is linked.
Paths from `--source` are available under `/build` inside the helper container:
-->

Se a dependência não é compilada pelo Playground, copie o código-fonte dela para dentro do diretório
da sua extensão e compile-o com o Emscripten antes de vincular a extensão.
Os caminhos de `--source` ficam disponíveis em `/build` dentro do contêiner da ferramenta:

```bash
npx @php-wasm/compile-extension \
	--source ./external-lib-probe \
	--name external_lib_probe \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/string-score/install/include" \
	--extra-ldflags "/build/vendor/string-score/install/lib/libstring_score.a"
```

<!--
`--extra-cflags` is visible during `./configure`. `--extra-ldflags` is applied
to the final side-module link so dependency archives do not break Autoconf's
compiler smoke tests.
-->

O `--extra-cflags` fica visível durante o `./configure`. O `--extra-ldflags` só é aplicado
na vinculação final do side module, para que os arquivos das dependências não quebrem os
testes rápidos de compilador do Autoconf.

<!-- ## Prebuilt static archives -->

## Arquivos estáticos pré-compilados {#prebuilt-static-archives}

<!--
Use `--extra-ldflags` to link prebuilt static archives such as a Rust
`staticlib`. The helper detects `.a` entries in `--extra-ldflags` and
force-links them into the final side module with `--whole-archive`.
-->

Use o `--extra-ldflags` para vincular arquivos estáticos pré-compilados, como uma
`staticlib` do Rust. A ferramenta detecta as entradas `.a` no `--extra-ldflags` e
força a vinculação delas no side module final com `--whole-archive`.

```bash
npx @php-wasm/compile-extension \
	--source ./my-rust-extension \
	--name my_rust_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/include" \
	--extra-ldflags "/build/target/wasm32-unknown-emscripten/release/libmy_rust_extension.a"
```

<!--
The extension still needs a small `phpize` wrapper. A common Rust pattern is:
-->

A extensão ainda precisa de um pequeno wrapper `phpize`. Um padrão comum em Rust é:

<!--
- `config.m4` declares the PHP extension and builds a tiny C shim with
  `PHP_NEW_EXTENSION`.
- `_shim.c` defines the PHP module entry and calls exported Rust functions over
  C ABI.
- `--extra-ldflags` points at the Rust `staticlib` archive under `/build`.
-->

- O `config.m4` declara a extensão PHP e compila um pequeno shim em C com
  `PHP_NEW_EXTENSION`.
- O `_shim.c` define a entrada do módulo PHP e chama as funções exportadas pelo Rust pela
  ABI do C.
- O `--extra-ldflags` aponta para o arquivo `staticlib` do Rust em `/build`.

<!--
Do not use `PHP_ADD_LIBRARY_WITH_PATH` for a sibling `.a` archive in
`config.m4`. PHP's libtool setup can look for a matching `.so`, fail to link
the archive into the side module, and still leave a build artifact behind. Pass
static archives through `--extra-ldflags` instead.
-->

Não use `PHP_ADD_LIBRARY_WITH_PATH` para um arquivo `.a` na mesma pasta no
`config.m4`. A configuração do libtool do PHP pode procurar um `.so` correspondente, não vincular
o arquivo ao side module e mesmo assim deixar um artefato de build para trás. Em vez disso, passe
os arquivos estáticos pelo `--extra-ldflags`.

<!-- ## CMake dependencies -->

## Dependências com CMake {#cmake-dependencies}

<!--
Build CMake dependencies as position-independent static archives with
Emscripten and store the install tree under the extension source directory.
Build the dependency before the helper links the extension: the helper mounts
`--source` read-only and removes its container after each build, so anything
built inside a helper run is lost.
-->

Use o Emscripten para compilar as dependências do CMake como bibliotecas estáticas com código independente de posição. Salve a árvore de instalação no diretório de origem da extensão. Compile a dependência antes da vinculação da extensão. A ferramenta monta `--source` somente para leitura e remove o contêiner após cada compilação. Por isso, os arquivos gerados dentro do contêiner se perdem.

<!--
To build the dependency inside the helper image, run these steps from the
extension directory. Only the helper creates that image, so on a clean Docker
setup, first run the helper once. It builds the image before it compiles the
extension, so this first run is expected to fail on the missing dependency, but
the image remains. Skip this run if the image already exists. The image tag
names the PHP version, here `8.4`:
-->

Para compilar a dependência na imagem da ferramenta, siga estas etapas no diretório da extensão. Em uma instalação nova do Docker, execute a ferramenta uma vez para criar a imagem. Ela cria a imagem antes de compilar a extensão. É normal que essa primeira execução falhe pela falta da dependência, mas a imagem permanece disponível. Pule esta etapa se a imagem já existir. A tag da imagem identifica a versão do PHP, neste caso `8.4`.

```bash
npx @php-wasm/compile-extension \
	--source . \
	--name my_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/libfoo/install/include" \
	--extra-ldflags "/build/vendor/libfoo/install/lib/libfoo.a"
```

<!--
Next, build the dependency in that image. Start it with a shell entrypoint and
mount the extension directory read-write, so the install tree stays on the
host:
-->

Agora compile a dependência nessa imagem. Use um shell como ponto de entrada e monte o diretório da extensão com permissão de leitura e gravação para manter a árvore de instalação no host.

```bash
docker run --rm \
	--entrypoint bash \
	-v "$PWD:/src" \
	playground-php-wasm:compile-extension-php8-4-jspi \
	-lc '
		set -euo pipefail
		source /root/emsdk/emsdk_env.sh
		cd /src
		owner=$(stat -c %u:%g /src)
		trap "chown -R -h $owner vendor/libfoo" EXIT
		emcmake cmake \
			-S vendor/libfoo \
			-B vendor/libfoo/build \
			-DCMAKE_BUILD_TYPE=Release \
			-DCMAKE_INSTALL_PREFIX="$PWD/vendor/libfoo/install" \
			-DCMAKE_POSITION_INDEPENDENT_CODE=ON \
			-DBUILD_SHARED_LIBS=OFF
		emmake cmake --build vendor/libfoo/build --target install
	'
```

<!--
The container runs as root, so when the shell exits, even after a failed build,
the `trap` gives the build output the same owner as the mounted extension
directory. Finally, run the same helper command again. It now finds the
dependency and builds the extension.
-->

O contêiner é executado como root. Quando o shell termina, mesmo se a compilação falhar, o `trap` atribui aos arquivos gerados o mesmo proprietário do diretório montado. Execute novamente o comando da ferramenta. Agora ela encontra a dependência e compila a extensão.

<!--
With a local Emscripten 4.0.19 install, you do not need to build the
dependency inside the helper image: source its `emsdk_env.sh`, run only the
`emcmake` and `emmake` commands from the extension directory, then run the
helper command once.
-->

Se o Emscripten 4.0.19 estiver instalado localmente, você pode compilar fora da imagem. Carregue o `emsdk_env.sh` com `source`, execute apenas `emcmake` e `emmake` no diretório da extensão e execute o comando da ferramenta uma vez.

<!--
## Makefile dependencies
-->

## Dependências com Makefile {#makefile-dependencies}

<!--
Force Makefile dependencies to use Emscripten tools and compile with `-fPIC`,
so the objects can be linked into a side module. Follow the same steps as for
CMake. First, if the helper image does not exist yet, run the helper once to
create it. This run is expected to fail on the missing dependency:
-->

Force o uso das ferramentas do Emscripten e compile com `-fPIC` para vincular os objetos a um módulo secundário. Siga as mesmas etapas do CMake. Se a imagem ainda não existir, execute a ferramenta uma vez para criá-la. É normal que essa execução falhe pela falta da dependência.

```bash
npx @php-wasm/compile-extension \
	--source . \
	--name my_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/libfoo/install/include" \
	--extra-ldflags "/build/vendor/libfoo/install/lib/libfoo.a"
```

<!--
Next, build the dependency in the image:
-->

Em seguida, compile a dependência na imagem.

```bash
docker run --rm \
	--entrypoint bash \
	-v "$PWD:/src" \
	playground-php-wasm:compile-extension-php8-4-jspi \
	-lc '
		set -euo pipefail
		source /root/emsdk/emsdk_env.sh
		cd /src
		owner=$(stat -c %u:%g /src)
		trap "chown -R -h $owner vendor/libfoo" EXIT
		emmake make -C vendor/libfoo \
			CC=emcc \
			CXX=em++ \
			AR=emar \
			RANLIB=emranlib \
			CFLAGS=-fPIC \
			CXXFLAGS=-fPIC \
			PREFIX="$PWD/vendor/libfoo/install" \
			install
	'
```

<!--
Values passed on the `make` command line replace the ones the Makefile sets.
If the dependency's Makefile puts include paths or defines in `CFLAGS` or
`CXXFLAGS`, add them to these values next to `-fPIC`.
-->

Os valores passados na linha de comando do `make` substituem os definidos no Makefile. Se o Makefile da dependência incluir caminhos de cabeçalhos ou definições em `CFLAGS` ou `CXXFLAGS`, adicione-os aos valores ao lado de `-fPIC`.

<!--
Finally, run the same helper command again. With a local Emscripten install,
source its `emsdk_env.sh` instead and run only the `emmake make` command from
the extension directory, then run the helper command once.
-->

Por fim, execute novamente o mesmo comando da ferramenta. Se o Emscripten estiver instalado localmente, carregue o `emsdk_env.sh` com `source`, execute apenas `emmake make` no diretório da extensão e execute o comando da ferramenta uma vez.

<!--
The final PHP extension still needs a `phpize` build recipe. If the extension
itself is CMake-only or Makefile-only, add a thin `config.m4` wrapper that
builds the PHP extension and treats the CMake or Make output as dependency
code.
-->

A extensão PHP final ainda precisa de uma receita de build `phpize`. Se a própria extensão
só tem CMake ou só tem Makefile, adicione um `config.m4` simples como wrapper, que
compila a extensão PHP e trata a saída do CMake ou do Make como código de
dependência.

<!-- ## Rust build systems -->

## Sistemas de build do Rust {#rust-build-systems}

<!--
The helper image does not include a Rust toolchain. Build Rust static libraries
outside the helper container, then link them with `--extra-ldflags`.
-->

A imagem da ferramenta não inclui as ferramentas do Rust. Compile as bibliotecas estáticas do Rust fora do contêiner e vincule-as com `--extra-ldflags`.

<!--
The helper image includes a host `php` CLI because `ext-php-rs` and similar
build systems often shell out to `php` for version detection. The host CLI is
only for build scripts. The compiled extension must still link against the
PHP.wasm headers and side-module ABI.
-->

A imagem da ferramenta inclui uma CLI `php` nativa, porque o `ext-php-rs` e sistemas de build
parecidos costumam chamar o `php` no shell para detectar a versão. Essa CLI nativa serve
só para os scripts de build. A extensão compilada ainda precisa ser vinculada aos headers do
PHP.wasm e à ABI de side module.

<!--
Rust extensions that use `bindgen` need the same target, sysroot, and Zend
defines as PHP.wasm. The helper exports `BINDGEN_EXTRA_CLANG_ARGS` with:
-->

Extensões em Rust que usam o `bindgen` precisam do mesmo alvo, do mesmo sysroot e dos mesmos defines
do Zend que o PHP.wasm. A ferramenta exporta `BINDGEN_EXTRA_CLANG_ARGS` com:

```bash
--target=wasm32-unknown-emscripten \
--sysroot=$EMSDK_SYSROOT \
-DZEND_ENABLE_ZVAL_LONG64 \
-D__x86_64__
```

<!--
Set the same value before running `cargo`. `EMSDK_SYSROOT` is defined only
inside the helper container. On the host, source your local Emscripten's
`emsdk_env.sh` and derive it from that install:
-->

Defina o mesmo valor antes de executar `cargo`. A variável `EMSDK_SYSROOT` só é definida dentro do contêiner da ferramenta. No host, carregue o `emsdk_env.sh` do Emscripten local com `source` e defina a variável com base nessa instalação.

```bash
export EMSDK_SYSROOT="$EMSDK/upstream/emscripten/cache/sysroot"
export BINDGEN_EXTRA_CLANG_ARGS="--target=wasm32-unknown-emscripten --sysroot=$EMSDK_SYSROOT -DZEND_ENABLE_ZVAL_LONG64 -D__x86_64__"
```

<!--
Rust `cc-rs` build scripts also need position-independent objects for side
module linking. The helper exports target-specific compiler variables including
`CFLAGS_wasm32_unknown_emscripten=-fPIC` and
`CXXFLAGS_wasm32_unknown_emscripten=-fPIC`. Set the same variables when you
build the Rust archive. Without `-fPIC`, the final link can fail with an error
like:
-->

Os scripts de compilação `cc-rs` do Rust também precisam de objetos independentes de posição para vincular módulos secundários. A ferramenta exporta variáveis do compilador específicas do destino, incluindo `CFLAGS_wasm32_unknown_emscripten=-fPIC` e `CXXFLAGS_wasm32_unknown_emscripten=-fPIC`. Defina as mesmas variáveis ao compilar a biblioteca Rust. Sem `-fPIC`, a vinculação final pode falhar com um erro como este.

```text
R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol ...; recompile with -fPIC
```

<!--
Rust's precompiled `std` for `wasm32-unknown-emscripten` is built with
unwinding support. That imports a `__cpp_exception` WebAssembly tag that
PHP.wasm does not export. Build Rust static libraries with `panic=abort` and a
nightly rebuilt standard library:
-->

A `std` pré-compilada do Rust para `wasm32-unknown-emscripten` é compilada com
suporte a unwinding. Isso importa uma tag WebAssembly `__cpp_exception` que o
PHP.wasm não exporta. Compile as bibliotecas estáticas do Rust com `panic=abort` e uma
biblioteca padrão recompilada no nightly:

```bash
RUSTFLAGS="-C panic=abort" cargo +nightly build \
	--release \
	--target wasm32-unknown-emscripten \
	-Zbuild-std=std,panic_abort
```

<!--
Link the resulting `lib*.a` with `--extra-ldflags`.
-->

Vincule o `lib*.a` resultante com `--extra-ldflags`.

<!-- ### PHP version support for `ext-php-rs` -->

### Versões do PHP suportadas pelo `ext-php-rs` {#php-version-support-for-ext-php-rs}

<!--
`ext-php-rs` `0.15` depends on PHP 8 Zend APIs and does not compile against
PHP `7.4` headers. Rust extensions built on top of `ext-php-rs` `0.15` should
restrict the PHP matrix to `8.0` through `8.5`. The bindings are specific to
one PHP version, so build a separate archive for each version, as described
below, and run the helper once per version with that version's archive. Give
each run its own `--out` directory, because each run writes its own
`manifest.json`:
-->

O `ext-php-rs` `0.15` depende das APIs Zend do PHP 8 e não compila com os cabeçalhos do PHP `7.4`. Restrinja a matriz das extensões Rust que usam essa versão às versões do PHP de `8.0` a `8.5`. Como as vinculações são específicas de cada versão do PHP, compile uma biblioteca para cada versão e execute a ferramenta uma vez por versão com a biblioteca correspondente. Use um diretório `--out` diferente em cada execução, pois cada uma grava seu próprio `manifest.json`.

```bash
for php in 8.0 8.1 8.2 8.3 8.4 8.5; do
	npx @php-wasm/compile-extension \
		--source ./my-rust-extension \
		--name my_rust_extension \
		--php-versions "$php" \
		--out "./dist/php$php" \
		--extra-ldflags "/build/target/php$php/wasm32-unknown-emscripten/release/libmy_rust_extension.a"
done
```

<!--
This example assumes each archive was built into `target/php<version>`, for
example with `CARGO_TARGET_DIR`. The target directory only keeps the archives
apart and does not choose the PHP version. On Unix, `ext-php-rs` `0.15` reads
the PHP API version from the `php` executable named by `PHP` and the header
paths from the `php-config` named by `PHP_CONFIG`, so set both for the matching
PHP version in each build.
-->

O exemplo pressupõe que cada biblioteca tenha sido compilada em `target/php<version>`, por exemplo, com `CARGO_TARGET_DIR`. Esse diretório apenas separa os arquivos. Ele não seleciona a versão do PHP. No Unix, o `ext-php-rs` `0.15` lê a versão da API do PHP a partir do executável `php` indicado por `PHP` e os caminhos dos cabeçalhos a partir do `php-config` indicado por `PHP_CONFIG`. Defina ambas as variáveis para a versão correspondente em cada compilação.

<!--
The helper itself still supports PHP `7.4`. The limitation is in the Rust
binding layer, not in the WebAssembly side-module ABI. Hand-written Rust
extensions that bind Zend directly through `bindgen` can target PHP `7.4` if
the C ABI shim does the same.
-->

A ferramenta em si continua suportando o PHP `7.4`. A limitação está na camada de bindings
do Rust, não na ABI de side module do WebAssembly. Extensões em Rust escritas à mão que fazem
bindings diretos com o Zend pelo `bindgen` podem ter o PHP `7.4` como alvo, se
o shim da ABI do C fizer o mesmo.

<!--
`ext-php-rs` also generates bindings for one PHP version at a time. When you
build the same Rust crate for several PHP versions, rebuild the staticlib for
each PHP version with that version's Zend API number visible to the build
script, and link the matching archive into each `--php-versions` lane.
-->

O `ext-php-rs` também gera bindings para uma versão do PHP por vez. Ao compilar
o mesmo crate Rust para várias versões do PHP, recompile a staticlib para
cada versão do PHP com o número da API do Zend dessa versão visível para o script
de build, e vincule o arquivo correspondente em cada versão de `--php-versions`.

<!-- ## Troubleshooting -->

## Solução de problemas {#troubleshooting}

`configure: error: ... not found`

<!--
The dependency headers or libraries are not visible inside the container. Use
paths under `/build` for files copied from `--source`, or
`/php-wasm-compile/<dependency>/<mode>/dist/root/lib` for Playground-built
dependencies.
-->

Os headers ou as bibliotecas da dependência não estão visíveis dentro do contêiner. Use
caminhos em `/build` para os arquivos copiados de `--source`, ou
`/php-wasm-compile/<dependency>/<mode>/dist/root/lib` para as dependências compiladas
pelo Playground.

<!--
`undefined symbol` when loading the extension
-->

`undefined symbol` ao carregar a extensão

<!--
The extension references a function that is not exported by the PHP main module
or was not linked from a WebAssembly dependency archive. Add the dependency
archive to `--extra-ldflags`, or rebuild the main PHP.wasm runtime if the
symbol must come from PHP core.
-->

A extensão faz referência a uma função que não é exportada pelo módulo principal do PHP
ou que não foi vinculada a partir do arquivo de uma dependência WebAssembly. Adicione o arquivo
da dependência ao `--extra-ldflags`, ou recompile o runtime principal do PHP.wasm se o
símbolo precisa vir do núcleo do PHP.

<!--
`WebAssembly.LinkError` or startup crashes
-->

`WebAssembly.LinkError` ou falhas na inicialização

<!--
Check that the extension loads in a JSPI runtime. The custom extension helper
does not build Asyncify artifacts.
-->

Confira se a extensão é carregada em um runtime JSPI. A ferramenta de extensões personalizadas
não compila artefatos Asyncify.

<!--
`wasm-ld: unknown file type` or `file not recognized`
-->

`wasm-ld: unknown file type` ou `file not recognized`

<!--
One of the linked libraries is a native host library. Rebuild that dependency
with Emscripten and link the resulting `.a` file.
-->

Uma das bibliotecas vinculadas é uma biblioteca nativa do sistema. Recompile essa dependência
com o Emscripten e vincule o arquivo `.a` resultante.

`R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol`

<!--
A C or C++ object in a static archive was not compiled as position-independent
code. Rebuild it with `-fPIC`, or make sure Rust `cc-rs` sees
`CFLAGS_wasm32_unknown_emscripten=-fPIC`.
-->

Um objeto C ou C++ em um arquivo estático não foi compilado como código independente
de posição. Recompile-o com `-fPIC` ou garanta que o `cc-rs` do Rust enxergue
`CFLAGS_wasm32_unknown_emscripten=-fPIC`.

<!--
`__cpp_exception` is undefined when loading a Rust extension
-->

`__cpp_exception` indefinido ao carregar uma extensão em Rust

<!--
The Rust archive was built against an unwinding `std`. Rebuild it with
`RUSTFLAGS="-C panic=abort"` and
`cargo +nightly build -Zbuild-std=std,panic_abort`.
-->

O arquivo Rust foi compilado com uma `std` que usa unwinding. Recompile-o com
`RUSTFLAGS="-C panic=abort"` e
`cargo +nightly build -Zbuild-std=std,panic_abort`.

<!--
`bad export type for 'stdin'` or another C runtime global
-->

`bad export type for 'stdin'` ou outra variável global do runtime do C

<!--
The side module pulled in a dependency object that expects a mutable C runtime
global the main PHP.wasm module does not export. Rebuild the dependency with
the unused feature disabled, link a smaller archive that excludes that object,
or move the dependency into the main PHP.wasm build so the global is provided
by the runtime.
-->

O side module trouxe um objeto de dependência que espera uma variável global mutável do runtime do C
que o módulo principal do PHP.wasm não exporta. Recompile a dependência com
o recurso não usado desativado, vincule um arquivo menor que não inclua esse objeto
ou mova a dependência para o build principal do PHP.wasm, para que a variável global seja fornecida
pelo runtime.

<!--
`phpize` cannot find headers
-->

`phpize` não encontra os headers

<!--
The helper image builds and installs a minimal matching PHP source tree before
running `phpize`. If an extension includes headers from optional PHP
extensions, copy or generate those headers in the Docker layer or include them
in the extension source.
-->

A imagem da ferramenta compila e instala uma árvore mínima de código-fonte do PHP correspondente antes
de rodar o `phpize`. Se uma extensão inclui headers de extensões PHP opcionais,
copie ou gere esses headers na camada do Docker ou inclua-os
no código-fonte da extensão.
