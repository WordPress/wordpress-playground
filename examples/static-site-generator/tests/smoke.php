<?php
/**
 * Run in a disposable Playground with the example Blueprint. See ../README.md.
 */

use function Playground\StaticSite\export_site;

if ( 'cli' !== PHP_SAPI ) {
	exit;
}

require '/wordpress/wp-load.php';

$uploads = wp_upload_dir();
$url     = $uploads['url'] . '/public.svg';
$image   = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle r="5"/></svg>';
check( file_put_contents( $uploads['path'] . '/public.svg', $image ), 'Could not create image.' );
check( file_put_contents( $uploads['path'] . '/private.txt', 'Private' ), 'Could not create file.' );

foreach ( array( 'publish', 'private', 'draft' ) as $status ) {
	$id = wp_insert_post( array(
		'post_type'    => 'page',
		'post_title'   => 'Portfolio ' . $status,
		'post_status'  => $status,
		'post_content' => '<p>Marker for ' . $status . '</p><img src="' . esc_url( $url ) . '">',
	) );
	check( $id && get_post_status( $id ) === $status, 'Could not create the ' . $status . ' page.' );
}

wp_set_current_user( 1 );
check( current_user_can( 'read_private_pages' ), 'Expected an editor who can see private pages.' );
$file = '/tmp/portfolio.zip';
export_site( $file );

$zip = new ZipArchive();
check( true === $zip->open( $file ), 'Could not open the static site.' );
check( false !== $zip->locateName( 'index.html' ), 'Missing homepage.' );
$path = 'wp-content/uploads' . $uploads['subdir'] . '/public.svg';
check( $image === $zip->getFromName( $path ), 'Linked image missing or changed.' );
$found_page = false;
for ( $i = 0; $i < $zip->numFiles; $i++ ) {
	$name = $zip->getNameIndex( $i );
	$extension = strtolower( pathinfo( $name, PATHINFO_EXTENSION ) );
	check( ! in_array( $extension, array( 'php', 'sqlite', 'zip' ), true ), 'Unexpected file ' . $name );
	check( 'private.txt' !== basename( $name ), 'Copied an unlinked upload.' );
	check( 0 !== strpos( $name, '_playground-source/' ), 'Included a source backup.' );
	check( 0 !== strpos( $name, 'wp-admin/' ), 'Included an admin handoff.' );
	if ( 'html' !== $extension ) {
		continue;
	}
	$html = $zip->getFromIndex( $i );
	check( false === strpos( $html, 'Marker for private' ), 'Private content in ' . $name );
	check( false === strpos( $html, 'Marker for draft' ), 'Draft content in ' . $name );
	if ( false !== strpos( $html, 'Marker for publish' ) ) {
		check( false === strpos( $html, $url ), 'Image still points at Playground.' );
		check( false !== strpos( $html, $path ), 'Missing relative image link.' );
		$found_page = true;
	}
}
$zip->close();
check( $found_page, 'The published page did not render.' );

// A failed rebuild must leave the previous export intact.
$hash = hash_file( 'sha256', $file );
$pending = ABSPATH . 'wordpress-remote-asset-paths';
check( file_put_contents( $pending, 'wp-includes/blocks/navigation/style.css' ), 'Could not simulate missing assets.' );
try {
	export_site( $file );
	throw new Exception( 'Export ran before browser assets were available.' );
} catch ( RuntimeException $error ) {
	check( hash_file( 'sha256', $file ) === $hash, 'Failed export replaced the last good ZIP.' );
}
echo "Static export checks passed.\n";

function check( $condition, $message ) {
	if ( ! $condition ) {
		throw new Exception( $message );
	}
}
