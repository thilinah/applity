<?php
/**
 * Server-side code execution. Only Rust runs on the server (Python/PHP/JS run
 * in-browser via PyScript / php-wasm). Equivalent of server/src/routes/execute.routes.ts.
 *
 * SECURITY: this runs user-submitted code. Intended for trusted/LAN learning
 * deployments. Compile + run timeouts and a code-size cap are the only guards.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/services/languages.php';

function applity_rest_execute_rust( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$language = (string) $r->get_param( 'language' );
	$code     = (string) $r->get_param( 'code' );

	if ( $language !== 'rust' || $code === '' ) {
		return new WP_Error( 'applity_validation', 'Only rust execution is supported on the server.', [ 'status' => 400 ] );
	}
	if ( ! applity_is_language_enabled( 'rust' ) ) {
		return new WP_Error( 'applity_disabled', 'Rust is currently disabled.', [ 'status' => 403 ] );
	}
	if ( strlen( $code ) > 20000 ) {
		return new WP_Error( 'applity_too_large', 'Code is too large.', [ 'status' => 400 ] );
	}

	$dir = trailingslashit( sys_get_temp_dir() ) . 'applity-rust-' . wp_generate_password( 12, false );
	if ( ! mkdir( $dir, 0700, true ) && ! is_dir( $dir ) ) {
		return new WP_Error( 'applity_io', 'Failed to create temp dir.', [ 'status' => 500 ] );
	}
	$src = $dir . '/main.rs';
	$bin = $dir . '/prog';

	try {
		file_put_contents( $src, $code );

		[ $code_status, $stdout, $stderr ] = applity_run_process(
			[ 'rustc', '--edition', '2021', '-A', 'warnings', '-o', $bin, $src ],
			20
		);
		if ( $code_status !== 0 ) {
			return new WP_REST_Response( [ 'stdout' => '', 'stderr' => $stderr ?: 'Compilation failed.' ], 200 );
		}

		[ $rstatus, $rstdout, $rstderr ] = applity_run_process( [ $bin ], 5 );
		return new WP_REST_Response( [
			'stdout' => $rstdout,
			'stderr' => $rstatus === 124 ? 'Execution timed out.' : $rstderr,
		], 200 );
	} finally {
		applity_rrmdir( $dir );
	}
}

/**
 * Run a process with a timeout. Returns [exitStatus, stdout, stderr]. Uses
 * proc_open so we can capture both streams reliably.
 */
function applity_run_process( array $cmd, int $timeout_seconds ): array {
	$descriptors = [
		1 => [ 'pipe', 'w' ],
		2 => [ 'pipe', 'w' ],
	];
	$proc = proc_open( $cmd, $descriptors, $pipes );
	if ( ! is_resource( $proc ) ) {
		return [ 1, '', 'proc_open failed' ];
	}
	stream_set_blocking( $pipes[1], false );
	stream_set_blocking( $pipes[2], false );

	$stdout = '';
	$stderr = '';
	$deadline = microtime( true ) + $timeout_seconds;

	while ( true ) {
		$status = proc_get_status( $proc );
		$stdout .= stream_get_contents( $pipes[1] );
		$stderr .= stream_get_contents( $pipes[2] );

		if ( ! $status['running'] ) {
			break;
		}
		if ( microtime( true ) > $deadline ) {
			proc_terminate( $proc, 9 );
			fclose( $pipes[1] );
			fclose( $pipes[2] );
			proc_close( $proc );
			return [ 124, $stdout, $stderr ];
		}
		usleep( 50_000 );
	}

	fclose( $pipes[1] );
	fclose( $pipes[2] );
	$exit = proc_close( $proc );
	return [ $exit, $stdout, $stderr ];
}

function applity_rrmdir( string $dir ): void {
	if ( ! is_dir( $dir ) ) {
		return;
	}
	$items = scandir( $dir );
	foreach ( $items as $item ) {
		if ( $item === '.' || $item === '..' ) {
			continue;
		}
		$path = $dir . '/' . $item;
		is_dir( $path ) ? applity_rrmdir( $path ) : unlink( $path );
	}
	rmdir( $dir );
}
