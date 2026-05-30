<?php
/**
 * Shared helpers used across the REST controllers.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Return a sanitized current user id, or 0 if not logged in.
 */
function applity_current_user_id(): int {
	return (int) get_current_user_id();
}

/**
 * The role string the React app expects: STUDENT | TEACHER | ADMIN.
 */
function applity_role_for_user( int $user_id ): string {
	$user = get_userdata( $user_id );
	if ( ! $user ) {
		return 'STUDENT';
	}
	if ( in_array( 'administrator', $user->roles, true ) ) {
		return 'ADMIN';
	}
	if ( in_array( 'applity_teacher', $user->roles, true ) ) {
		return 'TEACHER';
	}
	return 'STUDENT';
}

/**
 * Serialize a WP user into the shape the React app expects.
 */
function applity_user_payload( int $user_id ): ?array {
	$user = get_userdata( $user_id );
	if ( ! $user ) {
		return null;
	}
	return [
		'id'             => (string) $user->ID,
		'email'          => $user->user_email,
		'username'       => $user->user_login,
		'name'           => $user->display_name,
		'role'           => applity_role_for_user( $user->ID ),
		'xp'             => (int) get_user_meta( $user->ID, 'applity_xp', true ),
		'streakDays'     => (int) get_user_meta( $user->ID, 'applity_streak_days', true ),
		'avatarUrl'      => get_user_meta( $user->ID, 'applity_avatar_url', true ) ?: null,
		'createdAt'      => mysql2date( 'c', $user->user_registered ),
	];
}

/**
 * REST permission_callback that requires a logged-in user.
 */
function applity_require_login(): bool|WP_Error {
	if ( ! is_user_logged_in() ) {
		return new WP_Error( 'applity_auth', 'Authentication required.', [ 'status' => 401 ] );
	}
	return true;
}

/**
 * REST permission_callback factory: require one of the roles (STUDENT/TEACHER/ADMIN).
 */
function applity_require_role( string $required_role ): callable {
	return function () use ( $required_role ): bool|WP_Error {
		if ( ! is_user_logged_in() ) {
			return new WP_Error( 'applity_auth', 'Authentication required.', [ 'status' => 401 ] );
		}
		$role = applity_role_for_user( applity_current_user_id() );
		// ADMIN > TEACHER > STUDENT
		$rank = [ 'STUDENT' => 1, 'TEACHER' => 2, 'ADMIN' => 3 ];
		if ( ( $rank[ $role ] ?? 0 ) < ( $rank[ $required_role ] ?? 0 ) ) {
			return new WP_Error( 'applity_role', 'Insufficient permissions.', [ 'status' => 403 ] );
		}
		return true;
	};
}

/**
 * Decode a JSON post meta value, returning null on empty.
 */
function applity_decode_meta_json( int $post_id, string $key ) {
	$raw = get_post_meta( $post_id, $key, true );
	if ( $raw === '' || $raw === null ) {
		return null;
	}
	$decoded = json_decode( $raw, true );
	return $decoded === null ? $raw : $decoded;
}
