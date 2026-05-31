<?php
/**
 * Per-user progress: lesson status, step completion + XP, challenge submission.
 * Mirrors server/src/services/progress.service.ts.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/class-activator.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/helpers.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/course.php';

function applity_progress_serialize_step_row( ?array $row ): ?array {
	if ( ! $row ) {
		return null;
	}
	return [
		'id'             => (string) $row['id'],
		'userId'         => (string) $row['user_id'],
		'stepId'         => (string) $row['step_id'],
		'completed'      => (bool) $row['completed'],
		'completedAt'    => $row['completed_at'] ? mysql2date( 'c', $row['completed_at'] ) : null,
		'failedAttempts' => (int) $row['failed_attempts'],
		'xpAwarded'      => (int) $row['xp_awarded'],
	];
}

function applity_progress_get_step_row( int $user_id, int $step_id ): ?array {
	global $wpdb;
	$table = Applity_Activator::table( 'step_progress' );
	$row   = $wpdb->get_row( $wpdb->prepare(
		"SELECT * FROM {$table} WHERE user_id=%d AND step_id=%d",
		$user_id,
		$step_id
	), ARRAY_A );
	return $row ?: null;
}

function applity_update_lesson_progress( int $user_id, int $lesson_id, string $status ): array {
	global $wpdb;
	$table = Applity_Activator::table( 'lesson_progress' );
	$existing = $wpdb->get_row( $wpdb->prepare(
		"SELECT * FROM {$table} WHERE user_id=%d AND lesson_id=%d",
		$user_id,
		$lesson_id
	), ARRAY_A );

	$completed_at = $status === 'COMPLETED' ? current_time( 'mysql', true ) : null;

	if ( $existing ) {
		$wpdb->update(
			$table,
			[ 'status' => $status, 'completed_at' => $completed_at ],
			[ 'id' => $existing['id'] ]
		);
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $existing['id'] ), ARRAY_A );
	} else {
		$wpdb->insert(
			$table,
			[ 'user_id' => $user_id, 'lesson_id' => $lesson_id, 'status' => $status, 'completed_at' => $completed_at ]
		);
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $wpdb->insert_id ), ARRAY_A );
	}

	return [
		'id'          => (string) $row['id'],
		'userId'      => (string) $row['user_id'],
		'lessonId'    => (string) $row['lesson_id'],
		'status'      => $row['status'],
		'completedAt' => $row['completed_at'] ? mysql2date( 'c', $row['completed_at'] ) : null,
	];
}

function applity_get_course_progress( int $user_id, int $course_id ): array|WP_Error {
	$course = applity_get_course( $course_id );
	if ( is_wp_error( $course ) ) {
		return $course;
	}

	global $wpdb;
	$lp_table = Applity_Activator::table( 'lesson_progress' );
	$cs_table = Applity_Activator::table( 'challenge_submission' );

	foreach ( $course['modules'] as &$module ) {
		foreach ( $module['lessons'] as &$lesson ) {
			$progress = $wpdb->get_row( $wpdb->prepare(
				"SELECT * FROM {$lp_table} WHERE user_id=%d AND lesson_id=%d",
				$user_id,
				(int) $lesson['id']
			), ARRAY_A );
			// Self-heal: if the lesson isn't marked complete but all its steps
			// actually are (a completion request was lost — e.g. a client crash
			// or dropped request), mark it now so the next lesson unlocks on
			// this very load instead of staying stuck behind it.
			if ( ( ! $progress || $progress['status'] !== 'COMPLETED' )
				&& applity_maybe_complete_lesson( $user_id, (int) $lesson['id'] ) ) {
				$progress = $wpdb->get_row( $wpdb->prepare(
					"SELECT * FROM {$lp_table} WHERE user_id=%d AND lesson_id=%d",
					$user_id,
					(int) $lesson['id']
				), ARRAY_A );
			}
			$lesson['progress'] = $progress ? [ [
				'status' => $progress['status'],
				'completedAt' => $progress['completed_at'] ? mysql2date( 'c', $progress['completed_at'] ) : null,
			] ] : [];
		}
		foreach ( $module['challenges'] as &$challenge ) {
			$row = $wpdb->get_row( $wpdb->prepare(
				"SELECT * FROM {$cs_table} WHERE user_id=%d AND challenge_id=%d ORDER BY submitted_at DESC LIMIT 1",
				$user_id,
				(int) $challenge['id']
			), ARRAY_A );
			$challenge['submissions'] = $row ? [ [
				'score'  => (int) $row['score'],
				'passed' => (bool) $row['passed'],
				'submittedAt' => mysql2date( 'c', $row['submitted_at'] ),
			] ] : [];
		}
	}

	return $course;
}

/**
 * Mark a lesson COMPLETED iff every one of its (published) steps is completed for
 * this user. Idempotent and safe to call repeatedly. This is what lets a stranded
 * lesson self-heal: if a step-completion request was lost (e.g. a client crash or
 * a network failure interrupted the final step), re-running any step — or just
 * re-loading the module — re-checks and completes the lesson.
 *
 * Returns true if the lesson is now complete.
 */
