<?php
/**
 * Admin "Applity Settings" page — toggle languages, point at WP-CLI seeder, etc.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function applity_register_settings_page(): void {
	add_submenu_page(
		'edit.php?post_type=applity_course',
		'Applity Settings',
		'Settings',
		'manage_options',
		'applity-settings',
		'applity_render_settings_page'
	);
}

function applity_render_settings_page(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'You do not have permission to access this page.' );
	}

	if ( isset( $_POST['applity_settings_nonce'] ) && wp_verify_nonce( wp_unslash( $_POST['applity_settings_nonce'] ), 'applity_settings_save' ) ) {
		$submitted = $_POST['applity_languages'] ?? [];
		applity_set_languages( is_array( $submitted ) ? $submitted : [] );
		echo '<div class="notice notice-success"><p>Settings saved.</p></div>';
	}

	$langs = applity_get_languages();
	?>
	<div class="wrap">
		<h1>Applity Settings</h1>
		<form method="post">
			<?php wp_nonce_field( 'applity_settings_save', 'applity_settings_nonce' ); ?>
			<h2>Languages enabled</h2>
			<p>Disable a language to hide it from the playground and curriculum.</p>
			<table class="form-table">
				<?php foreach ( $langs as $key => $enabled ) : ?>
					<tr>
						<th scope="row"><?php echo esc_html( ucfirst( $key ) ); ?></th>
						<td>
							<label>
								<input type="checkbox" name="applity_languages[<?php echo esc_attr( $key ); ?>]" value="1" <?php checked( (bool) $enabled ); ?> />
								Enabled
							</label>
						</td>
					</tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button(); ?>
		</form>

		<h2>Seed courses</h2>
		<p>Run <code>npm run seed</code> from the <code>wp/</code> directory (or <code>wp applity seed</code> inside the container) to import courses.</p>
	</div>
	<?php
}
