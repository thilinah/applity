<?php
/**
 * Grade recalculation. Mirrors server/src/services/grade.service.ts:
 * lessons contribute 50%, challenges 50%, per-module + an "__overall__" row.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/class-activator.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/course.php';

function applity_get_student_grades( int $user_id, int $course_id ): array {
	global $wpdb;
	$table = Applity_Activator::table( 'grade' );
	$rows = $wpdb->get_results( $wpdb->prepare(
		"SELECT * FROM {$table} WHERE user_id=%d AND course_id=%d ORDER BY module_slug ASC",
		$user_id,
		$course_id
	), ARRAY_A );
	return array_map( fn( $r ) => [
		'id'         => (string) $r['id'],
		'userId'     => (string) $r['user_id'],
		'courseId'   => (string) $r['course_id'],
		'moduleSlug' => $r['module_slug'],
		'score'      => (float) $r['score'],
		'updatedAt'  => mysql2date( 'c', $r['updated_at'] ),
	], $rows );
}

function applity_recalculate_grades( int $user_id, int $course_id ): void {
	$course = applity_get_course( $course_id );
	if ( is_wp_error( $course ) ) {
		return;
	}

	global $wpdb;
	$table = Applity_Activator::table( 'grade' );
	$lp_table = Applity_Activator::table( 'lesson_progress' );
	$cs_table = Applity_Activator::table( 'challenge_submission' );

	$total_score   = 0.0;
	$total_modules = 0;

	foreach ( $course['modules'] as $module ) {
		$lesson_count = count( $module['lessons'] );
		$completed    = 0;
		foreach ( $module['lessons'] as $lesson ) {
			$status = $wpdb->get_var( $wpdb->prepare(
				"SELECT status FROM {$lp_table} WHERE user_id=%d AND lesson_id=%d",
				$user_id,
				(int) $lesson['id']
			) );
			if ( $status === 'COMPLETED' ) {
				$completed++;
			}
		}
		$lesson_score = $lesson_count > 0 ? ( $completed / $lesson_count ) * 50 : 50;

		$challenge_count = count( $module['challenges'] );
		$challenge_score = 50.0;
		if ( $challenge_count > 0 ) {
			$total_challenge = 0.0;
			foreach ( $module['challenges'] as $ch ) {
				$best = (int) $wpdb->get_var( $wpdb->prepare(
					"SELECT MAX(score) FROM {$cs_table} WHERE user_id=%d AND challenge_id=%d",
					$user_id,
					(int) $ch['id']
				) );
				$max_score = max( 1, (int) $ch['maxScore'] );
				$total_challenge += ( $best / $max_score ) * 100;
			}
			$challenge_score = ( $total_challenge / $challenge_count ) * 0.5;
		}

		$module_score = $lesson_score + $challenge_score;

		$wpdb->replace( $table, [
			'user_id'     => $user_id,
			'course_id'   => $course_id,
			'module_slug' => $module['slug'],
			'score'       => $module_score,
		] );

		$total_score += $module_score;
		$total_modules++;
	}

	$overall = $total_modules > 0 ? $total_score / $total_modules : 0;
	$wpdb->replace( $table, [
		'user_id'     => $user_id,
		'course_id'   => $course_id,
		'module_slug' => '__overall__',
		'score'       => $overall,
	] );
}
