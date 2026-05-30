<?php
/**
 * Meta boxes for the Applity CPTs. Each CPT's fields (slug, parent, sort
 * order, starter/expected/hint/codeCheck/xp, …) get a proper editor in
 * wp-admin so curriculum authors don't have to touch raw post meta.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registry of fields per CPT. Each field is a tuple of:
 *   [ meta_key, label, type, options? ]
 *
 * type ∈ text | textarea | code | number | checkbox | select | parent
 *   - "code" = monospace textarea
 *   - "parent" = select of posts of options['post_type']
 *   - "select" = dropdown using options['choices']
 */
function applity_meta_box_fields(): array {
	return [
		'applity_course' => [
			[ '_applity_slug', 'Slug', 'text' ],
			[ '_applity_description', 'Short description (used on cards)', 'textarea' ],
			[ '_applity_language', 'Language', 'select', [
				'choices' => [ 'python' => 'Python', 'javascript' => 'JavaScript', 'php' => 'PHP', 'rust' => 'Rust', 'kids' => 'Kids' ],
			] ],
			[ '_applity_lock_lessons', 'Lock lessons (must complete previous one)', 'checkbox' ],
			[ '_applity_cover_image', 'Cover image URL', 'text' ],
			[ '_applity_is_published', 'Published (visible in curriculum)', 'checkbox' ],
			[ '_applity_min_age', 'Minimum recommended age (years; 0 = not shown)', 'number' ],
			[ '_applity_sort_order', 'Sort order', 'number' ],
		],
		'applity_module' => [
			[ '_applity_slug', 'Slug', 'text' ],
			[ '_applity_parent_id', 'Parent course', 'parent', [ 'post_type' => 'applity_course' ] ],
			[ '_applity_sort_order', 'Sort order', 'number' ],
			[ '_applity_description', 'Short description (shown on the course page tile)', 'textarea' ],
			[ '_applity_quick_reference', 'Quick Reference (full teaching doc — markdown; opens in a dialog from the module page when set)', 'code' ],
		],
		'applity_lesson' => [
			[ '_applity_slug', 'Slug', 'text' ],
			[ '_applity_parent_id', 'Parent module', 'parent', [ 'post_type' => 'applity_module' ] ],
			[ '_applity_sort_order', 'Sort order', 'number' ],
			[ '_applity_starter_code', 'Starter code (top of lesson)', 'code' ],
			[ '_applity_coach_tip', 'Coach tip (KoalaBot speech bubble — keep to ≤5 short lines)', 'textarea' ],
		],
		'applity_step' => [
			[ '_applity_slug', 'Slug', 'text' ],
			[ '_applity_parent_id', 'Parent lesson', 'parent', [ 'post_type' => 'applity_lesson' ] ],
			[ '_applity_sort_order', 'Sort order', 'number' ],
			[ '_applity_instructions', 'Instructions (markdown)', 'textarea' ],
			[ '_applity_starter_code', 'Starter code', 'code' ],
			[ '_applity_expected_output', 'Expected output (exact match after trim)', 'code' ],
			[ '_applity_hint', 'Hint', 'textarea' ],
			[ '_applity_code_check', 'Code check (JSON: { include?: [], exclude?: [], message?: "" })', 'code' ],
			[ '_applity_xp', 'XP awarded (2, 4, 6, 8, or 10)', 'number' ],
		],
		'applity_challenge' => [
			[ '_applity_slug', 'Slug', 'text' ],
			[ '_applity_parent_id', 'Parent module', 'parent', [ 'post_type' => 'applity_module' ] ],
			[ '_applity_sort_order', 'Sort order', 'number' ],
			[ '_applity_description', 'Description (markdown)', 'textarea' ],
			[ '_applity_difficulty', 'Difficulty', 'select', [
				'choices' => [ 'EASY' => 'Easy', 'MEDIUM' => 'Medium', 'HARD' => 'Hard' ],
			] ],
			[ '_applity_starter_code', 'Starter code', 'code' ],
			[ '_applity_test_cases', 'Test cases (JSON array: [ { "input": "", "expectedOutput": "" } ])', 'code' ],
			[ '_applity_max_score', 'Max score', 'number' ],
		],
	];
}

add_action( 'add_meta_boxes', function () {
	foreach ( applity_meta_box_fields() as $post_type => $_fields ) {
		add_meta_box(
			'applity_details',
			'Applity details',
			'applity_render_meta_box',
			$post_type,
			'normal',
			'high'
		);
	}
} );