function applity_maybe_complete_lesson( int $user_id, int $lesson_id ): bool {
	global $wpdb;
	$table         = Applity_Activator::table( 'step_progress' );
	$sibling_steps = applity_children( 'applity_step', $lesson_id );
	$sibling_ids   = array_map( fn( $s ) => $s->ID, $sibling_steps );
	if ( ! $sibling_ids ) {
		return false; // Step-less lessons are completed explicitly, not auto.
	}
	$placeholders    = implode( ',', array_fill( 0, count( $sibling_ids ), '%d' ) );
	$params          = array_merge( [ $user_id ], $sibling_ids );
	$completed_count = (int) $wpdb->get_var( $wpdb->prepare(
		"SELECT COUNT(DISTINCT step_id) FROM {$table} WHERE completed=1 AND user_id=%d AND step_id IN ({$placeholders})",
		$params
	) );
	if ( $completed_count >= count( $sibling_ids ) ) {
		applity_update_lesson_progress( $user_id, $lesson_id, 'COMPLETED' );
		return true;
	}
	return false;
}

function applity_complete_step( int $user_id, int $step_id ): array|WP_Error {
	$step_post = get_post( $step_id );
	if ( ! $step_post || $step_post->post_type !== 'applity_step' ) {
		return new WP_Error( 'applity_not_found', 'Step not found.', [ 'status' => 404 ] );
	}
	$lesson_id = (int) get_post_meta( $step_post->ID, '_applity_parent_id', true );
	$step_xp   = (int) ( get_post_meta( $step_post->ID, '_applity_xp', true ) ?: 2 );

	$existing = applity_progress_get_step_row( $user_id, $step_id );

	if ( $existing && $existing['completed'] ) {
		// Step was already done — but still re-check the lesson. A previous
		// completion request may have died before marking the lesson (e.g. a
		// client crash or dropped request), so re-running any step recovers it.
		applity_maybe_complete_lesson( $user_id, $lesson_id );
		return [
			'progress'         => applity_progress_serialize_step_row( $existing ),
			'xpAwarded'        => 0,
			'totalXp'          => (int) get_user_meta( $user_id, 'applity_xp', true ),
			'alreadyCompleted' => true,
		];
	}

	$failed_attempts = $existing ? (int) $existing['failed_attempts'] : 0;
	$xp_awarded      = $failed_attempts > 0 ? (int) floor( $step_xp / 2 ) : $step_xp;

	global $wpdb;
	$table = Applity_Activator::table( 'step_progress' );
	$completed_at = current_time( 'mysql', true );

	if ( $existing ) {
		$wpdb->update(
			$table,
			[ 'completed' => 1, 'completed_at' => $completed_at, 'xp_awarded' => $xp_awarded ],
			[ 'id' => $existing['id'] ]
		);
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $existing['id'] ), ARRAY_A );
	} else {
		$wpdb->insert(
			$table,
			[
				'user_id'        => $user_id,
				'step_id'        => $step_id,
				'completed'      => 1,
				'completed_at'   => $completed_at,
				'failed_attempts' => 0,
				'xp_awarded'     => $xp_awarded,
			]
		);
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $wpdb->insert_id ), ARRAY_A );
	}

	// Auto-complete the lesson if all sibling steps are now done.
	applity_maybe_complete_lesson( $user_id, $lesson_id );

	$total_xp = (int) get_user_meta( $user_id, 'applity_xp', true ) + $xp_awarded;
	update_user_meta( $user_id, 'applity_xp', $total_xp );

	return [
		'progress'         => applity_progress_serialize_step_row( $row ),
		'xpAwarded'        => $xp_awarded,
		'totalXp'          => $total_xp,
		'alreadyCompleted' => false,
	];
}

function applity_record_failed_attempt( int $user_id, int $step_id ): array {
	$existing = applity_progress_get_step_row( $user_id, $step_id );
	if ( $existing && $existing['completed'] ) {
		return applity_progress_serialize_step_row( $existing );
	}

	global $wpdb;
	$table = Applity_Activator::table( 'step_progress' );
	if ( $existing ) {
		$wpdb->update(
			$table,
			[ 'failed_attempts' => ( (int) $existing['failed_attempts'] ) + 1 ],
			[ 'id' => $existing['id'] ]
		);
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $existing['id'] ), ARRAY_A );
	} else {
		$wpdb->insert( $table, [
			'user_id'        => $user_id,
			'step_id'        => $step_id,
			'failed_attempts' => 1,
		] );
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $wpdb->insert_id ), ARRAY_A );
	}
	return applity_progress_serialize_step_row( $row );
}

