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
		WP_CLI::success( 'Done. Demo accounts: admin@applity.dev / admin123, teacher@applity.dev / teacher123, student@applity.dev / student123. Author courses in wp-admin → Applity.' );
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

}

WP_CLI::add_command( 'applity', Applity_CLI::class );
