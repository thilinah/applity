<?php
/**
 * REST routes for /wp-json/applity/v1. Mirrors the Express routes 1:1.
 *
 * Auth: WP cookie + nonce (REST default). For signup/login we don't require
 * existing auth.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/services/helpers.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/auth.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/course.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/progress.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/grade.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/invitation.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/languages.php';
require_once APPLITY_PLUGIN_DIR . 'includes/rest/execute.php';

function applity_register_rest_routes(): void {
	$ns = APPLITY_REST_NAMESPACE;

	// ─── AUTH ────────────────────────────────────────
	register_rest_route( $ns, '/auth/signup', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_signup',
		'permission_callback' => '__return_true',
	] );
	register_rest_route( $ns, '/auth/login', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_login',
		'permission_callback' => '__return_true',
	] );
	register_rest_route( $ns, '/auth/me', [
		'methods'             => 'GET',
		'callback'            => 'applity_rest_me',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/auth/logout', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_logout',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/auth/forgot-password', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_forgot_password',
		'permission_callback' => '__return_true',
	] );
	register_rest_route( $ns, '/auth/reset-password', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_reset_password',
		'permission_callback' => '__return_true',
	] );

	// ─── COURSES ─────────────────────────────────────
	register_rest_route( $ns, '/courses', [
		'methods'             => 'GET',
		'callback'            => fn() => rest_ensure_response( applity_list_courses() ),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/courses/(?P<id>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => applity_get_course( (int) $r['id'] ),
		'permission_callback' => 'applity_require_login',
	] );

	// ─── LESSONS ─────────────────────────────────────
	register_rest_route( $ns, '/lessons/(?P<id>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => applity_get_lesson( (int) $r['id'] ),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/lessons/(?P<lessonId>\d+)/steps', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => rest_ensure_response(
			applity_get_steps_for_lesson( (int) $r['lessonId'] )
		),
		'permission_callback' => 'applity_require_login',
	] );

	// ─── PROGRESS ────────────────────────────────────
	register_rest_route( $ns, '/progress/lesson', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_update_lesson_progress',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/progress/course/(?P<courseId>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => applity_get_course_progress(
			applity_current_user_id(),
			(int) $r['courseId']
		),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/progress/step/(?P<stepId>\d+)/complete', [
		'methods'             => 'POST',
		'callback'            => fn( WP_REST_Request $r ) => applity_complete_step(
			applity_current_user_id(),
			(int) $r['stepId']
		),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/progress/step/(?P<stepId>\d+)/attempt-failed', [
		'methods'             => 'POST',
		'callback'            => fn( WP_REST_Request $r ) => rest_ensure_response(
			applity_record_failed_attempt( applity_current_user_id(), (int) $r['stepId'] )
		),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/progress/steps/(?P<lessonId>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => rest_ensure_response(
			applity_get_step_progress( applity_current_user_id(), (int) $r['lessonId'] )
		),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/progress/challenge/(?P<challengeId>\d+)/submit', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_submit_challenge',
		'permission_callback' => 'applity_require_login',
	] );

	// ─── CHALLENGES ──────────────────────────────────
	// All challenge data (including test cases) is returned to the browser;
	// grading happens entirely client-side. The server only records what the
	// client reports plus the XP rule (full XP within 3 attempts, half after).
	register_rest_route( $ns, '/challenges', [
		'methods'             => 'GET',
		'callback'            => 'applity_rest_list_challenges',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/challenges/(?P<id>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => applity_get_challenge( (int) $r['id'] ),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/challenges/(?P<id>\d+)/submit', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_submit_standalone_challenge',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/challenges/(?P<id>\d+)/submissions', [
		'methods'             => 'GET',
		'callback'            => 'applity_rest_list_submissions',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/challenges/(?P<id>\d+)/submissions/(?P<sid>\d+)', [
		'methods'             => 'GET',
		'callback'            => 'applity_rest_get_submission',
		'permission_callback' => 'applity_require_login',
	] );

	// ─── TRAININGS ───────────────────────────────────
	// Guided walkthroughs of a challenge's solution (read-only code + robo
	// explanations). All content is public to logged-in users.
	register_rest_route( $ns, '/trainings', [
		'methods'             => 'GET',
		'callback'            => fn() => rest_ensure_response( applity_list_trainings() ),
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/trainings/(?P<id>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => applity_get_training( (int) $r['id'] ),
		'permission_callback' => 'applity_require_login',
	] );

	// ─── GRADES ──────────────────────────────────────
	register_rest_route( $ns, '/grades/course/(?P<courseId>\d+)', [
		'methods'             => 'GET',
		'callback'            => fn( WP_REST_Request $r ) => rest_ensure_response(
			applity_get_student_grades( applity_current_user_id(), (int) $r['courseId'] )
		),
		'permission_callback' => 'applity_require_login',
	] );

	// ─── INVITATIONS ─────────────────────────────────
	register_rest_route( $ns, '/invitations', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_create_invitation',
		'permission_callback' => applity_require_role( 'TEACHER' ),
	] );
	register_rest_route( $ns, '/invitations/accept', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_accept_invitation',
		'permission_callback' => 'applity_require_login',
	] );
	register_rest_route( $ns, '/invitations/students', [
		'methods'             => 'GET',
		'callback'            => fn() => rest_ensure_response( applity_get_teacher_students( applity_current_user_id() ) ),
		'permission_callback' => applity_require_role( 'TEACHER' ),
	] );

	// ─── CONFIG ──────────────────────────────────────
	register_rest_route( $ns, '/config', [
		'methods'             => 'GET',
		'callback'            => fn() => rest_ensure_response( [ 'languages' => applity_get_languages() ] ),
		'permission_callback' => '__return_true',
	] );

	// ─── EXECUTE (Rust) ──────────────────────────────
	register_rest_route( $ns, '/execute', [
		'methods'             => 'POST',
		'callback'            => 'applity_rest_execute_rust',
		'permission_callback' => 'applity_require_login',
	] );
}

// ─── CONTROLLER FUNCTIONS ───────────────────────────────────────

function applity_rest_signup( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$username = sanitize_text_field( (string) $r->get_param( 'username' ) );
	$email    = sanitize_email( (string) $r->get_param( 'email' ) );  // may be empty
	$password = (string) $r->get_param( 'password' );
	$name     = sanitize_text_field( (string) $r->get_param( 'name' ) );
	// Public signup is student-only; teacher/admin accounts are provisioned via wp-admin.
	$role     = 'STUDENT';

	if ( strlen( $username ) < 3 || strlen( $password ) < 6 || strlen( $name ) < 1 ) {
		return new WP_Error( 'applity_validation', 'Username, name and password are required.', [ 'status' => 400 ] );
	}

	$result = applity_signup( $username, $email, $password, $name, $role );
	if ( is_wp_error( $result ) ) {
		return $result;
	}
	return new WP_REST_Response( $result, 201 );
}

function applity_rest_login( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	// Accept `identifier` (the new field) and fall back to legacy `email` field
	// so any old client builds keep working through deploy.
	$identifier = sanitize_text_field( (string) ( $r->get_param( 'identifier' ) ?: $r->get_param( 'email' ) ) );
	$password   = (string) $r->get_param( 'password' );
	if ( $identifier === '' || $password === '' ) {
		return new WP_Error( 'applity_validation', 'Username/email and password are required.', [ 'status' => 400 ] );
	}
	$result = applity_login( $identifier, $password );
	if ( is_wp_error( $result ) ) {
		return $result;
	}
	return new WP_REST_Response( $result, 200 );
}

function applity_rest_me(): WP_REST_Response|WP_Error {
	$payload = applity_user_payload( applity_current_user_id() );
	if ( ! $payload ) {
		return new WP_Error( 'applity_not_found', 'User not found.', [ 'status' => 404 ] );
	}
	return new WP_REST_Response( $payload, 200 );
}

function applity_rest_logout(): WP_REST_Response {
	wp_logout();
	return new WP_REST_Response( [ 'ok' => true ], 200 );
}

function applity_rest_forgot_password( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$email = sanitize_email( (string) $r->get_param( 'email' ) );
	if ( ! is_email( $email ) ) {
		return new WP_Error( 'applity_validation', 'Enter a valid email address.', [ 'status' => 400 ] );
	}
	// Returns success-shape regardless of whether the email matches an account —
	// avoids leaking which addresses are registered.
	$result = applity_forgot_password( $email );
	return new WP_REST_Response( $result, 200 );
}

function applity_rest_reset_password( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$login    = sanitize_text_field( (string) $r->get_param( 'login' ) );
	$key      = sanitize_text_field( (string) $r->get_param( 'key' ) );
	$password = (string) $r->get_param( 'password' );
	if ( $login === '' || $key === '' ) {
		return new WP_Error( 'applity_validation', 'Missing reset token.', [ 'status' => 400 ] );
	}
	$result = applity_reset_password( $login, $key, $password );
	if ( is_wp_error( $result ) ) {
		return $result;
	}
	return new WP_REST_Response( $result, 200 );
}

function applity_rest_update_lesson_progress( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$lesson_id = (int) $r->get_param( 'lessonId' );
	$status    = (string) $r->get_param( 'status' );
	if ( ! in_array( $status, [ 'IN_PROGRESS', 'COMPLETED' ], true ) || $lesson_id <= 0 ) {
		return new WP_Error( 'applity_validation', 'Invalid payload.', [ 'status' => 400 ] );
	}
	return new WP_REST_Response(
		applity_update_lesson_progress( applity_current_user_id(), $lesson_id, $status ),
		200
	);
}

function applity_rest_submit_challenge( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$challenge_id = (int) $r['challengeId'];
	$code         = (string) $r->get_param( 'code' );
	$score        = (int) $r->get_param( 'score' );
	$passed       = (bool) $r->get_param( 'passed' );
	$results      = $r->get_param( 'results' );

	if ( $challenge_id <= 0 ) {
		return new WP_Error( 'applity_validation', 'Invalid challenge.', [ 'status' => 400 ] );
	}
	// Hard cap on what we'll write to the DB. Real student solutions are
	// kilobytes at most; anything bigger is junk or abuse. The challenge
	// table uses LONGTEXT (≈4GB) so without this cap a single user could
	// fill the disk.
	if ( strlen( $code ) > 50000 ) {
		return new WP_Error( 'applity_too_large', 'Your code is too long to submit (50KB max).', [ 'status' => 413 ] );
	}
	$results_json = wp_json_encode( $results );
	if ( $results_json !== false && strlen( $results_json ) > 20000 ) {
		return new WP_Error( 'applity_too_large', 'Test results payload is too large.', [ 'status' => 413 ] );
	}
	$submission = applity_submit_challenge( applity_current_user_id(), $challenge_id, $code, $score, $passed, $results );

	// Recalculate grades by walking up challenge → module → course.
	$challenge_post = get_post( $challenge_id );
	if ( $challenge_post ) {
		$module_id = (int) get_post_meta( $challenge_post->ID, '_applity_parent_id', true );
		$course_id = $module_id ? (int) get_post_meta( $module_id, '_applity_parent_id', true ) : 0;
		if ( $course_id ) {
			applity_recalculate_grades( applity_current_user_id(), $course_id );
		}
	}

	return new WP_REST_Response( $submission, 201 );
}

function applity_rest_create_invitation( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$course_id = (int) $r->get_param( 'courseId' );
	$max_uses  = $r->get_param( 'maxUses' );
	$expires_at = $r->get_param( 'expiresAt' );
	if ( $course_id <= 0 ) {
		return new WP_Error( 'applity_validation', 'Invalid courseId.', [ 'status' => 400 ] );
	}
	$payload = applity_create_invitation(
		applity_current_user_id(),
		$course_id,
		$max_uses !== null ? (int) $max_uses : null,
		$expires_at ? sanitize_text_field( (string) $expires_at ) : null
	);
	return new WP_REST_Response( $payload, 201 );
}

function applity_rest_accept_invitation( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$token  = sanitize_text_field( (string) $r->get_param( 'token' ) );
	if ( ! $token ) {
		return new WP_Error( 'applity_validation', 'Token required.', [ 'status' => 400 ] );
	}
	$result = applity_accept_invitation( $token, applity_current_user_id() );
	if ( is_wp_error( $result ) ) {
		return $result;
	}
	return new WP_REST_Response( $result, 200 );
}

// ─── Challenges (standalone listing + submission flow) ─────────────────

function applity_rest_list_challenges( WP_REST_Request $r ): WP_REST_Response {
	$filters = [];
	$lang = sanitize_text_field( (string) $r->get_param( 'language' ) );
	if ( $lang ) {
		$filters['language'] = $lang;
	}
	$min_age = $r->get_param( 'minAge' );
	if ( $min_age !== null && $min_age !== '' ) {
		$filters['minAge'] = (int) $min_age;
	}
	$user_age = $r->get_param( 'userAge' );
	if ( $user_age !== null && $user_age !== '' ) {
		$filters['userAge'] = (int) $user_age;
	}
	return new WP_REST_Response( applity_list_challenges( $filters ), 200 );
}

/**
 * Record a submission for a standalone challenge. The browser runs the user's
 * code against every test case (we ship them all upfront) and POSTs back:
 *   { code, passed: bool, results: [...] }
 *
 * Server computes XP per the rule:
 *   - Full maxScore on the first PASSED submission if attempts ≤ 3.
 *   - Half maxScore (floor) on the first PASSED submission if attempts ≥ 4.
 *   - 0 once XP has already been awarded for this challenge.
 *
 * Failed submissions still record (so attempts count up) but award no XP.
 */
