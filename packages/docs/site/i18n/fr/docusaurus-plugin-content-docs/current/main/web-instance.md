---
title: Instance web
slug: /web-instance
description: Guide de l’interface web de WordPress Playground, du Dock à l’enregistrement, aux réglages et aux outils du site.
---

<!--
# WordPress Playground web instance

[https://playground.wordpress.net/](https://playground.wordpress.net/) runs
WordPress in your browser without a server. The page opens a Playground, shows
the WordPress site, and keeps the site tools in the **Dock**.

![The Playground web instance with the Dock visible at the bottom of the page](/img/dock/dock-overview.webp)

The Dock has an address field, a save status, layout controls, and destinations for creating, storing, inspecting, and exporting Playgrounds.
-->

# Instance web de WordPress Playground

[https://playground.wordpress.net/](https://playground.wordpress.net/) exécute WordPress dans votre navigateur sans serveur. La page ouvre un Playground, affiche le site WordPress et regroupe les outils du site dans le **Dock**.

![L’instance web de Playground avec le Dock visible en bas de la page](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-overview.webp)

Le Dock comprend un champ d’adresse, un indicateur d’enregistrement, des commandes de disposition et des outils pour créer, enregistrer, inspecter et exporter des Playgrounds.

<!--
## Customize Playground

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

## Personnaliser Playground

Le Dock donne accès aux outils suivants.

- **New** permet de partir de la galerie de Blueprints, d’une URL publique de Blueprint, d’un nouveau Blueprint, d’un aperçu de pull request, d’un dépôt GitHub ou d’un fichier `.zip` importé.
- **Playgrounds** permet de passer d’un Playground récent ou enregistré à un autre.
- **Blueprint** permet de consulter, modifier, exporter et exécuter le Blueprint actuel.
- **Site Settings** permet de choisir les versions de WordPress et de PHP, la langue et les paramètres de réseau et de multisite.
- **Database** permet de consulter ou de télécharger la base de données SQLite et d’ouvrir les outils de gestion de la base.
- **Files** permet de parcourir et de modifier les fichiers WordPress.
- **Logs** permet de consulter les erreurs, avertissements et notifications de PHP.
- **Export** permet de télécharger un fichier `.zip`, de copier le lien vers la configuration initiale ou d’exporter les fichiers sélectionnés dans une pull request GitHub.

<!--
## Navigate inside WordPress

Use the Dock address field to open a path inside the current WordPress site.
For example, enter `/wp-admin/` to open the dashboard or
`/wp-admin/plugins.php` to open the Plugins screen. **Refresh page** reloads
the current WordPress path.

You can also use the [Query Params API](/developers/apis/query-api/) to open Playground with a specific setup, such as a WordPress version, PHP version, plugin, theme, or Blueprint.
-->

## Naviguer dans WordPress

Utilisez le champ d’adresse du Dock pour ouvrir une page du site WordPress actuel. Par exemple, saisissez `/wp-admin/` pour ouvrir le tableau de bord ou `/wp-admin/plugins.php` pour ouvrir l’écran des extensions. Le bouton **Refresh page** recharge la page WordPress en cours.

Vous pouvez aussi utiliser l’[API de requête](/developers/apis/query-api/) pour ouvrir Playground avec une configuration précise, par exemple une version de WordPress ou de PHP, une extension, un thème ou un Blueprint.

<!--
## Understand the save status

The status next to the address field tells you how the current Playground is stored:

- **Autosaved** means the Playground is stored in this browser and can be recovered from **Your Playgrounds**. Playground keeps up to five recent autosaves.
- **Saved** means the Playground was stored permanently in browser storage or saved to a local directory.
- **Unsaved** means the Playground has not been saved. Temporary Playgrounds, including `?storage=temp`, are lost when the tab is closed or refreshed.

Click **Autosaved** or **Unsaved** to open **Store permanently**.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

Store permanently can keep an autosaved Playground in browser storage so autosave pruning no longer removes it. In browsers that support the File System Access API, it can also save the Playground to a local directory.

Browser storage still belongs to the browser. The browser may remove stored data when storage pressure or privacy settings require it. Export a ZIP when you need a portable backup.
-->

## Comprendre l’état de l’enregistrement

L’indicateur à côté du champ d’adresse montre comment le Playground actuel est enregistré.

- **Autosaved** signifie que le Playground est enregistré dans ce navigateur et que vous pouvez le retrouver dans **Your Playgrounds**. Playground conserve jusqu’à cinq enregistrements automatiques récents.
- **Saved** signifie que le Playground est enregistré de façon permanente dans le navigateur ou dans un dossier local.
- **Unsaved** signifie que le Playground n’a pas été enregistré. Les Playgrounds temporaires, y compris ceux créés avec `?storage=temp`, disparaissent à l’actualisation ou à la fermeture de l’onglet.

Cliquez sur **Autosaved** ou **Unsaved** pour ouvrir **Store permanently**.

![Le panneau Store permanently avec l’enregistrement dans le navigateur sélectionné](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/store-permanently-browser.webp)

**Store permanently** permet de conserver un Playground enregistré automatiquement dans le navigateur. Il reste alors disponible quand Playground supprime les anciens enregistrements automatiques. Dans les navigateurs qui prennent en charge la File System Access API, vous pouvez aussi l’enregistrer dans un dossier local.

Le navigateur gère son propre espace de stockage. Il peut effacer les données par manque d’espace ou en fonction des réglages de confidentialité. Exportez un ZIP si vous avez besoin d’une sauvegarde portable.

<!--
## Start a Playground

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

## Démarrer un Playground

Cliquez sur **New** dans le Dock pour ouvrir **New Playground**. Ce panneau propose **Blueprint gallery**, **From a URL**, **Write a Blueprint**, **Preview a PR**, **From GitHub** et **Import zip**.

![Le panneau New Playground dans le Dock avec la galerie de Blueprints sélectionnée](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

La galerie de Blueprints commence par **Vanilla WordPress**, qui crée une installation vierge de WordPress. **From a URL** ouvre un Blueprint public. **Write a Blueprint** ouvre l’éditeur pour créer un Blueprint. **Import zip** restaure un fichier ZIP exporté depuis Playground.

![Le panneau New Playground dans le Dock avec l’importation ZIP sélectionnée](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground-import-zip.webp)

<!--
## Return to recent and saved Playgrounds

Open **Your Playgrounds** from the Dock by clicking **Playgrounds**. It lists the current Playground, recent autosaves, and Playgrounds you saved permanently.

![The Your Playgrounds pane with the current Playground](/img/dock/your-playgrounds.webp)

Autosaved Playgrounds are recovery points. Playground retains up to five recent
autosaves. Use **Store permanently** to keep one as a saved Playground.
-->

## Revenir aux Playgrounds récents et enregistrés

Cliquez sur **Playgrounds** dans le Dock pour ouvrir **Your Playgrounds**. Ce panneau liste le Playground actuel, les enregistrements automatiques récents et les Playgrounds enregistrés de façon permanente.

![Le panneau Your Playgrounds affiche les Playgrounds récents et enregistrés](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)

Les enregistrements automatiques servent de points de récupération. Playground en conserve jusqu’à cinq. Utilisez **Store permanently** pour conserver l’un d’eux de façon permanente.

<!--
## Change site settings

Open **Site Settings** to change runtime and WordPress setup options.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

PHP version and networking can be applied to an existing stored Playground. WordPress version, language, and multisite change the WordPress installation itself, so they require a fresh Playground.

The [`language` URL parameter](/developers/apis/query-api#language) also translates the Playground interface when the website has a catalog for that locale.

Running an edited Blueprint keeps stored and autosaved Playgrounds. It discards a temporary Playground because the new run starts from a fresh setup.
-->

## Modifier les réglages du site

Ouvrez **Site Settings** pour modifier les options d’exécution et de configuration de WordPress.

![Le panneau Site Settings](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-site-settings.webp)

Vous pouvez appliquer une nouvelle version de PHP et modifier les paramètres réseau sur un Playground déjà enregistré. La version de WordPress, la langue et le mode multisite modifient l’installation WordPress et nécessitent la création d’un Playground.

Le [paramètre d’URL `language`](/developers/apis/query-api#language) traduit aussi l’interface de Playground lorsque le site dispose d’un catalogue pour la langue choisie.

Lorsque vous exécutez un Blueprint modifié, les Playgrounds enregistrés et ceux enregistrés automatiquement restent disponibles. Un Playground temporaire disparaît, car la nouvelle exécution part d’une nouvelle configuration.

<!--
## Inspect the current Blueprint

Open **Blueprint** to view and edit the Blueprint for the current Playground.

![The Blueprint editor pane](/img/dock/dock-current-blueprint.webp)

The editor can run the edited Blueprint in a new Playground. For a stored or autosaved Playground, the original Playground remains available in **Your Playgrounds**.
-->

## Consulter le Blueprint actuel

Ouvrez **Blueprint** pour consulter et modifier le Blueprint du Playground actuel.

![Le panneau de l’éditeur de Blueprint](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-current-blueprint.webp)

Vous pouvez exécuter le Blueprint modifié dans un nouveau Playground depuis l’éditeur. Si le Playground d’origine a été enregistré ou enregistré automatiquement, il reste disponible dans **Your Playgrounds**.

<!--
## Inspect files, database, and logs

Open **Files** to browse and edit the current Playground files.

![The Files pane with a WordPress file selected](/img/dock/files.webp)

Open **Database** to use database tools or download the SQLite database.

![The Database pane](/img/dock/database.webp)

Open **Logs** to inspect PHP errors, warnings, and notices.

![The PHP error log pane](/img/dock/logs.webp)
-->

## Consulter les fichiers, la base de données et les journaux

Ouvrez **Files** pour parcourir et modifier les fichiers du Playground actuel.

![Le panneau Files avec un fichier WordPress sélectionné](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/files.webp)

Ouvrez **Database** pour utiliser les outils de gestion de la base ou télécharger la base de données SQLite.

![Le panneau Database](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/database.webp)

Ouvrez **Logs** pour consulter les erreurs, avertissements et notifications de PHP.

![Le panneau des journaux d’erreurs PHP](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/logs.webp)

<!--
## Export and share {#playground-options-menu}

Open **Export** to download or share the current Playground.

![The Export pane](/img/dock/dock-export-playground.webp)

**Download as .zip** exports the current files, database, plugins, themes, uploads, and edits. The ZIP can be restored later with **New → Import zip**.

**Copy original setup link** copies a link that recreates only the original
setup. It does not include edits made after the Playground started.

**Export to GitHub** can create a pull request with selected files from the current Playground.
-->

## Exporter et partager {#playground-options-menu}

Ouvrez **Export** pour télécharger ou partager le Playground actuel.

![Le panneau Export](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-export-playground.webp)

**Download as .zip** exporte les fichiers, la base de données, les extensions, les thèmes, les fichiers téléversés et les modifications. Vous pouvez restaurer le ZIP plus tard avec **New → Import zip**.

**Copy original setup link** copie un lien qui recrée la configuration de départ, sans les modifications apportées depuis le démarrage du Playground.

**Export to GitHub** permet de créer une pull request avec les fichiers sélectionnés dans le Playground actuel.

<!--
## Change the Dock layout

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

<div class="callout callout-warning">

The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly.

If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground).

</div>
-->

## Modifier la disposition du Dock

Vous pouvez afficher le Dock sous forme de panneau flottant ou de barre pleine largeur. Utilisez **Full width** pour changer de disposition.

| Panneau flottant                                                                                                                                                        | Barre pleine largeur                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Le Dock flottant par défaut](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-overview.webp) | ![Le Dock en pleine largeur](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-full-width.webp) |

Cliquez sur **Hide tools** pour réduire le Dock à son champ d’adresse et à son indicateur d’enregistrement. Cliquez sur **Show tools** pour afficher de nouveau la rangée d’outils.

![Playground avec les outils du Dock masqués](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-hidden-tools.webp)

Sur un ordinateur, vous pouvez déplacer le Dock flottant. Faites-le glisser au-delà du bord gauche ou droit pour le réduire à un bouton dans un coin de la fenêtre. Cliquez sur ce bouton pour rétablir le Dock.

![Le Dock réduit à un bouton dans un coin de la fenêtre](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-corner-launcher.webp)

Sur les écrans étroits, le Dock occupe toute la largeur de l’écran.

![Le Dock affiché sur un écran mobile](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-mobile.webp)

<div class="callout callout-warning">

Le site https://playground.wordpress.net est à la disposition de la communauté. Sa disponibilité n’est pas garantie si le trafic augmente fortement.

Pour maîtriser sa disponibilité, vous pouvez [héberger votre propre WordPress Playground](/developers/architecture/host-your-own-playground).

</div>
