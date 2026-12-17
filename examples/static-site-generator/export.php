<?php
/**
 * Plugin Name: Playground Static Site
 * Description: Download a static copy of this Playground using StillPress.
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 */

namespace Playground\StaticSite;

defined( 'ABSPATH' ) || exit;

const MAX_PAGES = 500;

add_action( 'admin_menu', function () {
	add_management_page(
		'Static site',
		'Static site',
		'manage_options',
		'playground-static-site',
		__NAMESPACE__ . '\\render_page'
	);
} );

function render_page() {
	?>
	<div class="wrap">
		<h1>Export a static site</h1>
		<p>Download public pages and linked assets for static hosting. Forms and search need a server.</p>
		<p>Keep this tab open while WordPress builds the ZIP. Large sites may take several minutes.</p>
		<p>To edit later, save your Playground separately and keep that backup private.</p>
		<form method="post" action="<?php echo esc_url( home_url( '/' ) ); ?>">
			<?php
			wp_nonce_field( 'playground_static_site', 'playground_static_nonce' );
			submit_button( 'Download static ZIP' );
			?>
		</form>
	</div>
	<?php
}

// An admin-post request sets WP_ADMIN, which adds admin styles even for logged-out renders.
add_action( 'wp_loaded', function () {
	if ( ! isset( $_POST['playground_static_nonce'] ) ) {
		return;
	}
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'You cannot export this site.', '', 403 );
	}
	check_admin_referer( 'playground_static_site', 'playground_static_nonce' );

	try {
		export_site();
	} catch ( \Throwable $error ) {
		wp_die( esc_html( $error->getMessage() ), '', 500 );
	}
	exit;
} );

/**
 * Finish a dedicated export request with a browser download or a CLI output file.
 */
function export_site( $destination = null ) {
	$directory = null === $destination ? '/tmp' : dirname( $destination );
	if ( ! is_writable( $directory ) ) {
		throw new \RuntimeException( 'The export directory is missing or not writable: ' . $directory );
	}
	$file = tempnam( $directory, 'static-site-' );
	if ( false === $file ) {
		throw new \RuntimeException( 'Could not create a temporary ZIP.' );
	}

	try {
		build_archive( $file );
		if ( null !== $destination ) {
			if ( ! rename( $file, $destination ) ) {
				throw new \RuntimeException( 'Could not save the static ZIP.' );
			}
			return;
		}

		status_header( 200 );
		nocache_headers();
		header( 'Content-Type: application/zip' );
		header( 'Content-Disposition: attachment; filename="static-site.zip"' );
		readfile( $file );
	} finally {
		if ( is_file( $file ) ) {
			wp_delete_file( $file );
		}
	}
}

function build_archive( $file ) {
	// Browser Playground downloads core assets in the background after the first page load.
	$pending = ABSPATH . 'wordpress-remote-asset-paths';
	if ( is_file( $pending ) && filesize( $pending ) > 0 ) {
		throw new \RuntimeException( 'WordPress assets are still downloading. Try again in a moment.' );
	}

	// Load the pinned API after plugins_loaded so StillPress does not register its backup UI.
	$stillpress = __DIR__ . '/stillpress/static-site-generator.php';
	if ( defined( 'SSGWP_PLUGIN_FILE' ) && SSGWP_PLUGIN_FILE !== $stillpress ) {
		throw new \RuntimeException( 'Deactivate the separate StillPress plugin before exporting.' );
	}
	require_once $stillpress;

	// This request ends with the export. Do not carry the editor's session into the templates.
	wp_set_current_user( 0 );
	$_COOKIE = array();
	show_admin_bar( false );
	remove_dynamic_features();

	// StillPress follows linked assets even when bulk directory copying is off.
	$result = ssgwp_export_static_site( $file, array(
		'max_pages'                       => MAX_PAGES + 1,
		'fetch_mode'                      => 'internal',
		'url_mode'                        => 'relative',
		'copy_uploads'                    => false,
		'copy_plugins'                    => false,
		'copy_theme'                      => false,
		'copy_core_assets'                => false,
		'include_manifest'                => false,
		'include_playground_admin'        => false,
		'include_playground_source_state' => false,
	) );

	$zip = new \ZipArchive();
	if ( true !== $zip->open( $file, \ZipArchive::CHECKCONS ) ) {
		throw new \RuntimeException( 'Could not read the generated ZIP.' );
	}
	$has_home = false !== $zip->locateName( 'index.html' );
	$zip->close();
	if ( ! $has_home ) {
		throw new \RuntimeException( 'StillPress could not render the homepage.' );
	}

	foreach ( $result['progress'] as $event ) {
		if ( 'page_failed' === $event['stage'] ) {
			throw new \RuntimeException( $event['message'] );
		}
	}
	if ( $result['pages_exported'] > MAX_PAGES ) {
		throw new \RuntimeException( 'Too many pages. The limit including archives is ' . MAX_PAGES . '.' );
	}
}

function remove_dynamic_features() {
	// These scripts only work inside the Playground iframe.
	remove_action( 'wp_head', 'playground_legacy_preview_windows', 2 );
	remove_action( 'wp_head', 'playground_add_target_blank_to_external_links' );
	remove_action( 'wp_head', 'playground_report_url_to_parent' );
	remove_action( 'wp_head', 'playground_report_pointer_to_parent' );
	remove_action( 'wp_head', 'playground_enable_site_thumbnail_capture' );
	remove_action( 'wp_head', 'playground_enable_webmcp_bridge' );
	remove_action( 'wp_head', 'playground_reload_iframe_on_browser_refresh_shortcut' );

	// Static hosts cannot serve WordPress discovery endpoints or process submissions.
	remove_action( 'wp_head', 'feed_links', 2 );
	remove_action( 'wp_head', 'feed_links_extra', 3 );
	remove_action( 'wp_head', 'rest_output_link_wp_head' );
	remove_action( 'wp_head', 'rsd_link' );
	remove_action( 'wp_head', 'wp_oembed_add_discovery_links', 4 );
	remove_action( 'wp_head', 'wp_oembed_add_discovery_links' );
	remove_action( 'wp_footer', 'wp_print_speculation_rules' );
	add_filter( 'comments_open', '__return_false' );
	add_filter( 'render_block_core/search', '__return_empty_string' );

	// Keep links accessible on small screens even without the Interactivity API.
	add_filter( 'render_block_data', function ( $block ) {
		if ( 'core/navigation' === $block['blockName'] ) {
			$block['attrs']['overlayMenu'] = 'never';
		}
		return $block;
	} );
}
