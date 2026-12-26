---
title: Hızlı Başlangıç Kılavuzu
slug: /quick-start-guide
description: Playground'a başlamak için 5 dakikalık rehber. Eklentileri test etmeyi, temaları denemeyi ve farklı WordPress/PHP sürümlerini kullanmayı öğrenin.
---

# 5 dakikada WordPress Playground'u kullanmaya başlayın

<!--
# Start using WordPress Playground in 5 minutes
-->

WordPress Playground aşağıdaki işlemlerin her birinde size yardımcı olabilir:

<!--
WordPress Playground can help you with any of the following:
-->

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

Bu sayfa her bir adımda size yol gösterecektir. Görsel olarak öğrenmeyi tercih ediyorsanız aşağıdaki videoyu izleyebilirsiniz. Videodaki bazı arayüz detayları Dock öncesine aittir; güncel arayüz için aşağıdaki yazılı adımları takip edin.

<!--
This page will guide you through each of these. Oh, and if you're a visual learner – here's a video. Some interface details in the video predate the Dock; follow the written steps below for the current UI.
-->

<iframe width="752" height="423.2" title="Getting started with WordPress Playground" src="https://video.wordpress.com/v/3UBIXJ9S?autoPlay=false&amp;height=1080&amp;width=1920&amp;fill=true" class="editor-media-modal-detail__preview is-video" allowFullScreen></iframe>

## Yeni bir WordPress sitesi başlatın {#start-a-new-wordpress-site}

<!--
## Start a new WordPress site
-->

Tarayıcınızda WordPress'i başlatmak için [playground.wordpress.net üzerindeki resmi demoyu](https://playground.wordpress.net/) açın.

Sayfalar oluşturabilir, eklenti yükleyebilir, tema kurabilir, içerik içe aktarabilir ve standart bir WordPress sitesinde yapabileceğiniz çoğu işlemi gerçekleştirebilirsiniz.

Tarayıcı depolama alanı kullanılabilir olduğunda yeni Playground örnekleri otomatik olarak kaydedilir. Dock üzerindeki **Your Playgrounds** bölümünde son beş otomatik kayda ulaşabilirsiniz. Sayfa yenilendiğinde silinen geçici bir siteye ihtiyacınız varsa Playground'u `?storage=temp` parametresiyle açın.

<!--
Open the [official demo on playground.wordpress.net](https://playground.wordpress.net/) to start WordPress in your browser.

You can create pages, upload plugins, install themes, import content, and do most things you would do on a regular WordPress site.

When browser storage is available, new Playgrounds are autosaved. You can find
up to five recent autosaves in **Your Playgrounds** from the Dock. If you need a
site that is discarded on refresh, open Playground with `?storage=temp`.
-->

<div class="callout callout-info">

**WordPress Playground gizlidir**

Playground tamamen tarayıcınızda yerel olarak çalışır. **Export to GitHub** gibi bir eylem seçmediğiniz sürece sitenizi hiçbir yere yüklemez. İşiniz bittiğinde Playground'u kalıcı olarak saklayabilir, ZIP olarak dışa aktarabilir veya **New Playground** üzerinden sıfırdan başlayabilirsiniz.

</div>

<!--
<div class="callout callout-info">

**WordPress Playground is private**

The Playground runs locally in your browser. It does not upload your site
unless you choose an action such as **Export to GitHub**. Once you're finished,
you can store the Playground permanently, export it as a ZIP, or start over
from **New Playground**.

</div>
-->

## Bir blok, tema veya eklenti deneyin {#try-a-block-a-theme-or-a-plugin}

<!--
## Try a block, a theme, or a plugin
-->

İstediğiniz herhangi bir eklentiyi veya temayı [/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/) üzerinden yükleyebilirsiniz.

Birkaç tıklamadan tasarruf etmek için URL'ye `plugin` veya `theme` parametresi ekleyerek WordPress eklenti dizinindeki eklenti ve temaları önceden kurulmuş şekilde açabilirsiniz. Örneğin `coblocks` eklentisini kurmak için şu URL'yi kullanabilirsiniz:

https://playground.wordpress.net/?plugin=coblocks

Veya `pendant` temasını önceden kurmak için şu URL'yi kullanabilirsiniz:

https://playground.wordpress.net/?theme=pendant

Birden fazla tema ve eklenti kurmak isterseniz `theme` veya `plugin` parametrelerini tekrarlayabilirsiniz:

https://playground.wordpress.net/?theme=pendant&theme=acai

Bu parametreleri birlikte kullanabilir ve birden fazla eklenti ekleyebilirsiniz:

https://playground.wordpress.net/?plugin=coblocks&plugin=friends&theme=pendant

Bu özelliğe [Query API](/developers/apis/query-api/) adı verilir; daha fazla bilgi için [buraya](/developers/apis/query-api/) göz atabilirsiniz.

<!--
You can upload any plugin or theme you want in [/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/).

To save a few clicks, you can preinstall plugins or themes from the WordPress plugin directory by adding a `plugin` or `theme` parameter to the URL. For example, to install the coblocks plugin, you can use this URL:

https://playground.wordpress.net/?plugin=coblocks

Or this URL to preinstall the `pendant` theme:

https://playground.wordpress.net/?theme=pendant

In case you would like to install multiple themes and plugins, it is possible to repeat the `theme` or `plugin` parameters:

https://playground.wordpress.net/?theme=pendant&theme=acai

You can also mix and match these parameters and even add multiple plugins:

https://playground.wordpress.net/?plugin=coblocks&plugin=friends&theme=pendant

This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/).
-->

