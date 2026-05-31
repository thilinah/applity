<?php
/**
 * Course / module / lesson / step / challenge read service. Content lives in
 * CPTs; parent/child is by _applity_parent_id post meta.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/services/helpers.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/languages.php';

/**
 * Fetch all child posts of a given parent (by _applity_parent_id meta), ordered
 * by _applity_sort_order ASC. Returns WP_Post[] (not serialized).
 */
function applity_children( string $post_type, int $parent_id ): array {
	$q = new WP_Query( [
		'post_type'      => $post_type,
		'post_status'    => 'publish',
		'posts_per_page' => -1,
		'meta_query'     => [
			[ 'key' => '_applity_parent_id', 'value' => $parent_id ],
		],
		'orderby'        => 'meta_value_num',
		'meta_key'       => '_applity_sort_order',
		'order'          => 'ASC',
		'no_found_rows'  => true,
	] );
	return $q->posts;
}

function applity_serialize_course( WP_Post $course, bool $with_children = true ): array {
	$language = get_post_meta( $course->ID, '_applity_language', true ) ?: 'python';
	$payload  = [
		'id'           => (string) $course->ID,
		'title'        => $course->post_title,
		'slug'         => get_post_meta( $course->ID, '_applity_slug', true ) ?: $course->post_name,
		'description'  => get_post_meta( $course->ID, '_applity_description', true ) ?: $course->post_content,
		'coverImage'   => get_post_meta( $course->ID, '_applity_cover_image', true ) ?: null,
		'language'     => $language,
		'lockLessons'  => (bool) get_post_meta( $course->ID, '_applity_lock_lessons', true ),
		'isPublished'  => (bool) get_post_meta( $course->ID, '_applity_is_published', true ),
		// Minimum recommended age in years. 0 / unset means "no minimum specified".
		'minAge'       => (int) get_post_meta( $course->ID, '_applity_min_age', true ),
		'sortOrder'    => (int) get_post_meta( $course->ID, '_applity_sort_order', true ),
		// Recommended skill level: BEGINNER | INTERMEDIATE | ADVANCED (null if unset).
		'difficulty'   => get_post_meta( $course->ID, '_applity_difficulty', true ) ?: null,
	];
	if ( $with_children ) {
		$modules = array_map(
			fn( $m ) => applity_serialize_module( $m, true ),
			applity_children( 'applity_module', $course->ID )
		);
		$payload['modules'] = $modules;
	}
	return $payload;
}

function applity_serialize_module( WP_Post $module, bool $with_children = true ): array {
	$payload = [
		'id'             => (string) $module->ID,
		'title'          => $module->post_title,
		'slug'           => get_post_meta( $module->ID, '_applity_slug', true ) ?: $module->post_name,
		'description'    => get_post_meta( $module->ID, '_applity_description', true ) ?: '',
		'quickReference' => get_post_meta( $module->ID, '_applity_quick_reference', true ) ?: '',
		'sortOrder'      => (int) get_post_meta( $module->ID, '_applity_sort_order', true ),
	];
	if ( $with_children ) {
		$payload['lessons']    = array_map( 'applity_serialize_lesson', applity_children( 'applity_lesson', $module->ID ) );
		$payload['challenges'] = array_map( 'applity_serialize_challenge', applity_children( 'applity_challenge', $module->ID ) );
	}
	return $payload;
}

function applity_serialize_lesson( WP_Post $lesson, bool $with_steps = false ): array {
	$payload = [
		'id'          => (string) $lesson->ID,
		'title'       => $lesson->post_title,
		'slug'        => get_post_meta( $lesson->ID, '_applity_slug', true ) ?: $lesson->post_name,
		'content'     => $lesson->post_content,
		'starterCode' => get_post_meta( $lesson->ID, '_applity_starter_code', true ) ?: null,
		'coachTip'    => get_post_meta( $lesson->ID, '_applity_coach_tip', true ) ?: '',
		'sortOrder'   => (int) get_post_meta( $lesson->ID, '_applity_sort_order', true ),
	];
	if ( $with_steps ) {
		$payload['steps'] = array_map( 'applity_serialize_step', applity_children( 'applity_step', $lesson->ID ) );
	}
	return $payload;
}

