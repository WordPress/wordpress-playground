<?php
/**
 * Runs in a dedicated PHP request. Only the finished archive is written to stdout.
 */
namespace Playground\StaticSite;

$directory = getenv( 'EXPORT_DIRECTORY' );
require getenv( 'WP_LOAD_PATH' );

if ( version_compare( get_bloginfo( 'version' ), '6.5', '<' ) ) {
	fail_export( 'version' );
}

// The browser backfills core styles and scripts after the first page load.
$pending = ABSPATH . 'wordpress-remote-asset-paths';
if ( is_file( $pending ) && filesize( $pending ) > 0 ) {
	fail_export( 'assets' );
}

if ( defined( 'SSGWP_PLUGIN_FILE' ) ) {
	fail_export( 'active' );
}

// Loading the API after plugins_loaded keeps the plugin out of the admin UI and database.
$runtime = new \ZipArchive();
if ( true !== $runtime->open( $directory . '/stillpress.zip' ) || ! $runtime->extractTo( $directory ) ) {
	fail_export( 'runtime' );
}
$runtime->close();
require $directory . '/static-site-generator.php';

// Do not carry the editor's session or password cookies into public templates.
wp_set_current_user( 0 );
$_COOKIE = array();
show_admin_bar( false );
// A canonical redirect for a scoped browser URL would exit the entire in-process crawl.
remove_action( 'template_redirect', 'redirect_canonical' );
remove_dynamic_features();

// Allow one extra page so reaching the crawl limit never silently produces a partial ZIP.
const MAX_PAGES = 10000;
$file = $directory . '/static-site.zip';
// StillPress follows linked assets even when bulk directory copying is off.
$failed_page = null;
$missing_assets = array();
$options = array(
	'progress_callback' => function ( $event ) use ( &$failed_page, &$missing_assets ) {
		// Keep query strings (including signed URLs) out of diagnostics.
		if ( 'page_failed' === $event['stage'] && null === $failed_page ) {
			$failed_page = wp_parse_url( $event['context']['url'], PHP_URL_PATH );
		} elseif ( 'asset_failed' === $event['stage'] ) {
			$missing_assets[] = wp_parse_url( $event['context']['url'], PHP_URL_PATH );
		}
	},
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
);
try {
	$result = ssgwp_export_static_site( $file, $options );
} catch ( \Throwable $error ) {
	error_log( $error->getMessage() );
	fail_export( null !== $failed_page ? 'page' : 'render', $failed_page );
}
if ( null !== $failed_page ) {
	fail_export( 'page', $failed_page );
}
if ( $result['pages_exported'] > MAX_PAGES ) {
	fail_export( 'limit' );
}

$zip = new \ZipArchive();
if ( true !== $zip->open( $file, \ZipArchive::CHECKCONS ) ) {
	fail_export( 'archive' );
}
$has_home = false !== $zip->locateName( 'index.html' );
$files = $zip->numFiles;
$zip->close();
if ( ! $has_home ) {
	fail_export( 'page', '/' );
}

// Keep structured diagnostics separate from the public archive and PHP's debug log.
write_report( array(
	'pages'         => $result['pages_exported'],
	'files'         => $files,
	'missingAssets' => array_values( array_unique( $missing_assets ) ),
) );

header( 'Content-Type: application/zip' );
header( 'Content-Length: ' . filesize( $file ) );
$stream = fopen( $file, 'rb' );
while ( ! feof( $stream ) ) {
	$chunk = fread( $stream, 65536 );
	if ( false === $chunk ) {
		fail_export( 'archive' );
	}
	echo $chunk;
	flush();
}
fclose( $stream );

function fail_export( $code, $path = null ) {
	write_report( array( 'error' => $code, 'path' => $path ) );
	exit( 1 );
}

function write_report( $report ) {
	file_put_contents( getenv( 'EXPORT_DIRECTORY' ) . '/report.json', wp_json_encode( $report ) );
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
