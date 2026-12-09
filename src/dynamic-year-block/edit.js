/* global dynamicYearBlockData */

/*
 * Use the classic JSX transform so the build depends on `wp-element`
 * instead of `react-jsx-runtime`, which only exists in WordPress 6.6+.
 *
 * @jsxRuntime classic
 * @jsx createElement
 * @jsxFrag Fragment
 */

/**
 * WordPress dependencies
 */
import { createElement, Fragment } from '@wordpress/element';
import { dateI18n } from '@wordpress/date';

/**
 * Inspector Controls and react hook with all the necessary props.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/#useBlockProps
 */
import {
	InspectorControls,
	useBlockProps,
	RichText,
	AlignmentToolbar,
	BlockControls,
} from '@wordpress/block-editor';

import { PanelBody, RadioControl, ToggleControl } from '@wordpress/components';

import { __, sprintf } from '@wordpress/i18n';

/**
 * Renders the `epico/dynamic-year-block` block on the editor.
 *
 * @param {Object}   props                            React props.
 * @param {Function} props.setAttributes              Callback for updating block attributes.
 * @param {Object}   props.attributes                 Block attributes.
 * @param {string}   props.attributes.format          Format of the year.
 * @param {string}   props.attributes.beforeElement   Text displayed before the year.
 * @param {string}   props.attributes.afterElement    Text displayed after the year.
 * @param {string}   props.attributes.alignment       Text alignment.
 * @param {boolean}  props.attributes.displaySiteName Whether to display the linked site name.
 * @param {string}   props.attributes.privacyPolicy   Privacy policy link text.
 *
 * @return {JSX.Element} React element.
 */
