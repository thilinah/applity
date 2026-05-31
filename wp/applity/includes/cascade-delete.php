<?php
/**
 * Cascade deletes for Applity CPTs and their associated user-data rows.
 *
 * Why this exists: parent/child between course → module → lesson → step (and
 * course → module → challenge) is tracked via the custom `_applity_parent_id`
 * meta, not WP's built-in `post_parent`. WP's automatic cascade only follows
 * `post_parent`, so without this hook, deleting a course in wp-admin would
 * leave every module / lesson / step / challenge as an orphan plus all of the
 * matching rows in the custom progress tables.
 *
 * Hook semantics: `before_delete_post` only fires on permanent delete (after
 * trash), so trashing a course does NOT cascade. Permanent delete (or
 * "Empty Trash") does. Each recursive `wp_delete_post( $child, true )` call
 * triggers its own `before_delete_post`, so the cleanup is depth-first.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once APPLITY_PLUGIN_DIR . 'includes/class-activator.php';

/**
 * Return child post IDs whose _applity_parent_id meta equals $parent_id.
 */
function applity_cascade_child_ids( string $child_post_type, int $parent_id ): array {
	$q = new WP_Query( [
		'post_type'      => $child_post_type,
		'post_status'    => 'any',
		'posts_per_page' => -1,
		'fields'         => 'ids',
		'meta_query'     => [ [ 'key' => '_applity_parent_id', 'value' => $parent_id ] ],
		'no_found_rows'  => true,
	] );
	return array_map( 'intval', $q->posts );
}

add_action( 'before_delete_post', function ( int $post_id ): void {
	$post_type = get_post_type( $post_id );
	if ( ! $post_type || strpos( $post_type, 'applity_' ) !== 0 ) {
		return;
	}

	global $wpdb;

	switch ( $post_type ) {
		case 'applity_course':
			foreach ( applity_cascade_child_ids( 'applity_module', $post_id ) as $module_id ) {
				wp_delete_post( $module_id, true );
			}
			// Course-scoped runtime tables.
			$wpdb->delete( Applity_Activator::table( 'enrollment' ), [ 'course_id' => $post_id ], [ '%d' ] );
			$wpdb->delete( Applity_Activator::table( 'grade' ),      [ 'course_id' => $post_id ], [ '%d' ] );
			$wpdb->delete( Applity_Activator::table( 'invitation' ), [ 'course_id' => $post_id ], [ '%d' ] );
			break;

		case 'applity_module':
			foreach ( applity_cascade_child_ids( 'applity_lesson', $post_id ) as $lesson_id ) {
				wp_delete_post( $lesson_id, true );
			}
			foreach ( applity_cascade_child_ids( 'applity_challenge', $post_id ) as $challenge_id ) {
				wp_delete_post( $challenge_id, true );
			}
			break;

		case 'applity_lesson':
			foreach ( applity_cascade_child_ids( 'applity_step', $post_id ) as $step_id ) {
				wp_delete_post( $step_id, true );
			}
			$wpdb->delete( Applity_Activator::table( 'lesson_progress' ), [ 'lesson_id' => $post_id ], [ '%d' ] );
			break;

		case 'applity_step':
			$wpdb->delete( Applity_Activator::table( 'step_progress' ), [ 'step_id' => $post_id ], [ '%d' ] );
			break;

		case 'applity_challenge':
			// A challenge owns its optional guided training (parent = challenge).
			foreach ( applity_cascade_child_ids( 'applity_training', $post_id ) as $training_id ) {
				wp_delete_post( $training_id, true );
			}
			$wpdb->delete( Applity_Activator::table( 'challenge_submission' ), [ 'challenge_id' => $post_id ], [ '%d' ] );
			break;
	}
} );
