<?php
/**
 * Plugin activator: creates the custom user-data tables and the Applity roles
 * on activation. dbDelta is idempotent so it's safe to run on every activation.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/class-roles.php';

class Applity_Activator {
	public static function activate(): void {
		self::create_tables();
		Applity_Roles::register();
		flush_rewrite_rules();
	}

	public static function deactivate(): void {
		// Intentionally leave tables and roles in place so deactivation doesn't
		// destroy user data. Cleanup happens on plugin uninstall (TODO).
		flush_rewrite_rules();
	}

	/**
	 * Returns the table prefix so tests can override it.
	 */
	public static function table( string $name ): string {
		global $wpdb;
		return $wpdb->prefix . 'applity_' . $name;
	}

	private static function create_tables(): void {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		$charset_collate = $wpdb->get_charset_collate();

		$step_progress = self::table( 'step_progress' );
		$lesson_progress = self::table( 'lesson_progress' );
		$challenge_submission = self::table( 'challenge_submission' );
		$enrollment = self::table( 'enrollment' );
		$grade = self::table( 'grade' );
		$invitation = self::table( 'invitation' );
		$badge = self::table( 'badge' );
		$user_badge = self::table( 'user_badge' );

		$sql = [];

		$sql[] = "CREATE TABLE {$step_progress} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			user_id BIGINT UNSIGNED NOT NULL,
			step_id BIGINT UNSIGNED NOT NULL,
			completed TINYINT(1) NOT NULL DEFAULT 0,
			completed_at DATETIME NULL,
			failed_attempts INT NOT NULL DEFAULT 0,
			xp_awarded INT NOT NULL DEFAULT 0,
			created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			UNIQUE KEY user_step (user_id, step_id),
			KEY step_idx (step_id)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$lesson_progress} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			user_id BIGINT UNSIGNED NOT NULL,
			lesson_id BIGINT UNSIGNED NOT NULL,
			status VARCHAR(20) NOT NULL DEFAULT 'NOT_STARTED',
			completed_at DATETIME NULL,
			created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			UNIQUE KEY user_lesson (user_id, lesson_id)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$challenge_submission} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			user_id BIGINT UNSIGNED NOT NULL,
			challenge_id BIGINT UNSIGNED NOT NULL,
			code LONGTEXT NOT NULL,
			score INT NOT NULL,
			passed TINYINT(1) NOT NULL DEFAULT 0,
			results LONGTEXT NULL,
			submitted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			KEY user_idx (user_id),
			KEY challenge_idx (challenge_id)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$enrollment} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			user_id BIGINT UNSIGNED NOT NULL,
			course_id BIGINT UNSIGNED NOT NULL,
			enrolled_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			UNIQUE KEY user_course (user_id, course_id)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$grade} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			user_id BIGINT UNSIGNED NOT NULL,
			course_id BIGINT UNSIGNED NOT NULL,
			module_slug VARCHAR(190) NULL,
			score FLOAT NOT NULL DEFAULT 0,
			updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			UNIQUE KEY user_course_mod (user_id, course_id, module_slug)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$invitation} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			teacher_id BIGINT UNSIGNED NOT NULL,
			course_id BIGINT UNSIGNED NOT NULL,
			token VARCHAR(64) NOT NULL,
			expires_at DATETIME NULL,
			max_uses INT NULL,
			use_count INT NOT NULL DEFAULT 0,
			created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			UNIQUE KEY token (token),
			KEY teacher_idx (teacher_id)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$badge} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			name VARCHAR(190) NOT NULL,
			description TEXT NOT NULL,
			icon VARCHAR(190) NOT NULL,
			criteria LONGTEXT NULL,
			PRIMARY KEY (id),
			UNIQUE KEY name (name)
		) {$charset_collate};";

		$sql[] = "CREATE TABLE {$user_badge} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			user_id BIGINT UNSIGNED NOT NULL,
			badge_id BIGINT UNSIGNED NOT NULL,
			earned_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
			PRIMARY KEY (id),
			UNIQUE KEY user_badge (user_id, badge_id)
		) {$charset_collate};";

		foreach ( $sql as $stmt ) {
			dbDelta( $stmt );
		}
	}
}
