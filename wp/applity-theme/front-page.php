<?php
/**
 * SPA mount point. React Router takes over once the bundle boots.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title><?php bloginfo( 'name' ); ?></title>
	<?php $theme_uri = get_template_directory_uri(); ?>
	<link rel="icon" type="image/png" sizes="32x32" href="<?php echo esc_url( $theme_uri . '/public/favicon-32.png' ); ?>" />
	<link rel="icon" type="image/png" sizes="16x16" href="<?php echo esc_url( $theme_uri . '/public/favicon-16.png' ); ?>" />
	<link rel="icon" type="image/png" sizes="192x192" href="<?php echo esc_url( $theme_uri . '/public/favicon-192.png' ); ?>" />
	<link rel="apple-touch-icon" sizes="180x180" href="<?php echo esc_url( $theme_uri . '/public/apple-touch-icon.png' ); ?>" />
	<meta name="theme-color" content="#6366f1" />
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
	<div id="root"></div>
	<?php wp_footer(); ?>
</body>
</html>
