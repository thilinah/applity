<?php
/**
 * Custom post types for Applity content. Hierarchy is course → module →
 * lesson → step, plus challenges attached to modules. Parent/child is tracked
 * with a `_applity_parent_id` post meta on each child so we can index on it.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function applity_register_cpts(): void {
	$base_args = [
		'public'              => false,
		'show_ui'             => true,
		'show_in_menu'        => true,
		'show_in_rest'        => true,
		'supports'            => [ 'title', 'editor', 'custom-fields', 'page-attributes' ],
		'has_archive'         => false,
		'exclude_from_search' => true,
		'menu_icon'           => 'dashicons-welcome-learn-more',
	];

	register_post_type( 'applity_course', array_merge( $base_args, [
		'labels' => [
			'name'          => 'Applity Courses',
			'singular_name' => 'Course',
			'menu_name'     => 'Applity',
		],
		'menu_position' => 30,
	] ) );

	register_post_type( 'applity_module', array_merge( $base_args, [
		'labels' => [
			'name'          => 'Modules',
			'singular_name' => 'Module',
		],
		'show_in_menu' => 'edit.php?post_type=applity_course',
	] ) );

	register_post_type( 'applity_lesson', array_merge( $base_args, [
		'labels' => [
			'name'          => 'Lessons',
			'singular_name' => 'Lesson',
		],
		'show_in_menu' => 'edit.php?post_type=applity_course',
	] ) );

	register_post_type( 'applity_step', array_merge( $base_args, [
		'labels' => [
			'name'          => 'Steps',
			'singular_name' => 'Step',
		],
		'show_in_menu' => 'edit.php?post_type=applity_course',
	] ) );

	register_post_type( 'applity_challenge', array_merge( $base_args, [
		'labels' => [
			'name'          => 'Challenges',
			'singular_name' => 'Challenge',
		],
		'show_in_menu' => 'edit.php?post_type=applity_course',
	] ) );

	// A training is an optional guided walkthrough attached 1:1 to a challenge
	// (via _applity_parent_id = challenge ID). It shows the solution code as a
	// read-only set of clickable segments, each with a robo explanation.
	register_post_type( 'applity_training', array_merge( $base_args, [
		'labels' => [
			'name'          => 'Trainings',
			'singular_name' => 'Training',
		],
		'show_in_menu' => 'edit.php?post_type=applity_course',
	] ) );

	// Common meta keys (shown_in_rest=true so the block editor can read them).
	$register = function ( string $post_type, string $key, string $type = 'string' ) {
		register_post_meta( $post_type, $key, [
			'type'         => $type,
			'single'       => true,
			'show_in_rest' => true,
			'auth_callback' => fn() => current_user_can( 'edit_posts' ),
		] );
	};

	foreach ( [ 'applity_course', 'applity_module', 'applity_lesson', 'applity_step', 'applity_challenge', 'applity_training' ] as $pt ) {
		$register( $pt, '_applity_parent_id', 'integer' );
		$register( $pt, '_applity_slug', 'string' );
		$register( $pt, '_applity_sort_order', 'integer' );
	}

	$register( 'applity_module', '_applity_description', 'string' );
	$register( 'applity_module', '_applity_quick_reference', 'string' );

	$register( 'applity_course', '_applity_language', 'string' );
	$register( 'applity_course', '_applity_lock_lessons', 'boolean' );
	$register( 'applity_course', '_applity_cover_image', 'string' );
	$register( 'applity_course', '_applity_is_published', 'boolean' );
	$register( 'applity_course', '_applity_min_age', 'integer' );
	$register( 'applity_course', '_applity_description', 'string' );
	// Recommended skill level: BEGINNER | INTERMEDIATE | ADVANCED.
	$register( 'applity_course', '_applity_difficulty', 'string' );

	$register( 'applity_lesson', '_applity_starter_code', 'string' );
	$register( 'applity_lesson', '_applity_coach_tip', 'string' );

	$register( 'applity_step', '_applity_instructions', 'string' );
	$register( 'applity_step', '_applity_starter_code', 'string' );
	$register( 'applity_step', '_applity_expected_output', 'string' );
	$register( 'applity_step', '_applity_hint', 'string' );
	$register( 'applity_step', '_applity_code_check', 'string' );
	$register( 'applity_step', '_applity_xp', 'integer' );

	$register( 'applity_challenge', '_applity_difficulty', 'string' );
	$register( 'applity_challenge', '_applity_starter_code', 'string' );
	$register( 'applity_challenge', '_applity_test_cases', 'string' );
	$register( 'applity_challenge', '_applity_max_score', 'integer' );
	$register( 'applity_challenge', '_applity_description', 'string' );
	// Standalone-challenge metadata. Challenges can either be attached to a
	// module (legacy, via _applity_parent_id) or stand alone with their own
	// language + minimum recommended age.
	$register( 'applity_challenge', '_applity_language', 'string' );
	$register( 'applity_challenge', '_applity_min_age', 'integer' );
	// Function-style challenges: name of the function the student must
	// implement, and how many of the test cases are visible to the user
	// before submission (default = 3).
	$register( 'applity_challenge', '_applity_function_name', 'string' );
	$register( 'applity_challenge', '_applity_visible_test_count', 'integer' );
	// Tags / topic — used for browsing.
	$register( 'applity_challenge', '_applity_topic', 'string' );

	// Training: guided walkthrough of a challenge's solution.
	$register( 'applity_training', '_applity_language', 'string' );
	$register( 'applity_training', '_applity_description', 'string' );
	// Robo's opening line; defaults to a "click the code" prompt if empty.
	$register( 'applity_training', '_applity_intro', 'string' );
	// Markdown overview of the whole solution, shown below the code box.
	$register( 'applity_training', '_applity_summary', 'string' );
	// JSON array of { code, explanation } segments, in display order. The full
	// code is the segments' `code` joined with newlines.
	$register( 'applity_training', '_applity_segments', 'string' );
}
