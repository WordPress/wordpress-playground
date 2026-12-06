---
title: ウェブ インスタンス
slug: /web-instance
description: playground.wordpress.netのウェブインターフェースに関する詳細ガイド。Dock、永続化（persistence）、設定、サイトツールについて解説します。
---

# WordPress Playground ウェブ インスタンス

<!--
# WordPress Playground web instance
-->

[https://playground.wordpress.net/](https://playground.wordpress.net/) は、サーバーなしでブラウザ上で WordPress を実行します。ページを開くと Playground が立ち上がり、WordPress サイトが表示されます。また、サイト関連のツールは **Dock** にまとめられています。

<!--
[https://playground.wordpress.net/](https://playground.wordpress.net/) runs
WordPress in your browser without a server. The page opens a Playground, shows
the WordPress site, and keeps the site tools in the **Dock**.
-->

![The Playground web instance with the Dock visible at the bottom of the page](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-overview.webp)

<!--
![The Playground web instance with the Dock visible at the bottom of the page](/img/dock/dock-overview.webp)
-->

Dock には、アドレスフィールド、保存状態、レイアウト制御機能、そして Playground を作成・保存・確認・書き出しするための各宛先が用意されています。

<!--
The Dock has an address field, a save status, layout controls, and destinations for creating, storing, inspecting, and exporting Playgrounds.
-->

## Playground をカスタマイズする

<!--
## Customize Playground
-->

Dock には、以下の宛先が含まれています:

<!--
The Dock includes these destinations:
-->

- **新規作成**: Blueprint ギャラリー、公開されている Blueprint の URL、新規 Blueprint、プルリクエストのプレビュー、GitHub リポジトリ、またはインポートした `.zip` ファイルから開始できます。
- **Playground**: 最近使用した Playground や保存済みの Playground を切り替えることができます。
- **Blueprint**: 現在の Blueprint の表示、編集、エクスポート、実行が可能です。
- **サイト設定**: WordPress のバージョン、PHP のバージョン、言語、ネットワーク設定、マルチサイトの設定を行えます。
- **データベース**: SQLite データベースの確認やダウンロード、データベースツールの利用が可能です。
- **ファイル**: WordPress のファイルシステム内のファイルを閲覧・編集できます。
- **ログ**: PHP のエラー、警告、通知を確認できます。
- **エクスポート**: `.zip` ファイルのダウンロード、元のセットアップ用リンクのコピー、あるいは選択したファイルを GitHub のプルリクエストとしてエクスポートできます。

<!--
- **New**: Start from the Blueprint gallery, a public Blueprint URL, a new
  Blueprint, a pull request preview, a GitHub repository, or an imported `.zip`
  file.
- **Playgrounds**: Switch between recent and saved Playgrounds.
- **Blueprint**: View, edit, export, and run the current Blueprint.
- **Site Settings**: Configure WordPress version, PHP version, language,
  networking, and multisite.
- **Database**: Inspect or download the SQLite database and open database tools.
- **Files**: Browse and edit files in the WordPress filesystem.
- **Logs**: Inspect PHP errors, warnings, and notices.
- **Export**: Download a `.zip`, copy the original setup link, or export selected
  files to a GitHub pull request.
-->

## WordPress 内を移動する

<!--
## Navigate inside WordPress
-->

Dock のアドレス欄を使用して、現在の WordPress サイト内のパスを開くことができます。
例えば、ダッシュボードを開くには `/wp-admin/` と入力し、プラグイン画面を開くには `/wp-admin/plugins.php` と入力します。**ページを更新**を選択すると、現在の WordPress パスが再読み込みされます。

<!--
Use the Dock address field to open a path inside the current WordPress site.
For example, enter `/wp-admin/` to open the dashboard or
`/wp-admin/plugins.php` to open the Plugins screen. **Refresh page** reloads
the current WordPress path.
-->

また、[クエリパラメータ API](/developers/apis/query-api/) を使用して、WordPress のバージョン、PHP のバージョン、プラグイン、テーマ、あるいは Blueprint といった特定の構成で Playground を起動することも可能です。

<!--
You can also use the [Query Params API](/developers/apis/query-api/) to open Playground with a specific setup, such as a WordPress version, PHP version, plugin, theme, or Blueprint.
-->

## 保存状況を理解する

<!--
## Understand the save status
-->

アドレス欄の横にあるステータスは、現在の Playground がどのように保存されているかを示しています。

<!--
The status next to the address field tells you how the current Playground is stored:
-->

- **自動保存 (Autosaved)**: Playground がブラウザ内に保存されている状態です。**あなたの Playground (Your Playgrounds)** から復元できます。直近の自動保存データは最大5つまで保持されます。
- **保存済み (Saved)**: Playground がブラウザのストレージに永続的に保存されているか、ローカルディレクトリに保存されている状態です。
- **未保存 (Unsaved)**: Playground が保存されていない状態です。一時的な Playground（`?storage=temp` を含む）は、タブを閉じたりページを更新したりすると失われます。

<!--
- **Autosaved** means the Playground is stored in this browser and can be recovered from **Your Playgrounds**. Playground keeps up to five recent autosaves.
- **Saved** means the Playground was stored permanently in browser storage or saved to a local directory.
- **Unsaved** means the Playground has not been saved. Temporary Playgrounds, including `?storage=temp`, are lost when the tab is closed or refreshed.
-->

**自動保存済み( Autosaved )**または**未保存( Unsaved )**をクリックして、**永続的に保存( Store permanently )**を開きます。

<!--
Click **Autosaved** or **Unsaved** to open **Store permanently**.
-->

![The Store permanently pane with browser storage selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/store-permanently-browser.webp)

<!--
![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)
-->

永続的に保存機能を使用すると、自動保存された Playground をブラウザストレージに保持できるため、自動保存の整理プロセスによって削除されることはなくなります。また、File System Access API に対応したブラウザでは、Playground をローカルディレクトリに保存することも可能です。

<!--
Store permanently can keep an autosaved Playground in browser storage so autosave pruning no longer removes it. In browsers that support the File System Access API, it can also save the Playground to a local directory.
-->

ブラウザストレージは、あくまでブラウザに属するものです。ストレージの逼迫やプライバシー設定の状況によっては、ブラウザによって保存データが削除される可能性があります。持ち運び可能なバックアップが必要な場合は、ZIP 形式でエクスポートしてください。

<!--
Browser storage still belongs to the browser. The browser may remove stored data when storage pressure or privacy settings require it. Export a ZIP when you need a portable backup.
-->

## Playground を始める

<!--
## Start a Playground
-->

Dock から**New**をクリックして、**New Playground**を開きます。このパネルには、**Blueprint gallery**、**From a URL**、**Write a Blueprint**、**Preview a PR**、**From GitHub**、および**Import zip**が含まれています。

<!--
Open **New Playground** from the Dock by clicking **New**. The pane contains
**Blueprint gallery**, **From a URL**, **Write a Blueprint**, **Preview a PR**,
**From GitHub**, and **Import zip**.
-->

![The New Playground pane with the Blueprint gallery selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

<!--
![The New Playground pane with the Blueprint gallery selected](/img/dock/dock-new-playground.webp)
-->

Blueprint ギャラリーには**Vanilla WordPress**があり、これを選択するとクリーンな WordPress 環境が構築されます。**From a URL**では、公開されている Blueprint の URL から環境を開くことができます。**Write a Blueprint**を選択すると、新しい Blueprint を作成するためのエディタが開きます。**Import zip**では、Playground からエクスポートした ZIP ファイルを読み込んで環境を復元できます。

<!--
The Blueprint gallery starts with **Vanilla WordPress**, which creates a clean
WordPress install. **From a URL** opens a public Blueprint URL. **Write a
Blueprint** opens an editor for a new Blueprint. **Import zip** restores a ZIP
exported from Playground.
-->

![The New Playground pane with Import zip selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground-import-zip.webp)

<!--
![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)
-->

## 最近の Playground および保存済み Playground に戻る

<!--
## Return to recent and saved Playgrounds
-->

Dock から**Playgrounds**をクリックして、**Your Playgrounds**を開きます。ここには、現在作業中の Playground、最近の自動保存データ、および永続的に保存した Playground が一覧表示されます。

<!--
Open **Your Playgrounds** from the Dock by clicking **Playgrounds**. It lists the current Playground, recent autosaves, and Playgrounds you saved permanently.
-->

![The Your Playgrounds pane with the current Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)

<!--
![The Your Playgrounds pane with the current Playground](/img/dock/your-playgrounds.webp)
-->

自動保存された Playground は、復元ポイントとして機能します。Playground には、直近の自動保存データが最大5つまで保持されます。**永続的に保存( Store permanently )**機能を使用すると、そのうちの1つを保存済みの Playground として残すことができます。

<!--
Autosaved Playgrounds are recovery points. Playground retains up to five recent
autosaves. Use **Store permanently** to keep one as a saved Playground.
-->

## サイト設定を変更する

<!--
## Change site settings
-->

ランタイムや WordPress のセットアップに関するオプションを変更するには、**サイト設定**を開いてください。

<!--
Open **Site Settings** to change runtime and WordPress setup options.
-->

![The Site Settings pane](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-site-settings.webp)

<!--
![The Site Settings pane](/img/dock/dock-site-settings.webp)
-->

PHP のバージョンやネットワーク設定は、既存の保存済み Playground に適用可能です。一方、WordPress のバージョン、言語、マルチサイト設定は WordPress のインストール環境そのものを変更するため、これらを変更するには新しい Playground が必要となります。

<!--
PHP version and networking can be applied to an existing stored Playground. WordPress version, language, and multisite change the WordPress installation itself, so they require a fresh Playground.
-->

編集済みの Blueprint を実行すると、保存済みおよび自動保存された Playground は保持されます。一方、一時的な Playground は破棄されます。これは、新たな実行がまっさらな状態から開始されるためです。

<!--
Running an edited Blueprint keeps stored and autosaved Playgrounds. It discards a temporary Playground because the new run starts from a fresh setup.
-->

## 現在の Blueprint を確認する

<!--
## Inspect the current Blueprint
-->

**Blueprint**を開いて、現在の Playground の Blueprint を表示・編集します。

<!--
Open **Blueprint** to view and edit the Blueprint for the current Playground.
-->

![The Blueprint editor pane](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-current-blueprint.webp)

<!--
![The Blueprint editor pane](/img/dock/dock-current-blueprint.webp)
-->

エディタでは、編集した Blueprint を新しい Playground で実行できます。保存済みまたは自動保存された Playground の場合、元の Playground は引き続き**Your Playgrounds**から利用可能です。

<!--
The editor can run the edited Blueprint in a new Playground. For a stored or autosaved Playground, the original Playground remains available in **Your Playgrounds**.
-->

## ファイル、データベース、ログを調査する

<!--
## Inspect files, database, and logs
-->

**ファイル**を開いて、現在の Playground のファイルを閲覧・編集します。

<!--
Open **Files** to browse and edit the current Playground files.
-->

![The Files pane with a WordPress file selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/files.webp)

<!--
![The Files pane with a WordPress file selected](/img/dock/files.webp)
-->

データベースツールを使用したり、SQLite データベースをダウンロードしたりするには、**データベース**を開いてください。

<!--
Open **Database** to use database tools or download the SQLite database.
-->

![The Database pane](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/database.webp)

<!--
![The Database pane](/img/dock/database.webp)
-->

PHP のエラー、警告、通知を確認するには、**ログ**を開いてください。

<!--
Open **Logs** to inspect PHP errors, warnings, and notices.
-->

![The PHP error log pane](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/logs.webp)

<!--
![The PHP error log pane](/img/dock/logs.webp)
-->

## エクスポートして共有する {#playground-options-menu}

<!--
## Export and share {#playground-options-menu}
-->

**エクスポート**を開いて、現在の Playground をダウンロードまたは共有します。

<!--
Open **Export** to download or share the current Playground.
-->

![The Export pane](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-export-playground.webp)

<!--
![The Export pane](/img/dock/dock-export-playground.webp)
-->

**.zipとしてダウンロード**を選択すると、現在のファイル、データベース、プラグイン、テーマ、アップロード済みデータ、および編集内容が書き出されます。この ZIP ファイルは、後から**新規 → ZIPをインポート**機能を使って復元できます。

<!--
**Download as .zip** exports the current files, database, plugins, themes, uploads, and edits. The ZIP can be restored later with **New → Import zip**.
-->

**元のセットアップのリンクをコピー**は、初期のセットアップ状態のみを再現するリンクをコピーします。Playground の開始後に行われた編集内容は含まれません。

<!--
**Copy original setup link** copies a link that recreates only the original
setup. It does not include edits made after the Playground started.
-->

**GitHub へエクスポート**機能を使用すると、現在の Playground から選択したファイルを含めたプルリクエストを作成できます。

<!--
**Export to GitHub** can create a pull request with selected files from the current Playground.
-->

## Dock のレイアウトを変更する

<!--
## Change the Dock layout
-->

Dock は、フローティングパネルまたは全幅のバーとして表示できます。レイアウトを切り替えるには、**全幅**を使用します。

<!--
The Dock can be shown as a floating panel or full-width bar. Use **Full width** to switch layouts.
-->

| フローティング                                                                                                                                                        | 全幅                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ![The default floating Dock](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-overview.webp) | ![The full-width Dock layout](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-full-width.webp) |

<!--
| Floating                                                   | Full width                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| ![The default floating Dock](/img/dock/dock-overview.webp) | ![The full-width Dock layout](/img/dock/dock-full-width.webp) |
-->

**ツールを非表示**を使用して Dock をアドレスフィールドのサイズまで折りたたみ、その状態を保存します。
**ツールを表示**を使用して、ツール行を再び開きます。

<!--
Use **Hide tools** to collapse the Dock to its address field and save status.
Use **Show tools** to reopen the tool row.
-->

![The Playground with Dock tools hidden](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-hidden-tools.webp)

<!--
![The Playground with Dock tools hidden](/img/dock/dock-hidden-tools.webp)
-->

デスクトップ上のフローティング Dock はドラッグして移動できます。左右の端を越えるまでドラッグすると、コーナーランチャーの形に折りたたまれます。そのランチャーをクリックすれば、Dock を元の状態に戻せます。

<!--
You can drag the floating Dock on desktop. Drag it past the left or right edge
to fold it into a corner launcher, then click the launcher to restore the Dock.
-->

![The Dock folded into the corner launcher](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-corner-launcher.webp)

<!--
![The Dock folded into the corner launcher](/img/dock/dock-corner-launcher.webp)
-->

画面幅が狭い場合、Dock は全幅のモバイルレイアウトになります。

<!--
On narrow screens, the Dock uses a full-width mobile layout.
-->

![The Dock on a mobile viewport](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-mobile.webp)

<!--
![The Dock on a mobile viewport](/img/dock/dock-mobile.webp)
-->

<div class="callout callout-warning">

https://playground.wordpress.net のサイトはコミュニティを支援するためのものですが、アクセスが大幅に増加した場合に、今後も正常に動作し続けるという保証はありません。

一定の可用性が必要な場合は、[独自の WordPress Playground をホストする](/developers/architecture/host-your-own-playground)ことを検討してください。

</div>

<!--
<div class="callout callout-warning">

The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly.

If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground).

</div>
-->