function applity_serialize_step( WP_Post $step ): array {
	return [
		'id'             => (string) $step->ID,
		'title'          => $step->post_title,
		'instructions'   => get_post_meta( $step->ID, '_applity_instructions', true ) ?: $step->post_content,
		'starterCode'    => get_post_meta( $step->ID, '_applity_starter_code', true ) ?: null,
		'expectedOutput' => get_post_meta( $step->ID, '_applity_expected_output', true ) ?: '',
		'hint'           => get_post_meta( $step->ID, '_applity_hint', true ) ?: null,
		'codeCheck'      => applity_decode_meta_json( $step->ID, '_applity_code_check' ),
		'xp'             => (int) ( get_post_meta( $step->ID, '_applity_xp', true ) ?: 2 ),
		'sortOrder'      => (int) get_post_meta( $step->ID, '_applity_sort_order', true ),
	];
}

/**
 * Serialize a challenge. ALL test cases are returned — the client decides
 * which are "visible" for pre-submission testing (the first
 * _applity_visible_test_count, default 3) and which are hidden in the UI.
 * Grading happens entirely in the browser; the server just records what the
 * client reports plus the XP rule.
 */
function applity_serialize_challenge( WP_Post $ch, bool $include_hidden = true ): array {
	$test_cases_raw = get_post_meta( $ch->ID, '_applity_test_cases', true );
	$test_cases     = $test_cases_raw ? json_decode( $test_cases_raw, true ) : [];
	$test_cases     = is_array( $test_cases ) ? $test_cases : [];

	$visible_count  = (int) ( get_post_meta( $ch->ID, '_applity_visible_test_count', true ) ?: 3 );
	if ( $visible_count < 0 ) {
		$visible_count = 0;
	}

	return [
		'id'                 => (string) $ch->ID,
		'title'              => $ch->post_title,
		'slug'               => get_post_meta( $ch->ID, '_applity_slug', true ) ?: $ch->post_name,
		'description'        => get_post_meta( $ch->ID, '_applity_description', true ) ?: $ch->post_content,
		'difficulty'         => get_post_meta( $ch->ID, '_applity_difficulty', true ) ?: 'EASY',
		'starterCode'        => get_post_meta( $ch->ID, '_applity_starter_code', true ) ?: '',
		'testCases'          => $test_cases,
		'visibleTestCount'   => $visible_count,
		'totalTestCount'     => count( $test_cases ),
		'maxScore'           => (int) ( get_post_meta( $ch->ID, '_applity_max_score', true ) ?: 100 ),
		'sortOrder'          => (int) get_post_meta( $ch->ID, '_applity_sort_order', true ),
		'language'           => get_post_meta( $ch->ID, '_applity_language', true ) ?: 'python',
		'minAge'             => (int) get_post_meta( $ch->ID, '_applity_min_age', true ),
		'functionName'       => get_post_meta( $ch->ID, '_applity_function_name', true ) ?: '',
		'topic'              => get_post_meta( $ch->ID, '_applity_topic', true ) ?: '',
		// Optional guided walkthrough. The id (if any) lets the challenge UI
		// show a "Walk me through" button linking to /trainings?id=…
		'trainingId'         => applity_training_id_for_challenge( $ch->ID ),
	];
}

/**
 * Find the training (if any) attached to a challenge — a training whose
 * _applity_parent_id points at the challenge. Returns the id as a string, or
 * null when the challenge has no training.
 */
function applity_training_id_for_challenge( int $challenge_id ): ?string {
	$q = new WP_Query( [
		'post_type'      => 'applity_training',
		'post_status'    => 'publish',
		'posts_per_page' => 1,
		'fields'         => 'ids',
		'meta_query'     => [ [ 'key' => '_applity_parent_id', 'value' => $challenge_id ] ],
		'no_found_rows'  => true,
	] );
	return $q->posts ? (string) $q->posts[0] : null;
}

/**
 * Serialize a training: its ordered code/explanation segments plus the robo
 * intro line. `challengeId` is the challenge it walks through.
 */
