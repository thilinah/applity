<?php
/**
 * Applity theme bootstrap: enqueue the Vite-built SPA bundle, localize the REST
 * config, and route SPA paths back to front-page.php so React Router can take
 * over after a hard navigation/refresh.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Read the Vite manifest. Vite writes assets/build/.vite/manifest.json on build.
 * Returns [ jsUrl, cssUrls[] ] or null if no build has run yet.
 */
function applity_vite_assets() {
	$manifest_path = get_template_directory() . '/assets/build/.vite/manifest.json';
	if ( ! file_exists( $manifest_path ) ) {
		return null;
	}
	$raw = file_get_contents( $manifest_path );
	$manifest = json_decode( $raw, true );
	if ( ! is_array( $manifest ) ) {
		return null;
	}

	$entry = null;
	foreach ( $manifest as $key => $chunk ) {
		if ( ! empty( $chunk['isEntry'] ) ) {
			$entry = $chunk;
			break;
		}
	}
	if ( ! $entry || empty( $entry['file'] ) ) {
		return null;
	}

	$base = get_template_directory_uri() . '/assets/build/';
	$js   = $base . $entry['file'];
	$css  = array_map( fn( $f ) => $base . $f, $entry['css'] ?? [] );

	return [ 'js' => $js, 'css' => $css ];
}

add_action( 'wp_enqueue_scripts', function () {
	$assets = applity_vite_assets();

	if ( $assets ) {
		// Tagged with 'type=module' so the browser loads the Vite ESM bundle.
		wp_enqueue_script( 'applity-spa', $assets['js'], [ 'wp-api' ], APPLITY_VERSION ?? null, true );
		foreach ( $assets['css'] as $i => $css_url ) {
			wp_enqueue_style( 'applity-spa-' . $i, $css_url, [], APPLITY_VERSION ?? null );
		}
	} else {
		// No build yet — emit a console warning so devs notice.
		wp_register_script( 'applity-spa', '', [], null, true );
		wp_enqueue_script( 'applity-spa' );
		wp_add_inline_script(
			'applity-spa',
			'console.warn("Applity: no Vite build found. Run `npm run build` inside wp/applity-theme.");'
		);
	}

	$current_user = wp_get_current_user();
	$user_payload = $current_user && $current_user->ID
		? [
			'id'     => (string) $current_user->ID,
			'email'  => $current_user->user_email,
			'name'   => $current_user->display_name,
			'role'   => applity_primary_role( $current_user ),
			'xp'     => (int) get_user_meta( $current_user->ID, 'applity_xp', true ),
			'streakDays' => (int) get_user_meta( $current_user->ID, 'applity_streak_days', true ),
		]
		: null;

	wp_add_inline_script(
		'applity-spa',
		'window.applityConfig = ' . wp_json_encode(
			[
				'restUrl'     => esc_url_raw( rest_url( APPLITY_REST_NAMESPACE . '/' ) ),
				'nonce'       => wp_create_nonce( 'wp_rest' ),
				'currentUser' => $user_payload,
				'siteUrl'     => home_url( '/' ),
				'themeUrl'    => get_template_directory_uri(),
			]
		) . ';',
		'before'
	);
} );

/**
 * Force script tags emitted by wp_enqueue_script to use `type="module"` for
 * the SPA bundle (Vite output is ESM).
 */
add_filter( 'script_loader_tag', function ( $tag, $handle ) {
	if ( $handle === 'applity-spa' ) {
		return str_replace( '<script ', '<script type="module" ', $tag );
	}
	return $tag;
}, 10, 2 );

/**
 * Serve theme/public/* (logo, favicon, icons sprite) at the site root so the
 * React code's hardcoded absolute paths keep working. Only allow a small
 * allowlist of files to avoid turning the theme dir into a public mirror.
 */
add_action( 'template_redirect', function () {
	$request_uri = $_SERVER['REQUEST_URI'] ?? '/';
	$path        = parse_url( $request_uri, PHP_URL_PATH ) ?: '/';

	$public_files = [
		'/applity-logo.svg' => 'image/svg+xml',
		'/favicon.svg'      => 'image/svg+xml',
		'/icons.svg'        => 'image/svg+xml',
	];

	if ( isset( $public_files[ $path ] ) ) {
		$file = get_template_directory() . '/public' . $path;
		if ( file_exists( $file ) ) {
			header( 'Content-Type: ' . $public_files[ $path ] );
			header( 'Cache-Control: public, max-age=3600' );
			readfile( $file );
			exit;
		}
	}
}, 0 );

/**
 * SPA route catcher. Any of these top-level paths should render front-page.php
 * so React Router can take over. Anything else (wp-admin, wp-login, wp-json,
 * uploads, etc.) is left alone.
 */
add_action( 'template_redirect', function () {
	if ( is_admin() ) {
		return;
	}

	$request_uri = $_SERVER['REQUEST_URI'] ?? '/';
	$path        = parse_url( $request_uri, PHP_URL_PATH ) ?: '/';
	$path        = '/' . ltrim( $path, '/' );

	$spa_prefixes = [
		'/login',
		'/signup',
		'/curriculum',
		'/lesson',
		'/challenges',
		'/playground',
		'/profile',
	];

	$is_spa_route = false;
	foreach ( $spa_prefixes as $prefix ) {
		if ( $path === $prefix || str_starts_with( $path, $prefix . '/' ) ) {
			$is_spa_route = true;
			break;
		}
	}

	if ( ! $is_spa_route ) {
		return;
	}

	status_header( 200 );
	nocache_headers();
	include get_template_directory() . '/front-page.php';
	exit;
} );

/**
 * Helper: best-effort "primary role" for the user payload. Maps applity_teacher
 * / administrator to TEACHER/ADMIN strings the React app expects.
 */
function applity_primary_role( WP_User $user ): string {
	if ( in_array( 'administrator', $user->roles, true ) ) {
		return 'ADMIN';
	}
	if ( in_array( 'applity_teacher', $user->roles, true ) ) {
		return 'TEACHER';
	}
	return 'STUDENT';
}
