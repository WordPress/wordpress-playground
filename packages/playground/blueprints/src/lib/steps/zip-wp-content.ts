import { joinPaths, phpVars, randomFilename } from '@php-wasm/util';
import type { UniversalPHP } from '@php-wasm/universal';
import { getLegacyPlaygroundRuntimeWpContentPaths } from '../utils/legacy-playground-runtime-wp-content-paths';

/**
 * Creates a Playground site archive containing user-owned wp-content,
 * wp-config.php, and export metadata. Runtime artifacts are supplied by the
 * Playground that imports the archive.
 *
 * @param playground Playground client.
 */
export const zipWpContent = async (playground: UniversalPHP) => {
	const zipPath = joinPaths('/tmp', `playground-${randomFilename()}.zip`);
	const documentRoot = await playground.documentRoot;
	const wpContentPath = joinPaths(documentRoot, 'wp-content');
	const siteUrl = await playground.absoluteUrl;
	const additionalPaths: Record<string, string> = {
		[joinPaths(documentRoot, 'wp-config.php')]: 'wp-config.php',
	};
	const excludedPaths = (
		await getLegacyPlaygroundRuntimeWpContentPaths(
			playground,
			wpContentPath
		)
	).map((path) => joinPaths(wpContentPath, path));

	const js = phpVars({
		manifest: JSON.stringify({ formatVersion: 2, siteUrl }),
		zipPath,
		wpContentPath,
		documentRoot,
		excludedPaths,
		additionalPaths,
	});
	try {
		await runPhpWithZipFunctions(
			playground,
			`zipDir(${js.wpContentPath}, ${js.zipPath}, array(
				'exclude_paths' => ${js.excludedPaths},
				'zip_root'      => ${js.documentRoot},
				'additional_paths' => ${js.additionalPaths},
				'manifest' => ${js.manifest}
			));`
		);
		return await playground.readFileAsBuffer(zipPath);
	} finally {
		try {
			if (await playground.fileExists(zipPath)) {
				await playground.unlink(zipPath);
			}
		} catch {
			// Ignore cleanup failures so the original export error surfaces.
		}
	}
};

const zipFunctions = `<?php

function zipDir($root, $output, $options = array())
{
    $root = rtrim($root, '/');
    $additionalPaths = array_key_exists('additional_paths', $options) ? $options['additional_paths'] : array();
    $excludePaths = array_key_exists('exclude_paths', $options) ? $options['exclude_paths'] : array();
    $zip_root = array_key_exists('zip_root', $options) ? $options['zip_root'] : $root;

    $zip = new ZipArchive;
    $res = $zip->open($output, ZipArchive::CREATE);
    if ($res !== TRUE) {
        throw new Exception('Could not create the Playground ZIP.');
    }
    $directories = array(
        $root . '/'
    );
    while (sizeof($directories)) {
        $current_dir = array_pop($directories);

        if ($handle = opendir($current_dir)) {
            while (false !== ($entry = readdir($handle))) {
                if ($entry == '.' || $entry == '..') {
                    continue;
                }

                $entry = join_paths($current_dir, $entry);
                if (in_array($entry, $excludePaths)) {
                    continue;
                }
                if (is_dir($entry)) {
                    $directory_path = $entry . '/';
                    array_push($directories, $directory_path);
                } else if (is_file($entry)) {
                    // ensure compliance with zip spec by only using relative paths for files
                    $zip->addFile($entry, ltrim(substr($entry, strlen($zip_root)), '/'));
                }
            }
            closedir($handle);
        }
    }
    foreach ($additionalPaths as $disk_path => $zip_path) {
        $zip->addFile($disk_path, $zip_path);
    }
    $zip->addFromString('playground-export.json', $options['manifest']);
    if (!$zip->close()) {
        throw new Exception('Could not finish the Playground ZIP.');
    }
}

function join_paths()
{
    $paths = array();

    foreach (func_get_args() as $arg) {
        if ($arg !== '') {
            $paths[] = $arg;
        }
    }

    return preg_replace('#/+#', '/', join('/', $paths));
}
`;

async function runPhpWithZipFunctions(playground: UniversalPHP, code: string) {
	return await playground.run({
		code: zipFunctions + code,
	});
}
