---
title: Web Örneği
slug: /web-instance
description: Dock, kalıcılık, ayarlar ve site araçlarını kapsayan playground.wordpress.net web arayüzü için ayrıntılı rehber.
---

# WordPress Playground web örneği

<!--
# WordPress Playground web instance
-->

[https://playground.wordpress.net/](https://playground.wordpress.net/) adresi, bir sunucuya ihtiyaç duymadan WordPress'i tarayıcınızda çalıştırır. Sayfa bir Playground açar, WordPress sitesini gösterir ve site araçlarını **Dock** içinde toplar.

![The Playground web instance with the Dock visible at the bottom of the page](/img/dock/dock-overview.webp)

Dock; adres alanını, kayıt durumunu, düzen denetimlerini ve Playground oluşturma, saklama, inceleme ve dışa aktarma hedeflerini barındırır.

<!--
[https://playground.wordpress.net/](https://playground.wordpress.net/) runs
WordPress in your browser without a server. The page opens a Playground, shows
the WordPress site, and keeps the site tools in the **Dock**.

![The Playground web instance with the Dock visible at the bottom of the page](/img/dock/dock-overview.webp)

The Dock has an address field, a save status, layout controls, and destinations for creating, storing, inspecting, and exporting Playgrounds.
-->

## Playground'u özelleştirin {#customize-playground}

<!--
## Customize Playground
-->

Dock şu bölümleri içerir:

- **New**: Blueprint galerisinden, herkese açık bir Blueprint URL'sinden, yeni bir Blueprint'ten, bir pull request önizlemesinden, bir GitHub deposundan veya içe aktarılan bir `.zip` dosyasından başlayın.
- **Playgrounds**: Son kullanılan ve kaydedilen Playground örnekleri arasında geçiş yapın.
- **Blueprint**: Geçerli Blueprint'i görüntüleyin, düzenleyin, dışa aktarın ve çalıştırın.
- **Site Settings**: WordPress sürümü, PHP sürümü, dil, ağ erişimi ve çoklu site (multisite) seçeneklerini yapılandırın.
- **Database**: SQLite veritabanını inceleyin veya indirin ve veritabanı araçlarını açın.
- **Files**: WordPress dosya sistemindeki dosyaları gezin ve düzenleyin.
- **Logs**: PHP hatalarını, uyarılarını ve bildirimlerini inceleyin.
- **Export**: `.zip` dosyası indirin, ilk kurulum bağlantısını kopyalayın veya seçili dosyaları bir GitHub pull request'ine aktarın.

<!--
The Dock includes these destinations:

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

## WordPress içinde gezinin {#navigate-inside-wordpress}

<!--
## Navigate inside WordPress
-->

Geçerli WordPress sitesi içinde bir yolu açmak için Dock adres alanını kullanın. Örneğin yönetim panelini açmak için `/wp-admin/`, Eklentiler ekranını açmak için `/wp-admin/plugins.php` yazın. **Refresh page**, geçerli WordPress yolunu yeniden yükler.

Playground'u belirli bir WordPress sürümü, PHP sürümü, eklenti, tema veya Blueprint gibi özel bir kurulumla açmak için [Query Params API](/developers/apis/query-api/) de kullanabilirsiniz.

<!--
Use the Dock address field to open a path inside the current WordPress site.
For example, enter `/wp-admin/` to open the dashboard or
`/wp-admin/plugins.php` to open the Plugins screen. **Refresh page** reloads
the current WordPress path.

You can also use the [Query Params API](/developers/apis/query-api/) to open Playground with a specific setup, such as a WordPress version, PHP version, plugin, theme, or Blueprint.
-->

## Kayıt durumunu anlayın {#understand-the-save-status}

<!--
## Understand the save status
-->

Adres alanının yanındaki durum göstergesi, geçerli Playground'un nasıl saklandığını gösterir:

- **Autosaved**, Playground'un bu tarayıcıda saklandığını ve **Your Playgrounds** üzerinden kurtarılabileceğini gösterir. Playground en fazla son beş otomatik kaydı tutar.
- **Saved**, Playground'un tarayıcı depolama alanında kalıcı olarak saklandığını veya yerel bir dizine kaydedildiğini gösterir.
- **Unsaved**, Playground'un kaydedilmediğini gösterir. `?storage=temp` ile açılanlar dahil geçici Playground örnekleri, sekme kapatıldığında veya yenilendiğinde kaybolur.

**Store permanently** panelini açmak için **Autosaved** veya **Unsaved** durumuna tıklayın.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

Store permanently, otomatik kaydedilen bir Playground'u tarayıcı depolama alanında saklayarak eski otomatik kayıtlar temizlenirken silinmesini önler. File System Access API'sini destekleyen tarayıcılarda Playground'u yerel bir dizine kaydetmenize de olanak tanır.

Tarayıcı depolama alanı yine de tarayıcıya aittir. Depolama alanı daraldığında veya gizlilik ayarları gerektirdiğinde tarayıcı saklanan verileri silebilir. Taşınabilir bir yedek gerektiğinde ZIP olarak dışa aktarın.

<!--
The status next to the address field tells you how the current Playground is stored:

- **Autosaved** means the Playground is stored in this browser and can be recovered from **Your Playgrounds**. Playground keeps up to five recent autosaves.
- **Saved** means the Playground was stored permanently in browser storage or saved to a local directory.
- **Unsaved** means the Playground has not been saved. Temporary Playgrounds, including `?storage=temp`, are lost when the tab is closed or refreshed.

Click **Autosaved** or **Unsaved** to open **Store permanently**.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

Store permanently can keep an autosaved Playground in browser storage so autosave pruning no longer removes it. In browsers that support the File System Access API, it can also save the Playground to a local directory.

Browser storage still belongs to the browser. The browser may remove stored data when storage pressure or privacy settings require it. Export a ZIP when you need a portable backup.
-->

## Bir Playground başlatın {#start-a-playground}

<!--
## Start a Playground
-->

Dock üzerinden **New** seçeneğine tıklayarak **New Playground** panelini açın. Bu panelde **Blueprint gallery**, **From a URL**, **Write a Blueprint**, **Preview a PR**, **From GitHub** ve **Import zip** seçenekleri yer alır.

![The New Playground pane with the Blueprint gallery selected](/img/dock/dock-new-playground.webp)

Blueprint galerisi, temiz bir WordPress kurulumu oluşturan **Vanilla WordPress** ile başlar. **From a URL**, herkese açık bir Blueprint URL'si açar. **Write a Blueprint**, yeni bir Blueprint için düzenleyiciyi açar. **Import zip**, Playground'dan dışa aktarılan bir ZIP dosyasını geri yükler.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)

<!--
Open **New Playground** from the Dock by clicking **New**. The pane contains
**Blueprint gallery**, **From a URL**, **Write a Blueprint**, **Preview a PR**,
**From GitHub**, and **Import zip**.

![The New Playground pane with the Blueprint gallery selected](/img/dock/dock-new-playground.webp)

The Blueprint gallery starts with **Vanilla WordPress**, which creates a clean
WordPress install. **From a URL** opens a public Blueprint URL. **Write a
Blueprint** opens an editor for a new Blueprint. **Import zip** restores a ZIP
exported from Playground.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)
-->