function applity_render_meta_box( WP_Post $post ): void {
	$registry = applity_meta_box_fields();
	$fields   = $registry[ $post->post_type ] ?? [];
	if ( ! $fields ) {
		return;
	}

	wp_nonce_field( 'applity_save_meta_' . $post->ID, 'applity_meta_nonce' );
	echo '<style>
		.applity-meta-row { margin: 12px 0; }
		.applity-meta-row label { display:block; font-weight:600; margin-bottom:4px; }
		.applity-meta-row input[type=text], .applity-meta-row input[type=number], .applity-meta-row select, .applity-meta-row textarea { width:100%; box-sizing:border-box; }
		.applity-meta-row textarea { min-height: 90px; }
		.applity-meta-row .code-area { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; min-height: 120px; white-space: pre; }
		.applity-meta-help { color:#646970; font-size:12px; margin-top:4px; }
	</style>';

	foreach ( $fields as $field ) {
		[ $key, $label, $type ] = array_pad( $field, 4, null );
		$options = $field[3] ?? [];
		$value   = get_post_meta( $post->ID, $key, true );
		$id      = 'applity_field_' . $key;
		echo '<div class="applity-meta-row">';
		echo '<label for="' . esc_attr( $id ) . '">' . esc_html( $label ) . '</label>';

		switch ( $type ) {
			case 'textarea':
				printf(
					'<textarea id="%s" name="%s">%s</textarea>',
					esc_attr( $id ),
					esc_attr( $key ),
					esc_textarea( (string) $value )
				);
				break;
			case 'code':
				printf(
					'<textarea id="%s" name="%s" class="code-area" spellcheck="false">%s</textarea>',
					esc_attr( $id ),
					esc_attr( $key ),
					esc_textarea( (string) $value )
				);
				break;
			case 'number':
				printf(
					'<input type="number" id="%s" name="%s" value="%s" />',
					esc_attr( $id ),
					esc_attr( $key ),
					esc_attr( (string) $value )
				);
				break;
			case 'checkbox':
				printf(
					'<input type="hidden" name="%s" value="0" /><label><input type="checkbox" id="%s" name="%s" value="1" %s /> Enabled</label>',
					esc_attr( $key ),
					esc_attr( $id ),
					esc_attr( $key ),
					checked( (bool) $value, true, false )
				);
				break;
			case 'select':
				$choices = $options['choices'] ?? [];
				echo '<select id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '">';
				foreach ( $choices as $cval => $clabel ) {
					printf(
						'<option value="%s" %s>%s</option>',
						esc_attr( (string) $cval ),
						selected( (string) $value, (string) $cval, false ),
						esc_html( (string) $clabel )
					);
				}
				echo '</select>';
				break;
			case 'parent':
				$parent_pt = $options['post_type'] ?? '';
				$parents   = get_posts( [
					'post_type'      => $parent_pt,
					'post_status'    => 'any',
					'posts_per_page' => -1,
					'orderby'        => 'title',
					'order'          => 'ASC',
					'no_found_rows'  => true,
				] );
				echo '<select id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '">';
				echo '<option value="0">— none —</option>';
				foreach ( $parents as $p ) {
					$pslug = get_post_meta( $p->ID, '_applity_slug', true );
					$label = $p->post_title !== '' ? $p->post_title : '(untitled #' . $p->ID . ')';
					if ( $pslug ) {
						$label .= ' [' . $pslug . ']';
					}
					printf(
						'<option value="%d" %s>%s</option>',
						$p->ID,
						selected( (int) $value, $p->ID, false ),
						esc_html( $label )
					);
				}
				echo '</select>';
				echo '<p class="applity-meta-help">' . esc_html( 'Pick the ' . str_replace( 'applity_', '', $parent_pt ) . ' this belongs to.' ) . '</p>';
				break;
			case 'text':
			default:
				printf(
					'<input type="text" id="%s" name="%s" value="%s" />',
					esc_attr( $id ),
					esc_attr( $key ),
					esc_attr( (string) $value )
				);
				break;
		}
		echo '</div>';
	}
}

add_action( 'save_post', function ( int $post_id ) {
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! isset( $_POST['applity_meta_nonce'] ) ) {
		return;
	}
	if ( ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['applity_meta_nonce'] ) ), 'applity_save_meta_' . $post_id ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$post_type = get_post_type( $post_id );
	$registry  = applity_meta_box_fields();
	$fields    = $registry[ $post_type ] ?? [];
	if ( ! $fields ) {
		return;
	}

	foreach ( $fields as $field ) {
		[ $key, $_label, $type ] = array_pad( $field, 4, null );
		if ( ! array_key_exists( $key, $_POST ) ) {
			continue;
		}
		$raw = wp_unslash( $_POST[ $key ] );

		switch ( $type ) {
			case 'number':
				update_post_meta( $post_id, $key, $raw === '' ? '' : (int) $raw );
				break;
			case 'checkbox':
				update_post_meta( $post_id, $key, $raw ? 1 : 0 );
				break;
			case 'parent':
				update_post_meta( $post_id, $key, (int) $raw );
				break;
			case 'select':
				update_post_meta( $post_id, $key, sanitize_text_field( (string) $raw ) );
				break;
			case 'code':
			case 'textarea':
				// Preserve newlines and inner whitespace; only strip dangerous tags.
				update_post_meta( $post_id, $key, wp_kses( (string) $raw, [] ) );
				break;
			case 'text':
			default:
				update_post_meta( $post_id, $key, sanitize_text_field( (string) $raw ) );
				break;
		}
	}
} );

/**
 * Add helpful admin columns so listings show slug, parent, sort order at a glance.
 */
add_action( 'admin_init', function () {
	foreach ( array_keys( applity_meta_box_fields() ) as $post_type ) {
		add_filter( "manage_{$post_type}_posts_columns", function ( array $cols ) use ( $post_type ) {
			$cols['applity_slug']  = 'Slug';
			$cols['applity_sort']  = 'Sort';
			if ( $post_type !== 'applity_course' ) {
				$cols['applity_parent'] = 'Parent';
			}
			return $cols;
		} );
		add_action( "manage_{$post_type}_posts_custom_column", function ( string $col, int $post_id ) {
			if ( $col === 'applity_slug' ) {
				echo esc_html( (string) get_post_meta( $post_id, '_applity_slug', true ) );
			} elseif ( $col === 'applity_sort' ) {
				echo (int) get_post_meta( $post_id, '_applity_sort_order', true );
			} elseif ( $col === 'applity_parent' ) {
				$parent_id = (int) get_post_meta( $post_id, '_applity_parent_id', true );
				$parent    = $parent_id ? get_post( $parent_id ) : null;
				echo $parent ? esc_html( $parent->post_title ?: '(untitled)' ) : '—';
			}
		}, 10, 2 );
	}
} );