function applity_serialize_training( WP_Post $tr ): array {
	$segments_raw = get_post_meta( $tr->ID, '_applity_segments', true );
	$segments     = $segments_raw ? json_decode( $segments_raw, true ) : [];
	$segments     = is_array( $segments ) ? $segments : [];

	$challenge_id = (int) get_post_meta( $tr->ID, '_applity_parent_id', true );
	$challenge    = $challenge_id ? get_post( $challenge_id ) : null;

	return [
		'id'             => (string) $tr->ID,
		'title'          => $tr->post_title,
		'slug'           => get_post_meta( $tr->ID, '_applity_slug', true ) ?: $tr->post_name,
		'challengeId'    => $challenge_id ? (string) $challenge_id : null,
		'challengeTitle' => $challenge ? $challenge->post_title : '',
		'language'       => get_post_meta( $tr->ID, '_applity_language', true ) ?: 'python',
		'description'    => get_post_meta( $tr->ID, '_applity_description', true ) ?: '',
		'intro'          => get_post_meta( $tr->ID, '_applity_intro', true ) ?: '',
		'summary'        => get_post_meta( $tr->ID, '_applity_summary', true ) ?: '',
		'segments'       => $segments,
		'sortOrder'      => (int) get_post_meta( $tr->ID, '_applity_sort_order', true ),
	];
}

/** List every training, for the Trainings menu. */
function applity_list_trainings(): array {
	$q = new WP_Query( [
		'post_type'      => 'applity_training',
		'post_status'    => 'publish',
		'posts_per_page' => -1,
		'orderby'        => 'meta_value_num',
		'meta_key'       => '_applity_sort_order',
		'order'          => 'ASC',
		'no_found_rows'  => true,
	] );
	$out = [];
	foreach ( $q->posts as $tr ) {
		$lang = get_post_meta( $tr->ID, '_applity_language', true ) ?: 'python';
		if ( ! applity_is_language_enabled( $lang ) ) {
			continue;
		}
		$out[] = applity_serialize_training( $tr );
	}
	return $out;
}

function applity_get_training( int $training_id ): array|WP_Error {
	$tr = get_post( $training_id );
	if ( ! $tr || $tr->post_type !== 'applity_training' ) {
		return new WP_Error( 'applity_not_found', 'Training not found.', [ 'status' => 404 ] );
	}
	return applity_serialize_training( $tr );
}

/**
 * List all standalone challenges (challenges with no module parent) plus
 * any module-attached challenges. Optionally filter by language and/or
 * maximum age (returns challenges where minAge <= $user_age).
 *
 * Hidden test cases are stripped — this output is safe for /challenges
 * listings and the challenge picker.
 */
function applity_list_challenges( array $filters = [] ): array {
	$q = new WP_Query( [
		'post_type'      => 'applity_challenge',
		'post_status'    => 'publish',
		'posts_per_page' => -1,
		'orderby'        => 'meta_value_num',
		'meta_key'       => '_applity_sort_order',
		'order'          => 'ASC',
		'no_found_rows'  => true,
	] );

	$language = isset( $filters['language'] ) ? (string) $filters['language'] : '';
	$user_age = isset( $filters['userAge'] ) ? (int) $filters['userAge'] : 0;
	$min_age  = isset( $filters['minAge'] ) ? (int) $filters['minAge'] : -1;

	$out = [];
	foreach ( $q->posts as $ch ) {
		$ch_lang = get_post_meta( $ch->ID, '_applity_language', true ) ?: 'python';
		if ( ! applity_is_language_enabled( $ch_lang ) ) {
			continue;
		}
		if ( $language && $ch_lang !== $language ) {
			continue;
		}
		$ch_min_age = (int) get_post_meta( $ch->ID, '_applity_min_age', true );
		if ( $user_age > 0 && $ch_min_age > 0 && $ch_min_age > $user_age ) {
			continue;
		}
		if ( $min_age >= 0 && $ch_min_age !== $min_age ) {
			continue;
		}
		// Only surface function-style challenges in the picker. Legacy
		// module-attached challenges (no _applity_function_name) still
		// exist but the new UI is built around the function-stub flow.
		if ( ! get_post_meta( $ch->ID, '_applity_function_name', true ) ) {
			continue;
		}
		$out[] = applity_serialize_challenge( $ch, true );
	}
	return $out;
}

