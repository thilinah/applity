<?php
/**
 * Teacher invitations + cohort views.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/class-activator.php';

function applity_create_invitation( int $teacher_id, int $course_id, ?int $max_uses, ?string $expires_at ): array {
	global $wpdb;
	$table = Applity_Activator::table( 'invitation' );
	$token = wp_generate_uuid4();
	$wpdb->insert( $table, [
		'teacher_id' => $teacher_id,
		'course_id'  => $course_id,
		'token'      => $token,
		'expires_at' => $expires_at,
		'max_uses'   => $max_uses,
		'use_count'  => 0,
	] );
	$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $wpdb->insert_id ), ARRAY_A );
	return applity_serialize_invitation( $row );
}

function applity_accept_invitation( string $token, int $user_id ): array|WP_Error {
	global $wpdb;
	$inv_table = Applity_Activator::table( 'invitation' );
	$enr_table = Applity_Activator::table( 'enrollment' );

	$inv = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$inv_table} WHERE token=%s", $token ), ARRAY_A );
	if ( ! $inv ) {
		return new WP_Error( 'applity_not_found', 'Invitation not found.', [ 'status' => 404 ] );
	}
	if ( $inv['expires_at'] && strtotime( $inv['expires_at'] . ' UTC' ) < time() ) {
		return new WP_Error( 'applity_gone', 'Invitation expired.', [ 'status' => 410 ] );
	}
	if ( $inv['max_uses'] !== null && (int) $inv['use_count'] >= (int) $inv['max_uses'] ) {
		return new WP_Error( 'applity_gone', 'Invitation max uses reached.', [ 'status' => 410 ] );
	}

	$existing = $wpdb->get_var( $wpdb->prepare(
		"SELECT id FROM {$enr_table} WHERE user_id=%d AND course_id=%d",
		$user_id,
		(int) $inv['course_id']
	) );
	if ( ! $existing ) {
		$wpdb->insert( $enr_table, [
			'user_id'     => $user_id,
			'course_id'   => (int) $inv['course_id'],
			'enrolled_at' => current_time( 'mysql', true ),
		] );
	}

	$wpdb->update( $inv_table, [ 'use_count' => (int) $inv['use_count'] + 1 ], [ 'id' => $inv['id'] ] );

	return [ 'courseId' => (string) $inv['course_id'] ];
}

function applity_serialize_invitation( array $row ): array {
	return [
		'id'        => (string) $row['id'],
		'teacherId' => (string) $row['teacher_id'],
		'courseId'  => (string) $row['course_id'],
		'token'     => $row['token'],
		'expiresAt' => $row['expires_at'] ? mysql2date( 'c', $row['expires_at'] ) : null,
		'maxUses'   => $row['max_uses'] !== null ? (int) $row['max_uses'] : null,
		'useCount'  => (int) $row['use_count'],
		'createdAt' => mysql2date( 'c', $row['created_at'] ),
	];
}

function applity_get_teacher_students( int $teacher_id ): array {
	global $wpdb;
	$inv_table = Applity_Activator::table( 'invitation' );
	$enr_table = Applity_Activator::table( 'enrollment' );

	$course_ids = $wpdb->get_col( $wpdb->prepare(
		"SELECT DISTINCT course_id FROM {$inv_table} WHERE teacher_id=%d",
		$teacher_id
	) );
	if ( ! $course_ids ) {
		return [];
	}
	$placeholders = implode( ',', array_fill( 0, count( $course_ids ), '%d' ) );
	$enrollments  = $wpdb->get_results( $wpdb->prepare(
		"SELECT * FROM {$enr_table} WHERE course_id IN ({$placeholders})",
		$course_ids
	), ARRAY_A );

	$out = [];
	foreach ( $enrollments as $e ) {
		$user_payload   = applity_user_payload( (int) $e['user_id'] );
		$course_post    = get_post( (int) $e['course_id'] );
		$out[] = [
			'id'         => (string) $e['id'],
			'enrolledAt' => mysql2date( 'c', $e['enrolled_at'] ),
			'user'       => $user_payload,
			'course'     => $course_post ? [ 'id' => (string) $course_post->ID, 'title' => $course_post->post_title ] : null,
		];
	}
	return $out;
}