## Playground'u tarayıcı depolama alanında saklayın {#store-a-playground-in-browser-storage}

<!--
## Store a Playground in browser storage
-->

**Store permanently** panelini açmak için Dock üzerindeki **Autosaved** veya **Unsaved** durumuna tıklayın, **Save in browser storage** seçeneğini işaretleyin ve **Save** düğmesine tıklayın.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

Tarayıcıda kaydedilen Playground, **Your Playgrounds** altında görünür. Otomatik kayıtlar da burada listelenir, ancak Playground en fazla son beş otomatik kaydı tutar. Bir Playground'u otomatik kayıt döngüsünün ötesinde korumak istediğinizde kalıcı olarak saklayın.

Tarayıcı depolama alanı yine de tarayıcıya bağlıdır. Taşıyabileceğiniz, arşivleyebileceğiniz veya daha sonra geri yükleyebileceğiniz bir dosya gerektiğinde ZIP olarak dışa aktarın.

<!--
Click the **Autosaved** or **Unsaved** status in the Dock to open **Store
permanently**, choose **Save in browser storage**, and click **Save**.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

A saved browser Playground appears in **Your Playgrounds**. Autosaves also
appear there, but Playground keeps up to five recent autosaves. Store a
Playground permanently when you want to keep it beyond the autosave lifecycle.

Browser storage still belongs to the browser. Export a ZIP when you need a file you can move, archive, or restore later.
-->

## Taşınabilir bir ZIP dışa aktarın {#export-a-portable-zip}

<!--
## Export a portable ZIP
-->

Dock üzerinden **Export** bölümünü açın ve **Download as .zip** seçeneğini kullanın.

![The Export pane with ZIP, setup link, and GitHub options](/img/dock/dock-export-playground.webp)

Dışa aktarılan dosya mevcut dosyaları, veritabanını, eklentileri, temaları, yüklemeleri ve yaptığınız düzenlemeleri içerir. Bu dosyayı Playground içinde geri yükleyebilir veya PHP ve SQLite destekleyen bir sunucuda barındırabilirsiniz.

SQLite veritabanı `wp-content/database/` dizininde yer alır. Bu dizinde `db-path.php` dosyası bulunuyorsa, ilgili dosya rastgele adlandırılmış bir alt dizindeki veritabanı yolunu döndürür. Daha eski siteler `wp-content/database/.ht.sqlite` dosyasını kullanır. Bir siteyi kopyalarken `database` dizininin tamamını bir arada tutun. Nokta ile başlayan dosyalar çoğu işletim sisteminde varsayılan olarak gizlidir; bu nedenle dosya yöneticinizde gizli dosyaları gösterme seçeneğini etkinleştirmeniz gerekebilir.

<!--
Open **Export** from the Dock and use **Download as .zip**.

![The Export pane with ZIP, setup link, and GitHub options](/img/dock/dock-export-playground.webp)

The exported file contains the current files, database, plugins, themes, uploads, and edits. You can restore it in Playground or host it on a server that supports PHP and SQLite.

The SQLite database is included in `wp-content/database/`. When this directory contains `db-path.php`, that file returns the database path inside a randomized subdirectory. Older sites use `wp-content/database/.ht.sqlite`. Keep the whole `database` directory together when copying a site. Files starting with a dot are hidden by default on most operating systems, so you may need to enable hidden files in your file manager.
-->

## Bir ZIP dosyasını geri yükleyin {#restore-a-zip}

<!--
## Restore a ZIP
-->

Dock üzerinden **New Playground** bölümünü açın, **Import zip** seçeneğini seçin ve ZIP dosyasını belirleyin.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)

Bu işlem, ZIP dosyasındaki dosyaları ve veritabanını yeni bir Playground örneğine geri yükler.

<!--
Open **New Playground** from the Dock, choose **Import zip**, and select the ZIP file.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)

This restores the files and database from the ZIP into a new Playground.
-->

## Belirli bir WordPress veya PHP sürümü kullanın {#use-a-specific-wordpress-or-php-version}

<!--
## Use a specific WordPress or PHP version
-->

WordPress, PHP, dil, çoklu site (multisite) ve ağ seçeneklerini belirlemek için Dock üzerinden **Site Settings** bölümünü açın.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

<!--
Open **Site Settings** from the Dock to choose WordPress, PHP, language, multisite, and networking options.

![The Site Settings pane](/img/dock/dock-site-settings.webp)
-->

<div class="callout callout-info">

**Eklentinizi veya temanızı test edin**