## Son kullanılan ve kaydedilen Playground'lara dönün {#return-to-recent-and-saved-playgrounds}

<!--
## Return to recent and saved Playgrounds
-->

Dock üzerinden **Playgrounds** seçeneğine tıklayarak **Your Playgrounds** panelini açın. Bu panelde geçerli Playground, son otomatik kayıtlar ve kalıcı olarak kaydettiğiniz Playground örnekleri listelenir.

![The Your Playgrounds pane with the current Playground](/img/dock/your-playgrounds.webp)

Otomatik kaydedilen Playground'lar kurtarma noktaları olarak işlev görür. Playground en fazla son beş otomatik kaydı saklar. Bunlardan birini kalıcı kayıt olarak korumak için **Store permanently** seçeneğini kullanın.

<!--
Open **Your Playgrounds** from the Dock by clicking **Playgrounds**. It lists the current Playground, recent autosaves, and Playgrounds you saved permanently.

![The Your Playgrounds pane with the current Playground](/img/dock/your-playgrounds.webp)

Autosaved Playgrounds are recovery points. Playground retains up to five recent
autosaves. Use **Store permanently** to keep one as a saved Playground.
-->

## Site ayarlarını değiştirin {#change-site-settings}

<!--
## Change site settings
-->

Çalışma zamanı ve WordPress kurulum seçeneklerini değiştirmek için **Site Settings** panelini açın.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

