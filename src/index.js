/*
 * Quality Checklist: criterion-by-criterion check of an article before a
 * Good Article (GA, BA) or Featured Article (FA, AdQ) nomination.
 *
 * Entry point of the build (npm run build → dist/qualitychecklist.js). Adds a
 * link to the Tools menu on articles; the panel (ui/panel.js) loads Vue and
 * Codex only when the link is clicked.
 */

import styles from './ui/panel.css';
import { registerMessages } from './i18n.js';
import { mount } from './ui/panel.js';

function init() {
	registerMessages();
	mw.util.addCSS( styles );
	var link = mw.util.addPortletLink(
		'p-tb',
		'#',
		mw.msg( 'qualitychecklist-portlet' ),
		't-qualitychecklist',
		mw.msg( 'qualitychecklist-portlet-tooltip' )
	);
	if ( !link ) {
		return;
	}
	$( link ).on( 'click', function ( e ) {
		e.preventDefault();
		if ( document.getElementById( 'qualitychecklist-panel' ) ) {
			return;
		}
		mw.loader.using( [ 'vue', '@wikimedia/codex', 'mediawiki.api' ] ).then( function ( require ) {
			mount( require( 'vue' ), require( '@wikimedia/codex' ) );
		} );
	} );
}

if (
	mw.config.get( 'wgNamespaceNumber' ) === 0 &&
	mw.config.get( 'wgArticleId' ) > 0 &&
	mw.config.get( 'wgAction' ) === 'view'
) {
	mw.loader.using( 'mediawiki.util' ).then( function () {
		$( init );
	} );
}