Çok sayıda WordPress ve PHP sürümüyle uyumluluk testi yapmak her zaman zahmetli olmuştur. WordPress Playground bu süreci son derece kolaylaştırır; bundan mutlaka yararlanın!

</div>

<!--
<div class="callout callout-info">

**Test your plugin or theme**

Compatibility testing with so many WordPress and PHP versions was always a pain. WordPress Playground makes this process effortless – use it to your advantage!

</div>
-->

Playground'u istediğiniz sürümler yüklü şekilde doğrudan açmak için `wp` ve `php` [sorgu parametrelerini](/developers/apis/query-api) de kullanabilirsiniz:

- https://playground.wordpress.net/?wp=6.5
- https://playground.wordpress.net/?php=8.3
- https://playground.wordpress.net/?php=8.2&wp=6.2
- https://playground.wordpress.net/?php=next

Bu özelliğe [Query API](/developers/apis/query-api/) adı verilir; daha fazla bilgi için [buraya](/developers/apis/query-api/) göz atabilirsiniz.

`php-src` geliştirme dalından derlenen bir sonraki PHP sürümünü önizlemek için `php=next` kullanın. Örneğin [PHP 8.6 özellik önizlemesi](https://playground.wordpress.net/php-8-6.html) sayfasına göz atabilirsiniz.

Demolar için içerik hazırlama hakkında daha fazla bilgi almak üzere [demonuz için içerik sağlama kılavuzunu](/guides/providing-content-for-your-demo) inceleyin.

<!--
You can also use the `wp` and `php` [query parameters](/developers/apis/query-api) to open Playground with the right versions already loaded:

- https://playground.wordpress.net/?wp=6.5
- https://playground.wordpress.net/?php=8.3
- https://playground.wordpress.net/?php=8.2&wp=6.2
- https://playground.wordpress.net/?php=next

This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/).

Use `php=next` to preview the next PHP version built from the php-src development branch. For example, see the [PHP 8.6 feature preview](https://playground.wordpress.net/php-8-6.html).

To learn more about preparing content for demos, see the [providing content for your demo guide](/guides/providing-content-for-your-demo).
-->

<div class="callout callout-info">

**Yalnızca ana sürümler**

`wp=6.2` veya `php=8.1` gibi ana sürümleri belirtebilirsiniz; bu durumda o serideki en güncel sürüm yüklenir. Ancak daha eski ara sürümleri isteyemezsiniz; bu nedenle `wp=6.1.2` veya `php=7.4.9` çalışmaz. `latest` ve `next` gibi genel takma adlar bu kuralın istisnasıdır.

</div>

<!--
<div class="callout callout-info">

**Major versions only**

You can specify major versions like `wp=6.2` or `php=8.1` and expect the most recent release in that line. You cannot, however, request older minor versions so neither `wp=6.1.2` nor `php=7.4.9` will work. Generic aliases like `latest` and `next` are exceptions.

</div>
-->

## Bir WXR dosyası içe aktarın {#import-a-wxr-file}

<!--
## Import a WXR file
-->

[/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/import.php) üzerinden bir WXR dosyası yükleyerek WordPress dışa aktarma dosyasını içe aktarabilirsiniz.

Ayrıca [JSON Blueprints](/blueprints) de kullanabilirsiniz. Daha fazla bilgi için [Blueprints'e başlangıç](/blueprints/getting-started) bölümüne bakın.

Bu işlem bir Playground ZIP dosyasını geri yüklemekten farklıdır. WXR dosyası, WordPress içeriğini mevcut bir siteye aktarır. Playground ZIP dosyası ise dosyaları ve veritabanını yeni bir Playground örneğine geri yükler.

<!--
You can import a WordPress export file by uploading a WXR file in [/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/import.php).

You can also use [JSON Blueprints](/blueprints). See [getting started with Blueprints](/blueprints/getting-started) to learn more.

This is different from restoring a Playground ZIP. A WXR file imports WordPress content into an existing site. A Playground ZIP restores files and the database into a new Playground.
-->

## WordPress Playground ile uygulamalar geliştirin {#build-apps-with-wordpress-playground}

<!--
## Build apps with WordPress Playground
-->

WordPress Playground programlanabilirdir; yani [WordPress uygulamaları geliştirebilir](https://developer.wordpress.org/playground/developers/build-an-app/), eklenti demoları kurabilir ve hatta onu kurulum gerektirmeyen bir [yerel geliştirme ortamı](/developers/local-development/) olarak kullanabilirsiniz.

WordPress Playground ile geliştirme hakkında daha fazla bilgi edinmek için [geliştirme hızlı başlangıç](https://developer.wordpress.org/playground/developers/build-an-app/) bölümüne göz atın.

<!--
WordPress Playground is programmable, which means you can [build WordPress apps](https://developer.wordpress.org/playground/developers/build-an-app/), set up plugin demos, and even use it as a zero-setup [local development environment](/developers/local-development/).

To learn more about developing with WordPress Playground, check out the [development quick start](https://developer.wordpress.org/playground/developers/build-an-app/) section.
-->
