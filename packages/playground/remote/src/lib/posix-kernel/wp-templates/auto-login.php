<?php
/**
 * Auto-login support for Playground's browser --experimental-posix-kernel
 * mode. Mirrors the @wp-playground/wordpress 1-auto-login.php mu-plugin
 * and the CLI's wp-templates/auto-login.php.
 */
function playground_get_username_for_auto_login() {
    if ( defined('PLAYGROUND_AUTO_LOGIN_AS_USER') && !isset($_COOKIE['playground_auto_login_already_happened']) ) {
        return PLAYGROUND_AUTO_LOGIN_AS_USER;
    }
    if ( defined('PLAYGROUND_FORCE_AUTO_LOGIN_ENABLED') && isset($_GET['playground_force_auto_login_as_user']) ) {
        return $_GET['playground_force_auto_login_as_user'];
    }
    return false;
}

function playground_auto_login() {
    if (empty($_SERVER['REQUEST_URI'])) {
        return;
    }
    $user_name = playground_get_username_for_auto_login();
    if ( false === $user_name ) {
        return;
    }
    if (function_exists('wp_doing_ajax') && wp_doing_ajax()) {
        return;
    }
    if (defined('REST_REQUEST')) {
        return;
    }
    if (function_exists('is_user_logged_in') && is_user_logged_in()) {
        return;
    }
    $user = get_user_by('login', $user_name);
    if (!$user) {
        return;
    }
    if (headers_sent()) {
        return;
    }
    // WordPress reads the session token from $_COOKIE when it builds
    // nonces, so mirror the cookies it is about to send into $_COOKIE.
    add_action('set_auth_cookie', function ($cookie, $expire, $expiration, $user_id, $scheme) {
        $_COOKIE[$scheme === 'secure_auth' ? SECURE_AUTH_COOKIE : AUTH_COOKIE] = $cookie;
    }, 10, 5);
    add_action('set_logged_in_cookie', function ($cookie) {
        $_COOKIE[LOGGED_IN_COOKIE] = $cookie;
    });
    wp_set_current_user( $user->ID, $user->user_login );
    wp_set_auth_cookie( $user->ID );
    do_action( 'wp_login', $user->user_login, $user );
    setcookie('playground_auto_login_already_happened', '1');
}
add_action('init', 'playground_auto_login', 1);

// Intermediate target the Blueprint v1 runner navigates to; lets
// `playground_auto_login` above set cookies before the browser follows
// to a page whose auth check runs before `init` (e.g. customize.php).
function playground_auto_login_redirect_target() {
    if (
        isset($_SERVER['REQUEST_URI']) &&
        strpos($_SERVER['REQUEST_URI'], '?playground-redirection-handler') !== false &&
        isset($_GET['next'])
    ) {
        header('Location: ' . $_GET['next'], true, 302);
        exit;
    }
}
add_action('init', 'playground_auto_login_redirect_target', 1);
