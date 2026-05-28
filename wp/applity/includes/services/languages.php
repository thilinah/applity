<?php
/**
 * Language toggles (Python/JS/PHP/Rust). Equivalent of server/src/config/languages
 * in the Express app. Stored in a single option so the admin can flip them.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const APPLITY_LANGUAGES_OPTION = 'applity_languages_enabled';

function applity_default_languages(): array {
	return [
		'python' => true,
		'javascript' => true,
		'php'    => true,
		'rust'   => true,
		'kids'   => true,
	];
}

function applity_get_languages(): array {
	$stored = get_option( APPLITY_LANGUAGES_OPTION, null );
	if ( ! is_array( $stored ) ) {
		return applity_default_languages();
	}
	return array_merge( applity_default_languages(), $stored );
}

function applity_is_language_enabled( string $lang ): bool {
	$langs = applity_get_languages();
	return ! empty( $langs[ $lang ] );
}

function applity_set_languages( array $langs ): void {
	$normalized = [];
	foreach ( applity_default_languages() as $key => $_default ) {
		$normalized[ $key ] = ! empty( $langs[ $key ] );
	}
	update_option( APPLITY_LANGUAGES_OPTION, $normalized );
}
