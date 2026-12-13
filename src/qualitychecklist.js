/**
 * Quality Checklist — pre-nomination checklist for Good Articles / Featured Articles.
 *
 * Adds a "GA/FA checklist" link to the Tools menu on article pages. Clicking it
 * opens a panel of criteria to tick off before nominating. Progress is saved in
 * the browser (localStorage), per article.
 *
 * Source & issues: https://github.com/IlyasLebleu/qualitychecklist
 * Install: see README.md
 *
 * Released into the public domain (the Unlicense). When published on-wiki, also under
 * CC BY-SA 4.0 and GFDL as required by the Wikimedia Terms of Use.
 */
/* global mw, $ */
( function () {
	'use strict';

	var STORAGE_PREFIX = 'qualitychecklist:';

	var messages = {
		en: {
			'qualitychecklist-portlet': 'GA/FA checklist',
			'qualitychecklist-portlet-tooltip': 'Open the Good/Featured Article pre-nomination checklist',
			'qualitychecklist-title': 'Pre-nomination checklist',
			'qualitychecklist-progress': '$1 / $2 criteria checked',
			'qualitychecklist-reset': 'Reset',
			'qualitychecklist-close': 'Close'
		},
		fr: {
			'qualitychecklist-portlet': 'Checklist BA/AdQ',
			'qualitychecklist-portlet-tooltip': 'Ouvrir la liste de vérification avant proposition BA/AdQ',
			'qualitychecklist-title': 'Liste de vérification avant proposition',
			'qualitychecklist-progress': '$1 / $2 critères cochés',
			'qualitychecklist-reset': 'Réinitialiser',
			'qualitychecklist-close': 'Fermer'
		}
	};

	/**
	 * Checklist definition. Each section has an id, a label per language and a
	 * list of items. Keep ids stable: they are used as storage keys.
	 * TODO: refine against the actual criteria of the target wiki.
	 */
	var checklist = [
		{
			id: 'content',
			label: { en: 'Content', fr: 'Contenu' },
			items: [
				{ id: 'comprehensive', en: 'Covers all major aspects of the topic', fr: 'Couvre tous les aspects majeurs du sujet' },
				{ id: 'neutral', en: 'Neutral point of view', fr: 'Neutralité de point de vue' },
				{ id: 'stable', en: 'Stable (no ongoing edit war)', fr: 'Stable (pas de guerre d’édition en cours)' }
			]
		},
		{
			id: 'sources',
			label: { en: 'Sources', fr: 'Sources' },
			items: [
				{ id: 'cited', en: 'All claims are backed by reliable sources', fr: 'Toutes les affirmations sont sourcées par des sources fiables' },
				{ id: 'format', en: 'References are consistently formatted', fr: 'Les références sont formatées de manière homogène' }
			]
		},
		{
			id: 'style',
			label: { en: 'Style & layout', fr: 'Style et mise en page' },
			items: [
				{ id: 'lead', en: 'Lead section summarises the article', fr: 'Le résumé introductif synthétise l’article' },
				{ id: 'mos', en: 'Follows the Manual of Style', fr: 'Respecte les conventions de style' },
				{ id: 'images', en: 'Images are freely licensed and captioned', fr: 'Les images sont sous licence libre et légendées' }
			]
		}
	];

	var lang = mw.config.get( 'wgUserLanguage' ) === 'fr' ||
		mw.config.get( 'wgContentLanguage' ) === 'fr' ? 'fr' : 'en';
	var storageKey = STORAGE_PREFIX + mw.config.get( 'wgArticleId' );

	function loadState() {
		return mw.storage.getObject( storageKey ) || {};
	}

	function saveState( state ) {
		mw.storage.setObject( storageKey, state );
	}

	function countItems() {
		return checklist.reduce( function ( n, section ) {
			return n + section.items.length;
		}, 0 );
	}

	function buildPanel() {
		var state = loadState();
		var total = countItems();
		var $progress = $( '<p>' ).addClass( 'qualitychecklist-progress' );

		function updateProgress() {
			var done = Object.keys( state ).filter( function ( k ) {
				return state[ k ];
			} ).length;
			$progress.text( mw.msg( 'qualitychecklist-progress', done, total ) );
		}

		var $panel = $( '<div>' ).attr( 'id', 'qualitychecklist-panel' ).append(
			$( '<h2>' ).text( mw.msg( 'qualitychecklist-title' ) ),
			$progress
		);

		checklist.forEach( function ( section ) {
			var $list = $( '<ul>' );
			section.items.forEach( function ( item ) {
				var key = section.id + '.' + item.id;
				var $box = $( '<input>' )
					.attr( { type: 'checkbox', id: 'qualitychecklist-' + key.replace( '.', '-' ) } )
					.prop( 'checked', !!state[ key ] )
					.on( 'change', function () {
						state[ key ] = this.checked;
						saveState( state );
						updateProgress();
					} );
				$list.append( $( '<li>' ).append(
					$box,
					$( '<label>' ).attr( 'for', $box.attr( 'id' ) ).text( item[ lang ] )
				) );
			} );
			$panel.append( $( '<h3>' ).text( section.label[ lang ] ), $list );
		} );

		$panel.append(
			$( '<div>' ).addClass( 'qualitychecklist-actions' ).append(
				$( '<button>' ).text( mw.msg( 'qualitychecklist-reset' ) ).on( 'click', function () {
					state = {};
					saveState( state );
					$panel.find( 'input[type=checkbox]' ).prop( 'checked', false );
					updateProgress();
				} ),
				$( '<button>' ).text( mw.msg( 'qualitychecklist-close' ) ).on( 'click', function () {
					$panel.remove();
				} )
			)
		);

		updateProgress();
		return $panel;
	}

	function togglePanel( e ) {
		e.preventDefault();
		var $existing = $( '#qualitychecklist-panel' );
		if ( $existing.length ) {
			$existing.remove();
		} else {
			$( document.body ).append( buildPanel() );
		}
	}

	function init() {
		mw.messages.set( messages[ lang ] );
		var link = mw.util.addPortletLink(
			'p-tb',
			'#',
			mw.msg( 'qualitychecklist-portlet' ),
			't-qualitychecklist',
			mw.msg( 'qualitychecklist-portlet-tooltip' )
		);
		if ( link ) {
			$( link ).on( 'click', togglePanel );
		}
	}

	// Only run on existing articles in the main namespace, in view mode.
	if (
		mw.config.get( 'wgNamespaceNumber' ) === 0 &&
		mw.config.get( 'wgArticleId' ) > 0 &&
		mw.config.get( 'wgAction' ) === 'view'
	) {
		mw.loader.using( [ 'mediawiki.util', 'mediawiki.storage' ] ).then( function () {
			$( init );
		} );
	}
}() );
