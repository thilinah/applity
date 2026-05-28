<?php
/**
 * Auth service. WP handles password hashing and session cookies; we layer
 * Applity's signup/login JSON shape on top.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/services/helpers.php';

/**
 * Create a WP user with the requested Applity role. Returns the user payload
 * the React app expects, plus an "auto-logs-the-user-in" cookie set as a side
 * effect.
 *
 * @throws WP_Error
 */
function applity_signup( string $email, string $password, string $name, string $role ): array|WP_Error {
	if ( email_exists( $email ) ) {
		return new WP_Error( 'applity_email_exists', 'Email already registered.', [ 'status' => 409 ] );
	}

	$wp_role = $role === 'TEACHER' ? 'applity_teacher' : 'applity_student';

	$user_id = wp_insert_user( [
		'user_login'   => sanitize_user( strstr( $email, '@', true ) . wp_generate_password( 4, false ), true ),
		'user_email'   => $email,
		'user_pass'    => $password,
		'display_name' => $name,
		'first_name'   => $name,
		'role'         => $wp_role,
	] );
	if ( is_wp_error( $user_id ) ) {
		return $user_id;
	}

	update_user_meta( $user_id, 'applity_xp', 0 );
	update_user_meta( $user_id, 'applity_streak_days', 0 );

	// Log them in immediately.
	wp_set_current_user( $user_id );
	wp_set_auth_cookie( $user_id, true );

	return [
		'user'  => applity_user_payload( $user_id ),
		// Fresh nonce bound to the now-logged-in user — the SPA stashes this on
		// window.applityConfig so subsequent REST calls authenticate correctly
		// without a hard page reload.
		'nonce' => wp_create_nonce( 'wp_rest' ),
		// The React app still accepts a token field; cookie auth makes it a no-op.
		'token' => '',
	];
}

/**
 * Log in by email + password, updating the streak counter as a side effect.
 */
function applity_login( string $email, string $password ): array|WP_Error {
	$user = get_user_by( 'email', $email );
	if ( ! $user || ! wp_check_password( $password, $user->user_pass, $user->ID ) ) {
		return new WP_Error( 'applity_invalid_credentials', 'Invalid email or password.', [ 'status' => 401 ] );
	}

	applity_update_streak( $user->ID );

	wp_set_current_user( $user->ID );
	wp_set_auth_cookie( $user->ID, true );

	return [
		'user'  => applity_user_payload( $user->ID ),
		'nonce' => wp_create_nonce( 'wp_rest' ),
		'token' => '',
	];
}

/**
 * Recompute the user's daily streak. Matches server/src/services/auth.service.ts.
 */
function applity_update_streak( int $user_id ): void {
	$now           = current_time( 'timestamp', true );
	$last_active   = get_user_meta( $user_id, 'applity_last_active_date', true );
	$streak_days   = (int) get_user_meta( $user_id, 'applity_streak_days', true );

	if ( $last_active ) {
		$last_active_ts = is_numeric( $last_active ) ? (int) $last_active : strtotime( $last_active . ' UTC' );
		$diff_days      = (int) floor( ( $now - $last_active_ts ) / DAY_IN_SECONDS );
		if ( $diff_days === 1 ) {
			$streak_days++;
		} elseif ( $diff_days > 1 ) {
			$streak_days = 1;
		}
	} else {
		$streak_days = 1;
	}

	update_user_meta( $user_id, 'applity_last_active_date', $now );
	update_user_meta( $user_id, 'applity_streak_days', $streak_days );
}
