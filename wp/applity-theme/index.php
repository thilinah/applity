<?php
/**
 * Catch-all template. The SPA mounts in #root; React Router handles routing.
 * SPA URL rewriting is handled in functions.php (template_redirect).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_template_part( 'front-page' );
