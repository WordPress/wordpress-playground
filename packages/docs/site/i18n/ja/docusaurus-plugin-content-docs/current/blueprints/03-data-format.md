---
sidebar_position: 1
title: ブループリントデータ形式
slug: /blueprints/data-format
---

# ブループリントデータ形式

<!--
# Blueprint data format
-->

ブループリント JSON ファイルには、Playground インスタンスを定義するために使用する様々なプロパティを含めることができます。最も重要なプロパティについては以下で詳しく説明します。

<!--
A Blueprint JSON file can have many different properties that will be used to define your Playground instance. The most important properties are detailed below.
-->

以下に、それらの多くを使用する例を示します。

<!--
Here's an example that uses many of them:
-->

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	},
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		}
	]
}} />

## JSON スキーマ

<!--
## JSON schema
-->

JSON ファイルの記述は面倒で、間違いやすいものです。Playground では、エディタで自動補完と検証を利用できる[JSON スキーマ](https://playground.wordpress.net/blueprint-schema.json)ファイルを提供しています。`$schema`プロパティを以下のように設定するだけです。

<!--
JSON files can be tedious to write and easy to get wrong. To help with that, Playground provides a [JSON schema](https://playground.wordpress.net/blueprint-schema.json) file that you can use to get auto-completion and validation in your editor. Just set the `$schema` property to the following:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

## ランディングページ

<!--
## Landing page
-->

`landingPage` プロパティは、ブループリント実行後に Playground にどの URL へ移動するかを指定します。これは特にテーマやプラグインのデモを作成する際に便利なツールです。多くの場合、サイトエディタで Playground を起動したり、投稿エディタで特定の投稿を開いたりする必要があるでしょう。必ず相対パスを使用してください。

<!--
The `landingPage` property tells Playground which URL to navigate to after the Blueprint has been run. This is a great tool, especially when creating theme or plugin demos. Often, you will want to start Playground in the Site Editor or have a specific post open in the Post Editor. Make sure you use a relative path.
-->

```json
{
	"landingPage": "/wp-admin/site-editor.php"
}
```

## 推奨バージョン

<!--
## Preferred versions
-->

`preferredVersions` を指定する場合は、`php` と `wp` の両方が必要です。

<!--
If you set `preferredVersions`, include both `php` and `wp`.
-->

- `php` には `8.3` のようにパッチ番号を含まない PHP バージョンを指定します。サポート対象の最新版には `latest` を使用します。ブラウザーでは `next` で PHP の開発版を試せます。
- `wp` には `6.7` のような WordPress バージョンを指定します。最新の安定版には `latest`、最新のベータ版またはリリース候補版には `beta`、開発版には `trunk` (別名 `nightly`) を使用します。
    - WordPress のベータ版もリリース候補版も提供されていない場合、`beta` を指定すると CLI は起動できません。代わりに `latest` または `trunk` を使用してください。
    - ブラウザで WordPress なしで PHP を実行するには、インラインの Blueprint v1 で `wp` を `false` に設定します。ブラウザは v1 バンドル内のこの設定を無視します。
    - PHP のみを実行する場合は、`installPlugin` や `siteOptions` など、WordPress を必要とするステップやプロパティを削除してください。上の例では、`login` ステップを削除しないとコンパイルに失敗します。

<!--
- Set `php` to a version string without a patch number, such as `7.4` or `8.3`. Use `latest` for the latest supported version or, in the browser, `next` to preview the PHP development build.
- Set `wp` to a WordPress version such as `6.7`, `latest` for the latest stable release, `beta` for the latest beta or release candidate, or `trunk` (also called `nightly`) for the development build.
    - If WordPress offers no beta or release candidate, the CLI can’t start with `beta`. Use `latest` or `trunk` instead.
    - In the browser, set `wp` to `false` in an inline Blueprint v1 to run PHP without WordPress. The browser ignores this setting in v1 bundles.
    - In PHP-only mode, remove steps and properties that require WordPress, such as `installPlugin` and `siteOptions`. The example above won’t compile until you remove the `login` step.
-->

```json
{
	"preferredVersions": {
		"php": "8.0",
		"wp": "6.5"
	}
}
```

## 特徴

<!--
## Features
-->

`features` プロパティを使用して、Playground インスタンスの特定の機能をオンまたはオフにすることができます。このプロパティには以下のプロパティが含まれます。

<!--
You can use the `features` property to turn on or off certain features of the Playground instance. It can contain the following properties:
-->

- `networking`: デフォルトは `true` です。Playground のネットワークサポートを有効または無効にします。有効にすると、[`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) などの WordPress 関数は、実際には `fetch()` を使用して HTTP リクエストを送信します。無効にすると、代わりに即座に失敗します。ユーザーがプラグインやテーマをインストールできるようにするには、このプロパティを有効にする必要があります。
- ブラウザで PHP の国際化拡張モジュールを読み込むには、`intl` を `true` に設定します。デフォルトは `false` です。`intl` が有効な場合、PHP `next` も、PHP `5.2` などのレガシー版も起動できません。
    - Blueprint v1 で `intl` を `false` に設定しても、CLI はデフォルトで `intl` を有効にします。Blueprint で PHP `5.2` を指定した場合は、CLI でも `--php 5.2` を指定してください。省略すると、CLI はデフォルトの PHP バージョンに合わせて拡張モジュールを選択するため、PHP `5.2` を起動できません。

<!--
-   `networking`: Defaults to `true`. Enables or disables the networking support for Playground. If enabled, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) and similar WordPress functions will actually use `fetch()` to make HTTP requests. If disabled, they will immediately fail instead. You will need this property enabled if you want the user to be able to install plugins or themes.
- In the browser, set `intl` to `true` to load PHP’s internationalization extension. It defaults to `false`. PHP `next` and legacy PHP versions such as `5.2` can’t start with `intl` enabled.
    - The CLI enables `intl` by default, even if a v1 Blueprint sets it to `false`. If the Blueprint specifies PHP `5.2`, also pass `--php 5.2`. Otherwise, the CLI selects extensions for its default PHP version and PHP `5.2` fails to start.
-->

```json
{
	"features": {
		"networking": false,
		"intl": true
	}
}
```

## 追加ライブラリ

<!--
## Extra libraries
-->

Playground インスタンスに追加のライブラリをプリロードできます。以下のライブラリがサポートされています。

<!--
You can preload extra libraries into the Playground instance. The following libraries are supported:
-->

- `wp-cli`: Playground の WP-CLI サポートを有効にします。これを含めると、起動時に WP-CLI がインストールされます。含めない場合、JS API を使用して WP-CLI コマンドを実行しようとするとエラーメッセージが表示されます。ブループリントに `wp-cli` ステップが含まれている場合、WP-CLI はデフォルトでインストールされます。

<!--
-   `wp-cli`: Enables WP-CLI support for Playground. If included, WP-CLI will be installed during boot. If not included, you will get an error message when trying to run WP-CLI commands using the JS API. WP-CLI will be installed by default if the blueprint contains any `wp-cli` steps.
-->

```json
{
	"extraLibraries": ["wp-cli"]
}
```

## 手順

<!--
## Steps
-->

おそらく最も強力なプロパティである `steps` を使うと、Playground インスタンスにプリインストールされたテーマ、プラグイン、デモコンテンツなどを設定できます。次の例では、専用のユーザー名とパスワードでユーザーをログインさせ、Gutenberg プラグインをインストールして有効化します。[steps の詳細](/blueprints/steps)

<!--
Arguably the most powerful property, `steps` allows you to configure the Playground instance with preinstalled themes, plugins, demo content, and more. The following example logs the user in with a dedicated username and password. It then installs and activates the Gutenberg plugin. [Learn more about steps](/blueprints/steps).
-->

```json
{
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "gutenberg"
			}
		}
	]
}
```
