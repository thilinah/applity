<?php
/**
 * `wp applity seed` — seed demo users, badges, and a minimal Python course so
 * the WP install has something to look at out of the box.
 *
 * The full course data lives in TypeScript at server/prisma/seed*.ts. Porting
 * every lesson is a separate effort; this command gets the WP scaffold
 * functioning end-to-end. Re-running is idempotent (upsert by slug / email).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'WP_CLI' ) ) {
	return;
}

require_once APPLITY_PLUGIN_DIR . 'includes/class-activator.php';

class Applity_CLI {
	public function seed( $args, $assoc_args ): void {
		WP_CLI::log( 'Seeding Applity demo data…' );
		$this->seed_users();
		$this->seed_badges();
		$course_id = $this->seed_demo_course();
		WP_CLI::log( "Demo course id: {$course_id}" );
		WP_CLI::success( 'Done. Demo accounts: admin@applity.dev / admin123, teacher@applity.dev / teacher123, student@applity.dev / student123.' );
	}

	private function seed_users(): void {
		$users = [
			[ 'admin@applity.dev', 'admin123', 'Admin', 'administrator' ],
			[ 'teacher@applity.dev', 'teacher123', 'Demo Teacher', 'applity_teacher' ],
			[ 'student@applity.dev', 'student123', 'Demo Student', 'applity_student' ],
		];
		foreach ( $users as [ $email, $password, $name, $role ] ) {
			$existing = get_user_by( 'email', $email );
			if ( $existing ) {
				WP_CLI::log( "  · {$email} already exists" );
				continue;
			}
			$id = wp_insert_user( [
				'user_login'   => sanitize_user( strstr( $email, '@', true ), true ),
				'user_email'   => $email,
				'user_pass'    => $password,
				'display_name' => $name,
				'first_name'   => $name,
				'role'         => $role,
			] );
			if ( is_wp_error( $id ) ) {
				WP_CLI::warning( "  · Could not create {$email}: " . $id->get_error_message() );
				continue;
			}
			update_user_meta( $id, 'applity_xp', 0 );
			update_user_meta( $id, 'applity_streak_days', 0 );
			WP_CLI::log( "  · created {$email}" );
		}
	}

	private function seed_badges(): void {
		global $wpdb;
		$table = Applity_Activator::table( 'badge' );
		$badges = [
			[ 'First Steps', 'Complete your first lesson', 'rocket', [ 'type' => 'lessons_completed', 'count' => 1 ] ],
			[ 'Getting Started', 'Complete 5 lessons', 'star', [ 'type' => 'lessons_completed', 'count' => 5 ] ],
			[ 'Bug Squasher', 'Pass your first challenge', 'bug', [ 'type' => 'challenges_passed', 'count' => 1 ] ],
			[ 'Code Warrior', 'Earn 500 XP', 'trophy', [ 'type' => 'xp_earned', 'count' => 500 ] ],
			[ 'Streak Master', 'Maintain a 7-day streak', 'fire', [ 'type' => 'streak_days', 'count' => 7 ] ],
		];
		foreach ( $badges as [ $name, $description, $icon, $criteria ] ) {
			$existing = $wpdb->get_var( $wpdb->prepare( "SELECT id FROM {$table} WHERE name=%s", $name ) );
			if ( $existing ) {
				continue;
			}
			$wpdb->insert( $table, [
				'name'        => $name,
				'description' => $description,
				'icon'        => $icon,
				'criteria'    => wp_json_encode( $criteria ),
			] );
		}
	}

	/**
	 * Create or update a "Python Foundations (Demo)" course with one module,
	 * one lesson, two steps, and one challenge. Enough to exercise the SPA.
	 */
	private function seed_demo_course(): int {
		$course_id = $this->upsert_post( 'applity_course', 'python-foundations-demo', [
			'post_title' => 'Python Foundations (Demo)',
			'post_content' => 'A minimal demo course so the WordPress port has something to render. The full curriculum lives in server/prisma/seed*.ts and can be ported separately.',
		], [
			'_applity_slug'         => 'python-foundations-demo',
			'_applity_description'  => 'A minimal demo course so the WordPress port has something to render.',
			'_applity_language'     => 'python',
			'_applity_is_published' => 1,
			'_applity_lock_lessons' => 0,
			'_applity_sort_order'   => 1,
		] );

		$module_id = $this->upsert_post( 'applity_module', 'demo-foundations', [
			'post_title'   => 'Module 1: Foundations',
			'post_content' => '',
		], [
			'_applity_slug'        => 'demo-foundations',
			'_applity_parent_id'   => $course_id,
			'_applity_sort_order'  => 1,
		] );

		$lesson_id = $this->upsert_post( 'applity_lesson', 'demo-output', [
			'post_title'   => 'Output & Expressions',
			'post_content' => "# Output & Expressions\n\nUse `print()` to display text. Python is also a calculator — try `2 + 3`.",
		], [
			'_applity_slug'        => 'demo-output',
			'_applity_parent_id'   => $module_id,
			'_applity_sort_order'  => 1,
			'_applity_starter_code' => "print('Hello, world!')",
		] );

		$this->upsert_post( 'applity_step', 'demo-step-hello', [
			'post_title'   => 'Print a greeting',
			'post_content' => '',
		], [
			'_applity_slug'             => 'demo-step-hello',
			'_applity_parent_id'        => $lesson_id,
			'_applity_sort_order'       => 1,
			'_applity_instructions'     => "Run the starter code. The expected output is `Hello, world!`.",
			'_applity_starter_code'     => "print('Hello, world!')",
			'_applity_expected_output'  => "Hello, world!",
			'_applity_xp'               => 2,
		] );

		$this->upsert_post( 'applity_step', 'demo-step-math', [
			'post_title'   => 'Add two numbers',
			'post_content' => '',
		], [
			'_applity_slug'             => 'demo-step-math',
			'_applity_parent_id'        => $lesson_id,
			'_applity_sort_order'       => 2,
			'_applity_instructions'     => "Write a program that prints the result of `2 + 3`.",
			'_applity_starter_code'     => "# print the sum of 2 and 3\n",
			'_applity_expected_output'  => "5",
			'_applity_xp'               => 4,
			'_applity_hint'             => 'Use `print(2 + 3)`.',
		] );

		$this->upsert_post( 'applity_challenge', 'demo-challenge-print', [
			'post_title'   => 'Print three lines',
			'post_content' => '',
		], [
			'_applity_slug'        => 'demo-challenge-print',
			'_applity_parent_id'   => $module_id,
			'_applity_sort_order'  => 1,
			'_applity_description' => 'Print exactly three lines: "one", "two", "three".',
			'_applity_difficulty'  => 'EASY',
			'_applity_starter_code' => "# print three lines\n",
			'_applity_test_cases'  => wp_json_encode( [
				[ 'input' => '', 'expectedOutput' => "one\ntwo\nthree" ],
			] ),
			'_applity_max_score'   => 100,
		] );

		return $course_id;
	}

	/**
	 * Idempotent upsert keyed off the _applity_slug meta. Returns the post id.
	 */
	private function upsert_post( string $post_type, string $slug, array $post_fields, array $meta ): int {
		$existing = get_posts( [
			'post_type'      => $post_type,
			'post_status'    => 'any',
			'posts_per_page' => 1,
			'meta_query'     => [ [ 'key' => '_applity_slug', 'value' => $slug ] ],
			'no_found_rows'  => true,
		] );

		$args = array_merge( [
			'post_type'   => $post_type,
			'post_status' => 'publish',
			'post_name'   => $slug,
		], $post_fields );

		if ( $existing ) {
			$args['ID'] = $existing[0]->ID;
			$id = wp_update_post( $args, true );
		} else {
			$id = wp_insert_post( $args, true );
		}
		if ( is_wp_error( $id ) ) {
			WP_CLI::error( 'Failed upsert: ' . $id->get_error_message() );
		}
		foreach ( $meta as $k => $v ) {
			update_post_meta( $id, $k, $v );
		}
		return (int) $id;
	}
}

WP_CLI::add_command( 'applity', Applity_CLI::class );