function applity_get_challenge( int $challenge_id ): array|WP_Error {
	$ch = get_post( $challenge_id );
	if ( ! $ch || $ch->post_type !== 'applity_challenge' ) {
		return new WP_Error( 'applity_not_found', 'Challenge not found.', [ 'status' => 404 ] );
	}
	$language = get_post_meta( $ch->ID, '_applity_language', true ) ?: 'python';
	if ( ! applity_is_language_enabled( $language ) ) {
		return new WP_Error( 'applity_not_found', 'Challenge not found.', [ 'status' => 404 ] );
	}
	return applity_serialize_challenge( $ch, true );
}

/**
 * Public list — only published courses for languages that are enabled.
 */
function applity_list_courses(): array {
	$q = new WP_Query( [
		'post_type'      => 'applity_course',
		'post_status'    => 'publish',
		'posts_per_page' => -1,
		'orderby'        => 'meta_value_num',
		'meta_key'       => '_applity_sort_order',
		'order'          => 'ASC',
		'no_found_rows'  => true,
	] );

	$out = [];
	foreach ( $q->posts as $course ) {
		$language = get_post_meta( $course->ID, '_applity_language', true ) ?: 'python';
		if ( ! applity_is_language_enabled( $language ) ) {
			continue;
		}
		if ( ! get_post_meta( $course->ID, '_applity_is_published', true ) ) {
			continue;
		}
		$out[] = applity_serialize_course( $course, true );
	}
	return $out;
}

function applity_get_course( int $course_id ): array|WP_Error {
	$course = get_post( $course_id );
	if ( ! $course || $course->post_type !== 'applity_course' ) {
		return new WP_Error( 'applity_not_found', 'Course not found.', [ 'status' => 404 ] );
	}
	$language = get_post_meta( $course->ID, '_applity_language', true ) ?: 'python';
	if ( ! applity_is_language_enabled( $language ) ) {
		return new WP_Error( 'applity_not_found', 'Course not found.', [ 'status' => 404 ] );
	}
	return applity_serialize_course( $course, true );
}

function applity_get_lesson( int $lesson_id ): array|WP_Error {
	$lesson = get_post( $lesson_id );
	if ( ! $lesson || $lesson->post_type !== 'applity_lesson' ) {
		return new WP_Error( 'applity_not_found', 'Lesson not found.', [ 'status' => 404 ] );
	}
	$module_id = (int) get_post_meta( $lesson->ID, '_applity_parent_id', true );
	$module    = get_post( $module_id );
	$course_id = $module ? (int) get_post_meta( $module->ID, '_applity_parent_id', true ) : 0;
	$course    = $course_id ? get_post( $course_id ) : null;
	$language  = $course ? ( get_post_meta( $course->ID, '_applity_language', true ) ?: 'python' ) : 'python';
	if ( ! applity_is_language_enabled( $language ) ) {
		return new WP_Error( 'applity_not_found', 'Lesson not found.', [ 'status' => 404 ] );
	}

	$payload                = applity_serialize_lesson( $lesson, true );
	$payload['module']      = $module ? array_merge( applity_serialize_module( $module, false ), [
		'course' => $course ? [ 'id' => (string) $course->ID, 'language' => $language ] : null,
		// Lightweight sibling list so the lesson page can offer a "next lesson"
		// button (ordered by sort_order). No steps/content — just navigation.
		'lessons' => array_map(
			fn( $l ) => [
				'id'        => (string) $l->ID,
				'title'     => $l->post_title,
				'sortOrder' => (int) get_post_meta( $l->ID, '_applity_sort_order', true ),
			],
			applity_children( 'applity_lesson', $module->ID )
		),
		// Module challenge(s), so the last lesson can offer a "Next Challenge" button.
		'challenges' => array_map(
			fn( $c ) => [
				'id'        => (string) $c->ID,
				'title'     => $c->post_title,
				'sortOrder' => (int) get_post_meta( $c->ID, '_applity_sort_order', true ),
			],
			applity_children( 'applity_challenge', $module->ID )
		),
	] ) : null;
	return $payload;
}

function applity_get_steps_for_lesson( int $lesson_id ): array {
	return array_map( 'applity_serialize_step', applity_children( 'applity_step', $lesson_id ) );
}
