<?php

// Exercise the real downloader with only the GitHub transport replaced. The
// in-process upstream server records every API request and supplies its response.
if (in_array(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), ['/__test-github-artifact', '/__test-preview-link'], true)) {
	$query = $_GET;
	ob_start();
	register_shutdown_function(function () use ($query) {
		$_GET = $query;
		ob_clean();
		header_remove();
		http_response_code(200);
		header('Access-Control-Allow-Origin: *');
		$downloader = new class('unused-test-token') extends PluginDownloader {
			public function gitHubRequest($url, $decode = true, $follow_location = true)
			{
				$response = file_get_contents(
					getenv('http_proxy') . '/__github?url=' . rawurlencode($url)
					. '&follow_location=' . ($follow_location ? '1' : '0')
				);
				$result = json_decode($response, true);
				if (($result['error'] ?? '') === 'not_found') {
					throw new GitHubNotFoundException('Request failed');
				}
				if (isset($result['error'])) {
					throw new ApiException($result['error']);
				}
				return [
					'body' => $decode ? json_decode($result['body']) : $result['body'],
					'headers' => $result['headers'],
				];
			}
		};
		try {
			if (isset($_GET['pr-details'])) {
				$details = $downloader->getPullRequestDetails($_GET['repo'] ?? null, $_GET['pr'] ?? null);
				header('Content-Type: application/json');
				echo json_encode(['title' => $details->title, 'created_at' => $details->created_at]);
				return;
			}
			if (isset($_GET['preview-link'])) {
				header('Content-Type: application/json');
				echo json_encode($downloader->findPreviewLink($_GET['repo'] ?? null, $_GET['pr'] ?? null));
				return;
			}
			$downloader->streamFromGithubArtifact(
				$_GET['org'] ?? null,
				$_GET['repo'] ?? null,
				$_GET['artifact-id'] ?? null,
				$_GET['pr'] ?? null
			);
		} catch (ApiException $error) {
			http_response_code(400);
			header('Content-Type: application/json');
			echo json_encode(['error' => $error->getMessage()]);
		}
	});
	// Let the import's ordinary dispatcher fail without making a network request.
	$_GET = [];
	require __DIR__ . '/../../public/plugin-proxy.php';
	return;
}

// This test needs a PHP request router because it verifies the HTTP headers
// emitted by PHP's header() function, not just the helper's array bookkeeping.
// The test-only route invokes sendBufferedResponseHeaders() with controlled
// upstream, allowlist, and default-header inputs. Returning false for every
// other URL lets the built-in server handle ordinary proxy requests.
if (
	parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH)
	!== '/__test-default-response-headers'
) {
	return false;
}

// plugin-proxy.php has no import-only entry point. Requiring it also dispatches
// this test-only request, which dies with a 400 invalid-query response. Buffer
// that response and replace it from a shutdown callback after the helper has
// been defined.
$allow_content_type = isset($_GET['allow-content-type']);
ob_start();
register_shutdown_function(function () use ($allow_content_type) {
	ob_clean();
	header_remove();
	http_response_code(200);
	sendBufferedResponseHeaders(
		[['content-type', "Content-Type: application/octet-stream\r\n"]],
		$allow_content_type ? ['content-type'] : ['content-length'],
		['Content-Type: application/zip']
	);
	echo 'body';
});

require __DIR__ . '/../../public/plugin-proxy.php';
