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
function applity_signup( string $username, string $email, string $password, string $name, string $role ): array|WP_Error {
	// Normalize: lowercase, letters/digits/underscores only — friendly with
	// WP.com Atomic's stricter username rules and avoids weird characters.
	$user_login = strtolower( preg_replace( '/[^a-z0-9_]/i', '', $username ) );
	if ( strlen( $user_login ) < 3 ) {
		return new WP_Error( 'applity_validation', 'Username must be at least 3 characters (letters, digits or underscores).', [ 'status' => 400 ] );
	}
	if ( username_exists( $user_login ) ) {
		return new WP_Error( 'applity_username_exists', 'That username is taken — try another.', [ 'status' => 409 ] );
	}

	$has_email = $email !== '';
	if ( $has_email ) {
		if ( ! is_email( $email ) ) {
			return new WP_Error( 'applity_validation', 'Enter a valid email address (or tick "I don\'t have an email").', [ 'status' => 400 ] );
		}
		if ( email_exists( $email ) ) {
			return new WP_Error( 'applity_email_exists', 'Email already registered.', [ 'status' => 409 ] );
		}
	}

	// WP requires user_email — when the kid doesn't have one, use a synthetic
	// address in the reserved `.local` TLD so it's clearly internal and
	// won't accidentally route to anything real. We mark `applity_no_email`
	// on the account so the forgot-password flow can skip these users later.
	$user_email = $has_email ? $email : ( $user_login . '@no-email.applity.local' );

	$wp_role = $role === 'TEACHER' ? 'applity_teacher' : 'applity_student';

	$user_id = wp_insert_user( [
		'user_login'   => $user_login,
		'user_email'   => $user_email,
		'user_pass'    => $password,
		'display_name' => $name,
		'first_name'   => $name,
		'role'         => $wp_role,
	] );
	if ( is_wp_error( $user_id ) ) {
		return new WP_Error(
			'applity_signup_failed',
			$user_id->get_error_message() ?: 'Could not create account.',
			[ 'status' => 400 ]
		);
	}
	if ( ! $has_email ) {
		update_user_meta( $user_id, 'applity_no_email', 1 );
	}

	update_user_meta( $user_id, 'applity_xp', 0 );
	update_user_meta( $user_id, 'applity_streak_days', 0 );

	// Log them in immediately.
	wp_set_current_user( $user_id );
	wp_set_auth_cookie( $user_id, true );

	return [
		'user'  => applity_user_payload( $user_id ),
		// We deliberately do NOT generate a nonce here. wp_create_nonce() hashes
		// the session token read from $_COOKIE, but $_COOKIE isn't updated by
		// wp_set_auth_cookie() in the same request — so any nonce we made here
		// would not match what the next request validates against. The SPA
		// instead fetches a fresh rest-nonce via admin-ajax once the browser
		// has echoed the auth cookie back.
		'token' => '',
	];
}

/**
 * Log in by username OR email + password. Username is preferred (matches the
 * primary signup field); falls back to email for users that have one.
 */
function applity_login( string $identifier, string $password ): array|WP_Error {
	$user = get_user_by( 'login', $identifier );
	if ( ! $user && is_email( $identifier ) ) {
		$user = get_user_by( 'email', $identifier );
	}
	if ( ! $user || ! wp_check_password( $password, $user->user_pass, $user->ID ) ) {
		return new WP_Error( 'applity_invalid_credentials', 'Invalid username or password.', [ 'status' => 401 ] );
	}

	applity_update_streak( $user->ID );

	wp_set_current_user( $user->ID );
	wp_set_auth_cookie( $user->ID, true );

	return [
		'user'  => applity_user_payload( $user->ID ),
		// See applity_signup() — the SPA refreshes the nonce via admin-ajax
		// after this call returns, on a subsequent request where $_COOKIE
		// reflects the cookie wp_set_auth_cookie() just put on the wire.
		'token' => '',
	];
}

/**
 * Trigger WordPress's password-reset email for the given address.
 *
 * Returns the same shape regardless of whether the address matches a real
 * account, so the response can't be used to enumerate user emails. Errors
 * during the actual send are silently swallowed for the same reason.
 */
function applity_forgot_password( string $email ): array {
	$user = get_user_by( 'email', $email );
	if ( $user ) {
		// retrieve_password() accepts user_login or user_email — we pass the
		// login so the reset email's link contains the matching login slug.
		// The retrieve_password_message filter below rewrites the email body
		// to point at our SPA's /reset-password page.
		retrieve_password( $user->user_login );
	}
	return [ 'ok' => true ];
}

/**
 * Validate a reset key and set the new password.
 */
function applity_reset_password( string $login, string $key, string $password ): array|WP_Error {
	if ( strlen( $password ) < 6 ) {
		return new WP_Error( 'applity_validation', 'Password must be at least 6 characters.', [ 'status' => 400 ] );
	}
	$user = check_password_reset_key( $key, $login );
	if ( is_wp_error( $user ) ) {
		return new WP_Error( 'applity_invalid_key', 'This reset link is invalid or has expired. Request a new one.', [ 'status' => 400 ] );
	}
	reset_password( $user, $password );
	return [ 'ok' => true ];
}

/**
 * Rewrite the password-reset email so the link points at the SPA instead of
 * the wp-login.php form. Also customise the subject + body for Applity tone.
 */
add_filter( 'retrieve_password_title', function () {
	return 'Reset your Applity password';
}, 10, 0 );

add_filter( 'retrieve_password_message', function ( $message, $key, $user_login ) {
	$reset_url = home_url( '/reset-password?key=' . rawurlencode( $key ) . '&login=' . rawurlencode( $user_login ) );
	$body  = "Hi there,\n\n";
	$body .= "Someone asked to reset the password on your Applity account.\n\n";
	$body .= "👤 Your username is: {$user_login}\n\n";
	$body .= "If that was you, click the link below to set a new password:\n";
	$body .= $reset_url . "\n\n";
	$body .= "The link will expire in a day. If you didn't ask for this, you can safely ignore the email — your password won't change.\n\n";
	$body .= "— Applity\n";
	return $body;
}, 10, 3 );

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