function applity_get_step_progress( int $user_id, int $lesson_id ): array {
	$steps = applity_children( 'applity_step', $lesson_id );
	return array_map( function ( $step ) use ( $user_id ) {
		$row = applity_progress_get_step_row( $user_id, $step->ID );
		$payload = applity_serialize_step( $step );
		$payload['progress'] = $row ? [ [ 'completed' => (bool) $row['completed'] ] ] : [];
		return $payload;
	}, $steps );
}

/**
 * Count this user's submissions for a challenge.
 */
function applity_count_challenge_submissions( int $user_id, int $challenge_id ): int {
	global $wpdb;
	$table = Applity_Activator::table( 'challenge_submission' );
	return (int) $wpdb->get_var( $wpdb->prepare(
		"SELECT COUNT(*) FROM {$table} WHERE user_id=%d AND challenge_id=%d",
		$user_id,
		$challenge_id
	) );
}

/**
 * Has this user already passed (and been awarded XP for) this challenge?
 * We only award XP once per challenge.
 */
function applity_has_passed_challenge( int $user_id, int $challenge_id ): bool {
	global $wpdb;
	$table = Applity_Activator::table( 'challenge_submission' );
	return (bool) $wpdb->get_var( $wpdb->prepare(
		"SELECT 1 FROM {$table} WHERE user_id=%d AND challenge_id=%d AND passed=1 LIMIT 1",
		$user_id,
		$challenge_id
	) );
}

/**
 * Persist a single submission row. The caller decides whether the
 * submission passed and how much XP to award — we just write it down.
 */
function applity_submit_challenge( int $user_id, int $challenge_id, string $code, int $score, bool $passed, $results ): array {
	global $wpdb;
	$table = Applity_Activator::table( 'challenge_submission' );
	$wpdb->insert( $table, [
		'user_id'     => $user_id,
		'challenge_id' => $challenge_id,
		'code'        => $code,
		'score'       => $score,
		'passed'      => $passed ? 1 : 0,
		'results'     => wp_json_encode( $results ),
		'submitted_at' => current_time( 'mysql', true ),
	] );
	$id = (int) $wpdb->insert_id;

	if ( $score > 0 ) {
		$total_xp = (int) get_user_meta( $user_id, 'applity_xp', true ) + $score;
		update_user_meta( $user_id, 'applity_xp', $total_xp );
	}

	$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$table} WHERE id=%d", $id ), ARRAY_A );
	return [
		'id'           => (string) $row['id'],
		'userId'       => (string) $row['user_id'],
		'challengeId'  => (string) $row['challenge_id'],
		'code'         => (string) $row['code'],
		'score'        => (int) $row['score'],
		'passed'       => (bool) $row['passed'],
		'results'      => $row['results'] ? json_decode( $row['results'], true ) : null,
		'submittedAt'  => mysql2date( 'c', $row['submitted_at'] ),
	];
}

/**
 * List a user's submissions for a challenge, newest first.
 * Caller decides whether to include code (full list pages skip code to keep
 * payload small; the single-submission endpoint includes it).
 */
function applity_list_challenge_submissions( int $user_id, int $challenge_id, bool $with_code = false ): array {
	global $wpdb;
	$table = Applity_Activator::table( 'challenge_submission' );
	$rows  = $wpdb->get_results( $wpdb->prepare(
		"SELECT * FROM {$table} WHERE user_id=%d AND challenge_id=%d ORDER BY submitted_at DESC",
		$user_id,
		$challenge_id
	), ARRAY_A );
	return array_map( function ( $r ) use ( $with_code ) {
		$out = [
			'id'          => (string) $r['id'],
			'userId'      => (string) $r['user_id'],
			'challengeId' => (string) $r['challenge_id'],
			'score'       => (int) $r['score'],
			'passed'      => (bool) $r['passed'],
			'results'     => $r['results'] ? json_decode( $r['results'], true ) : null,
			'submittedAt' => mysql2date( 'c', $r['submitted_at'] ),
		];
		if ( $with_code ) {
			$out['code'] = (string) $r['code'];
		}
		return $out;
	}, $rows );
}

function applity_get_challenge_submission( int $user_id, int $submission_id ): ?array {
	global $wpdb;
	$table = Applity_Activator::table( 'challenge_submission' );
	$row   = $wpdb->get_row( $wpdb->prepare(
		"SELECT * FROM {$table} WHERE id=%d AND user_id=%d",
		$submission_id,
		$user_id
	), ARRAY_A );
	if ( ! $row ) {
		return null;
	}
	return [
		'id'          => (string) $row['id'],
		'userId'      => (string) $row['user_id'],
		'challengeId' => (string) $row['challenge_id'],
		'code'        => (string) $row['code'],
		'score'       => (int) $row['score'],
		'passed'      => (bool) $row['passed'],
		'results'     => $row['results'] ? json_decode( $row['results'], true ) : null,
		'submittedAt' => mysql2date( 'c', $row['submitted_at'] ),
	];
}