PHP sürümü ve ağ erişimi mevcut kayıtlı bir Playground'a uygulanabilir. WordPress sürümü, dil ve çoklu site ayarları WordPress kurulumunun kendisini değiştirdiği için yeni bir Playground gerektirir.

[`language` URL parametresi](/developers/apis/query-api#language), web sitesinde ilgili yerel ayar için bir çeviri kataloğu bulunduğunda Playground arayüzünü de çevirir.

Düzenlenmiş bir Blueprint çalıştırmak, kayıtlı ve otomatik kaydedilmiş Playground'ları korur. Geçici bir Playground ise yeni çalıştırma temiz bir kurulumla başladığı için silinir.

<!--
Open **Site Settings** to change runtime and WordPress setup options.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

PHP version and networking can be applied to an existing stored Playground. WordPress version, language, and multisite change the WordPress installation itself, so they require a fresh Playground.

The [`language` URL parameter](/developers/apis/query-api#language) also translates the Playground interface when the website has a catalog for that locale.

Running an edited Blueprint keeps stored and autosaved Playgrounds. It discards a temporary Playground because the new run starts from a fresh setup.
-->

## Geçerli Blueprint'i inceleyin {#inspect-the-current-blueprint}

<!--
## Inspect the current Blueprint
-->

Geçerli Playground'un Blueprint dosyasını görüntülemek ve düzenlemek için **Blueprint** panelini açın.

![The Blueprint editor pane](/img/dock/dock-current-blueprint.webp)

Düzenleyici, değiştirilmiş Blueprint'i yeni bir Playground içinde çalıştırabilir. Kayıtlı veya otomatik kaydedilmiş bir Playground söz konusu olduğunda, özgün Playground **Your Playgrounds** altında erişilebilir kalır.

<!--
Open **Blueprint** to view and edit the Blueprint for the current Playground.

![The Blueprint editor pane](/img/dock/dock-current-blueprint.webp)

The editor can run the edited Blueprint in a new Playground. For a stored or autosaved Playground, the original Playground remains available in **Your Playgrounds**.
-->

## Dosyaları, veritabanını ve günlükleri inceleyin {#inspect-files-database-and-logs}

<!--
## Inspect files, database, and logs
-->

Geçerli Playground dosyalarına göz atmak ve bunları düzenlemek için **Files** panelini açın.

![The Files pane with a WordPress file selected](/img/dock/files.webp)

Veritabanı araçlarını kullanmak veya SQLite veritabanını indirmek için **Database** panelini açın.

![The Database pane](/img/dock/database.webp)

PHP hatalarını, uyarılarını ve bildirimlerini incelemek için **Logs** panelini açın.

![The PHP error log pane](/img/dock/logs.webp)

<!--
Open **Files** to browse and edit the current Playground files.

![The Files pane with a WordPress file selected](/img/dock/files.webp)

Open **Database** to use database tools or download the SQLite database.

![The Database pane](/img/dock/database.webp)

Open **Logs** to inspect PHP errors, warnings, and notices.

![The PHP error log pane](/img/dock/logs.webp)
-->

## Dışa aktarın ve paylaşın {#playground-options-menu}

<!--
## Export and share {#playground-options-menu}
-->

Geçerli Playground'u indirmek veya paylaşmak için **Export** panelini açın.

![The Export pane](/img/dock/dock-export-playground.webp)

**Download as .zip** mevcut dosyaları, veritabanını, eklentileri, temaları, yüklemeleri ve düzenlemeleri dışa aktarır. Bu ZIP daha sonra **New → Import zip** yoluyla geri yüklenebilir.

**Copy original setup link** yalnızca ilk kurulumu yeniden oluşturan bir bağlantı kopyalar. Playground başlatıldıktan sonra yapılan düzenlemeleri içermez.

**Export to GitHub**, geçerli Playground'daki seçili dosyalarla bir pull request oluşturabilir.

<!--
Open **Export** to download or share the current Playground.

![The Export pane](/img/dock/dock-export-playground.webp)

**Download as .zip** exports the current files, database, plugins, themes, uploads, and edits. The ZIP can be restored later with **New → Import zip**.

**Copy original setup link** copies a link that recreates only the original
setup. It does not include edits made after the Playground started.

**Export to GitHub** can create a pull request with selected files from the current Playground.
-->

## Dock düzenini değiştirin {#change-the-dock-layout}

<!--
## Change the Dock layout
-->

Dock, yüzen bir panel veya tam genişlikte bir çubuk olarak gösterilebilir. Düzenler arasında geçiş yapmak için **Full width** seçeneğini kullanın.

| Yüzen (Floating)                                           | Tam genişlik (Full width)                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| ![The default floating Dock](/img/dock/dock-overview.webp) | ![The full-width Dock layout](/img/dock/dock-full-width.webp) |

Dock'u yalnızca adres alanı ve kayıt durumuna daraltmak için **Hide tools** seçeneğini kullanın. Araç satırını yeniden açmak için **Show tools** seçeneğine tıklayın.

![The Playground with Dock tools hidden](/img/dock/dock-hidden-tools.webp)

Masaüstünde yüzen Dock'u sürükleyerek taşıyabilirsiniz. Sol veya sağ kenarın dışına sürüklediğinizde köşe başlatıcısına katlanır; Dock'u geri getirmek için başlatıcıya tıklayın.

![The Dock folded into the corner launcher](/img/dock/dock-corner-launcher.webp)

Dar ekranlarda Dock, tam genişlikte mobil düzeni kullanır.

![The Dock on a mobile viewport](/img/dock/dock-mobile.webp)

<!--
The Dock can be shown as a floating panel or full-width bar. Use **Full width** to switch layouts.

| Floating                                                   | Full width                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| ![The default floating Dock](/img/dock/dock-overview.webp) | ![The full-width Dock layout](/img/dock/dock-full-width.webp) |

Use **Hide tools** to collapse the Dock to its address field and save status.
Use **Show tools** to reopen the tool row.

![The Playground with Dock tools hidden](/img/dock/dock-hidden-tools.webp)

You can drag the floating Dock on desktop. Drag it past the left or right edge
to fold it into a corner launcher, then click the launcher to restore the Dock.

![The Dock folded into the corner launcher](/img/dock/dock-corner-launcher.webp)

On narrow screens, the Dock uses a full-width mobile layout.

![The Dock on a mobile viewport](/img/dock/dock-mobile.webp)
-->

<div class="callout callout-warning">

https://playground.wordpress.net sitesi topluluğu desteklemek amacıyla sunulmaktadır, ancak trafik önemli ölçüde arttığında çalışmaya devam edeceğinin garantisi yoktur.

Kesintisiz erişilebilirliğe ihtiyacınız varsa [kendi WordPress Playground örneğinizi barındırmalısınız](/developers/architecture/host-your-own-playground).

</div>

<!--
<div class="callout callout-warning">

The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly.

If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground).

</div>
-->