function applity_rest_submit_standalone_challenge( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$challenge_id = (int) $r['id'];
	$code         = (string) $r->get_param( 'code' );
	$passed       = (bool) $r->get_param( 'passed' );
	$results      = $r->get_param( 'results' );

	$ch = get_post( $challenge_id );
	if ( ! $ch || $ch->post_type !== 'applity_challenge' ) {
		return new WP_Error( 'applity_not_found', 'Challenge not found.', [ 'status' => 404 ] );
	}
	if ( strlen( $code ) > 50000 ) {
		return new WP_Error( 'applity_too_large', 'Your code is too long to submit (50KB max).', [ 'status' => 413 ] );
	}
	$results_json = wp_json_encode( $results );
	if ( $results_json !== false && strlen( $results_json ) > 20000 ) {
		return new WP_Error( 'applity_too_large', 'Test results payload is too large.', [ 'status' => 413 ] );
	}

	$user_id   = applity_current_user_id();
	$max_score = (int) ( get_post_meta( $challenge_id, '_applity_max_score', true ) ?: 100 );

	$prior_attempts  = applity_count_challenge_submissions( $user_id, $challenge_id );
	$already_awarded = applity_has_passed_challenge( $user_id, $challenge_id );
	$attempt_number  = $prior_attempts + 1;     // this submission's number

	$xp_awarded = 0;
	if ( $passed && ! $already_awarded ) {
		$xp_awarded = $attempt_number <= 3 ? $max_score : (int) floor( $max_score / 2 );
	}

	$submission = applity_submit_challenge( $user_id, $challenge_id, $code, $xp_awarded, $passed, $results );

	return new WP_REST_Response( [
		'submission'    => $submission,
		'xpAwarded'     => $xp_awarded,
		'totalXp'       => (int) get_user_meta( $user_id, 'applity_xp', true ),
		'attemptNumber' => $attempt_number,
		// Tells the UI which tier the XP came from so it can say
		// "Solved in 2 attempts — full XP!" vs "Half XP this time".
		'fullXpEarned'  => $xp_awarded > 0 && $attempt_number <= 3,
		'halfXpEarned'  => $xp_awarded > 0 && $attempt_number > 3,
		'alreadyPassed' => $already_awarded,
	], 201 );
}

function applity_rest_list_submissions( WP_REST_Request $r ): WP_REST_Response {
	$challenge_id = (int) $r['id'];
	$user_id = applity_current_user_id();
	return new WP_REST_Response(
		applity_list_challenge_submissions( $user_id, $challenge_id, false ),
		200
	);
}

function applity_rest_get_submission( WP_REST_Request $r ): WP_REST_Response|WP_Error {
	$submission_id = (int) $r['sid'];
	$user_id = applity_current_user_id();
	$row = applity_get_challenge_submission( $user_id, $submission_id );
	if ( ! $row ) {
		return new WP_Error( 'applity_not_found', 'Submission not found.', [ 'status' => 404 ] );
	}
	return new WP_REST_Response( $row, 200 );
}
