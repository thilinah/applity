<?php
/**
 * Plugin Name:       Applity
 * Description:       Backend (CPTs, custom tables, REST API, CLI) for the Applity learn-to-code platform.
 * Version:           0.1.0
 * Requires at least: 6.4
 * Requires PHP:      8.1
 * Author:            Applity
 * Text Domain:       applity
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'APPLITY_VERSION', '0.1.0' );
define( 'APPLITY_PLUGIN_FILE', __FILE__ );
define( 'APPLITY_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'APPLITY_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'APPLITY_REST_NAMESPACE', 'applity/v1' );

require_once APPLITY_PLUGIN_DIR . 'includes/class-activator.php';
require_once APPLITY_PLUGIN_DIR . 'includes/class-roles.php';
require_once APPLITY_PLUGIN_DIR . 'includes/cpt/register-cpts.php';
require_once APPLITY_PLUGIN_DIR . 'includes/cascade-delete.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/languages.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/auth.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/course.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/progress.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/grade.php';
require_once APPLITY_PLUGIN_DIR . 'includes/services/invitation.php';
require_once APPLITY_PLUGIN_DIR . 'includes/rest/register-routes.php';
require_once APPLITY_PLUGIN_DIR . 'includes/admin/settings-page.php';
require_once APPLITY_PLUGIN_DIR . 'includes/admin/meta-boxes.php';

register_activation_hook( __FILE__, [ 'Applity_Activator', 'activate' ] );
register_deactivation_hook( __FILE__, [ 'Applity_Activator', 'deactivate' ] );

add_action( 'init', 'applity_register_cpts' );
add_action( 'rest_api_init', 'applity_register_rest_routes' );
add_action( 'admin_menu', 'applity_register_settings_page' );

// Load the WP-CLI commands when running under WP-CLI.
if ( defined( 'WP_CLI' ) && WP_CLI ) {
	require_once APPLITY_PLUGIN_DIR . 'includes/cli/seed-command.php';
	require_once APPLITY_PLUGIN_DIR . 'includes/cli/import-courses-command.php';
}
