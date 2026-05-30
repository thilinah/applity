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

function applity_serialize_challenge( WP_Post $ch ): array {
	$test_cases_raw = get_post_meta( $ch->ID, '_applity_test_cases', true );
	$test_cases     = $test_cases_raw ? json_decode( $test_cases_raw, true ) : [];
	return [
		'id'          => (string) $ch->ID,
		'title'       => $ch->post_title,
		'description' => get_post_meta( $ch->ID, '_applity_description', true ) ?: $ch->post_content,
		'difficulty'  => get_post_meta( $ch->ID, '_applity_difficulty', true ) ?: 'EASY',
		'starterCode' => get_post_meta( $ch->ID, '_applity_starter_code', true ) ?: '',
		'testCases'   => is_array( $test_cases ) ? $test_cases : [],
		'maxScore'    => (int) ( get_post_meta( $ch->ID, '_applity_max_score', true ) ?: 100 ),
		'sortOrder'   => (int) get_post_meta( $ch->ID, '_applity_sort_order', true ),
	];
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
	] ) : null;
	return $payload;
}

function applity_get_steps_for_lesson( int $lesson_id ): array {
	return array_map( 'applity_serialize_step', applity_children( 'applity_step', $lesson_id ) );
}