export default function Edit( {
	attributes: {
		format,
		beforeElement,
		afterElement,
		alignment,
		displaySiteName,
		privacyPolicy,
	}, // The default value is saved on block.json.
	setAttributes,
} ) {
	// Define the two-digit year for the help text.
	const year = dateI18n( 'y' );

	// Block properties.
	const blockProps = useBlockProps();

	// Safety check for format
	const safeFormat = format || 'Y';

	// Define the inspector controls.
	const inspectorControls = (
		<InspectorControls>
			<PanelBody title={ __( 'Settings', 'dynamic-year-block' ) }>
				<RadioControl
					className={ 'dynamic-year-block' }
					label={ __( 'Year format:', 'dynamic-year-block' ) }
					selected={ safeFormat }
					options={ [
						{
							label: __( 'Four digits', 'dynamic-year-block' ),
							value: 'Y',
						},
						{
							label: __( 'Two digits', 'dynamic-year-block' ),
							value: 'y',
						},
					] }
					help={ sprintf(
						/* translators: %1s and %2s are the two-digit current year. See http://php.net/date. */
						__(
							'The two-digit abbreviation is often used after an apostrophe (e.g., ’%1$s) or in a date range (e.g., 2021-%2$s).',
							'dynamic-year-block'
						),
						year,
						year
					) }
					onChange={ ( newFormat ) =>
						setAttributes( {
							format: newFormat,
						} )
					}
				/>
				<ToggleControl
					label={ __( 'Text Before Date', 'dynamic-year-block' ) }
					checked={ beforeElement !== '' }
					help={ __(
						'Enable to prepend any custom text. Default: “© Copyright”. Toggling resets to the default.',
						'dynamic-year-block'
					) }
					onChange={ ( newBeforeElement ) =>
						setAttributes( {
							beforeElement: newBeforeElement
								? beforeElement ||
								  __( '© Copyright', 'dynamic-year-block' ) +
										'\u00A0'
								: '',
						} )
					}
					__nextHasNoMarginBottom={ true }
				/>
				<ToggleControl
					label={ __( 'Site Name After Date', 'dynamic-year-block' ) }
					checked={ displaySiteName }
					help={ __(
						'Display the site name after the current year, linked to the homepage.',
						'dynamic-year-block'
					) }
					onChange={ ( newDisplaySiteName ) =>
						setAttributes( { displaySiteName: newDisplaySiteName } )
					}
					__nextHasNoMarginBottom={ true }
				/>
				<ToggleControl
					label={ __( 'Text After Date', 'dynamic-year-block' ) }
					checked={ afterElement !== '' }
					help={ __(
						'Enable to append custom text. Default: “All rights reserved”. Toggling resets to the default.',
						'dynamic-year-block'
					) }
					onChange={ ( newAfterElement ) =>
						setAttributes( {
							afterElement: newAfterElement
								? afterElement ||
								  '\u00A0' +
										__(
											'All rights reserved',
											'dynamic-year-block'
										)
								: '',
						} )
					}
					__nextHasNoMarginBottom={ true }
				/>

				<ToggleControl
					label={ __(
						'Privacy Policy Link After Date',
						'dynamic-year-block'
					) }
					checked={ privacyPolicy !== '' }
					help={ __(
						'Enable to append a link to your site’s privacy policy, which you can define under “Settings → Privacy”. Toggling resets to the default.',
						'dynamic-year-block'
					) }
					onChange={ ( newPrivacyPolicy ) =>
						setAttributes( {
							privacyPolicy: newPrivacyPolicy
								? privacyPolicy ||
								  __( 'Privacy Policy', 'dynamic-year-block' )
								: '',
						} )
					}
					__nextHasNoMarginBottom={ true }
				/>
			</PanelBody>
		</InspectorControls>
	);

	// Get the current year.
	const currentYear = dateI18n( safeFormat );

	// Add a small margin to the help text.
	const editorInlineStyle = `
		.dynamic-year-block > [id*="help"] {
			margin-top: 15px !important;
		}
	`;

	// Return the controls and the block markup for the editor.
	return (
		<>
			{ inspectorControls }
			<style>{ editorInlineStyle }</style>
			<div { ...blockProps }>
				<BlockControls>
					<AlignmentToolbar
						value={ alignment }
						onChange={ ( newAlignment ) =>
							setAttributes( {
								alignment:
									newAlignment === undefined
										? 'none'
										: newAlignment,
							} )
						}
					/>
				</BlockControls>
				<p
					className={ 'dynamic-year-' + currentYear }
					style={ { textAlign: alignment } }
				>
					<RichText
						tagName="span"
						className="dynamic-year-before"
						allowedFormats={ [
							'core/bold',
							'core/italic',
							'core/link',
						] }
						placeholder={
							beforeElement !== ''
								? __( 'Enter text', 'dynamic-year-block' )
								: ''
						}
						value={ beforeElement }
						onChange={ ( newBeforeElement ) =>
							setAttributes( { beforeElement: newBeforeElement } )
						}
					/>
					{ currentYear }
					{ displaySiteName ? (
						<>
							{ ' ' }
							<a
								onClick={ ( event ) => {
									event.preventDefault(); // Prevent the default link behavior
								} }
								target="_self"
								rel="home"
								href={ dynamicYearBlockData.siteUrl }
							>
								{ dynamicYearBlockData.siteTitle }
							</a>
						</>
					) : null }

					<RichText
						tagName="span"
						className="dynamic-year-after"
						allowedFormats={ [
							'core/bold',
							'core/italic',
							'core/link',
						] }
						placeholder={
							afterElement !== ''
								? __( 'Enter text', 'dynamic-year-block' )
								: ''
						}
						value={ afterElement }
						onChange={ ( newAfterElement ) =>
							setAttributes( { afterElement: newAfterElement } )
						}
					/>
					<>
						{ ' ' }
						<RichText
							tagName="a"
							className="dynamic-year-privacy-policy"
							allowedFormats={ [ 'core/bold', 'core/italic' ] }
							placeholder={
								privacyPolicy !== ''
									? __( 'Enter text', 'dynamic-year-block' )
									: ''
							}
							value={ privacyPolicy }
							onChange={ ( newPrivacyPolicy ) =>
								setAttributes( {
									privacyPolicy: newPrivacyPolicy,
								} )
							}
							href="#"
							target="_blank"
							rel="noopener noreferrer"
							aria-label={ __(
								'Privacy Policy',
								'dynamic-year-block'
							) }
						/>
					</>
				</p>
			</div>
		</>
	);
}
