// The checklist panel: a Vue app using Codex components, mounted when the
// editor clicks the Tools menu link.

import template from './panel.html';
import { tr } from '../i18n.js';
import { readPage } from '../checks/page.js';
import { highlight, clearHighlight } from '../passages.js';
import { fetchQuality } from '../liftwing.js';
import {
	siteFor, checklist, siteChecklists, currentBadge, defaultChecklist,
	collectChecks, runChecks, buildRows, overall
} from '../checklist.js';

export function mount( Vue, Codex ) {
	var site = siteFor( mw.config.get( 'wgWikiID' ) );
	var ids = site ? siteChecklists( site ) : [];
	var held = currentBadge( ids );
	var root = document.querySelector( '#mw-content-text .mw-parser-output' );

	var $mount = $( '<div>' ).attr( 'id', 'qualitychecklist-panel' ).addClass( 'qualitychecklist-panel' ).appendTo( document.body );
	var app = Vue.createMwApp( {
		template: template,
		data: function () {
			return {
				supported: !!site,
				selected: site ? defaultChecklist( ids ) : '',
				options: ids.map( function ( id ) {
					return { value: id, label: tr( checklist( id ).name ) };
				} ),
				badge: held ? tr( checklist( held ).name ) : '',
				results: {},
				quality: '',
				qualityFailed: false
			};
		},
		computed: {
			rows: function () {
				return this.selected ? buildRows( this.selected, this.results ) : [];
			},
			overall: function () {
				return overall( this.rows );
			}
		},
		created: function () {
			var vm = this;
			if ( site ) {
				var page = readPage( root, site );
				vm.results = runChecks( collectChecks( ids ), page, function ( id, result ) {
					vm.results[ id ] = result;
				} );
			}
			fetchQuality().then( function ( text ) {
				vm.quality = text;
			}, function () {
				vm.qualityFailed = true;
			} );
		},
		methods: {
			close: function () {
				clearHighlight();
				app.unmount();
				$mount.remove();
			},
			go: highlight,
			dot: function ( s ) {
				// The following classes are used here:
				// * qualitychecklist-dot--ok
				// * qualitychecklist-dot--warn
				// * qualitychecklist-dot--bad
				// * qualitychecklist-dot--pending
				// * qualitychecklist-dot--manual
				return 'qualitychecklist-dot qualitychecklist-dot--' + s;
			},
			label: function ( id ) {
				// Messages that can be used here:
				// * qualitychecklist-refs-label
				// * qualitychecklist-uncited-label
				// * qualitychecklist-needref-label
				// * qualitychecklist-deadlinks-label
				// * qualitychecklist-citeerrors-label
				// * qualitychecklist-lead-label
				// * qualitychecklist-short-label
				// * qualitychecklist-repeat-label
				// * qualitychecklist-wpcleaner-label
				// * qualitychecklist-distinct-label
				// * qualitychecklist-bookpages-label
				// * qualitychecklist-refquality-label
				return mw.msg( 'qualitychecklist-' + id + '-label' );
			},
			summary: function ( row ) {
				var count = row.checks.reduce( function ( n, c ) {
					return n + c.passages.length;
				}, 0 );
				if ( count ) {
					return mw.msg( 'qualitychecklist-problems', count );
				}
				// Messages that can be used here:
				// * qualitychecklist-fine
				// * qualitychecklist-manual
				// * qualitychecklist-pending
				// * qualitychecklist-attention
				return mw.msg( {
					ok: 'qualitychecklist-fine',
					manual: 'qualitychecklist-manual',
					pending: 'qualitychecklist-pending'
				}[ row.status ] || 'qualitychecklist-attention' );
			}
		}
	} );
	app.component( 'cdx-button', Codex.CdxButton );
	app.component( 'cdx-accordion', Codex.CdxAccordion );
	app.component( 'cdx-toggle-button-group', Codex.CdxToggleButtonGroup );
	app.mount( $mount[ 0 ] );
}
