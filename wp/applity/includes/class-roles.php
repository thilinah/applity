<?php
/**
 * Applity custom roles. Students are essentially subscribers; teachers can
 * read the teacher dashboard and manage invitations for their cohorts.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Applity_Roles {
	const STUDENT = 'applity_student';
	const TEACHER = 'applity_teacher';

	public static function register(): void {
		add_role(
			self::STUDENT,
			'Applity Student',
			[
				'read' => true,
			]
		);

		add_role(
			self::TEACHER,
			'Applity Teacher',
			[
				'read'                       => true,
				'applity_view_teacher'       => true,
				'applity_create_invitations' => true,
			]
		);

		// Make sure WP admins can do everything teachers can.
		$admin = get_role( 'administrator' );
		if ( $admin ) {
			$admin->add_cap( 'applity_view_teacher' );
			$admin->add_cap( 'applity_create_invitations' );
			$admin->add_cap( 'applity_manage_content' );
		}
	}
}
