<?php
/**
 * Check a ZIP generated from the example Blueprint in the Dock or CLI.
 */
if ( 'cli' !== PHP_SAPI || empty( $argv[1] ) ) {
	exit( 1 );
}

$zip = new ZipArchive();
check( true === $zip->open( $argv[1], ZipArchive::CHECKCONS ), 'Invalid static ZIP.' );
check( false !== $zip->locateName( 'index.html' ), 'Missing homepage.' );
$image = 'wp-content/uploads/sun.svg';
check( false !== $zip->locateName( $image ), 'Missing linked image.' );

$found_page = false;
$found_style = false;
for ( $i = 0; $i < $zip->numFiles; $i++ ) {
	$name      = $zip->getNameIndex( $i );
	$extension = strtolower( pathinfo( $name, PATHINFO_EXTENSION ) );
	check( ! in_array( $extension, array( 'php', 'sqlite', 'zip' ), true ), 'Unexpected file ' . $name );
	check( 'unlinked.txt' !== basename( $name ), 'Copied an unlinked upload.' );
	check( 0 !== strpos( $name, '_playground-source/' ), 'Included a source backup.' );
	check( 0 !== strpos( $name, 'wp-admin/' ), 'Included an admin handoff.' );
	if ( 'css' === $extension && 0 === strpos( $name, 'wp-includes/blocks/' ) ) {
		$found_style = true;
	}
	if ( 'html' !== $extension ) {
		continue;
	}
	$html = $zip->getFromIndex( $i );
	check( false === strpos( $html, 'Garden marker private' ), 'Private content in ' . $name );
	check( false === strpos( $html, 'Garden marker draft' ), 'Draft content in ' . $name );
	check( false === strpos( $html, 'id="wpadminbar"' ), 'Included the admin bar in ' . $name );
	if ( false !== strpos( $html, 'Garden marker publish' ) ) {
		check( false !== strpos( $html, 'src="../' . $image . '"' ), 'Expected a relative image URL.' );
		$found_page = true;
	}
}
$zip->close();
check( $found_style, 'Missing WordPress block styles.' );
check( $found_page, 'The published page did not render.' );
echo "Static export checks passed.\n";

function check( $condition, $message ) {
	if ( ! $condition ) {
		throw new Exception( $message );
	}
}
