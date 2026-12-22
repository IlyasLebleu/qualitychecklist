// The checklist panel: a Vue app using Codex components, mounted when the
// editor clicks the Tools menu link.

import template from './panel.html';
import { tr } from '../i18n.js';
import { readPage } from '../checks/page.js';
import { highlight, clearHighlight } from '../passages.js';
import { fetchQuality } from '../liftwing.js';
import {
	siteFor, checklist, siteChecklists, currentBadge, defaultChecklist,
	collectChecks, runChecks, buildSections, overall
} from '../checklist.js';

// How our statuses map to Codex InfoChip statuses. Not yet known ('pending')
// and to judge by hand ('manual') are neutral notices.
var CHIP_STATUS = {
	ok: 'success',
	warn: 'warning',
	bad: 'error'
};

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
				// The active tab: the label to aim for next.
				selected: site ? defaultChecklist( ids ) : '',
				currentLabel: held ? tr( checklist( held ).abbr ) : '',
				results: {},
				quality: '',
				qualityFailed: false
			};
		},
		computed: {
			// One tab per label of the wiki, from the easiest to the hardest.
			tabs: function () {
				var results = this.results;
				return ids.map( function ( id ) {
					var sections = buildSections( id, results );
					return {
						id: id,
						label: tr( checklist( id ).tab ),
						sections: sections,
						overall: overall( sections )
					};
				} );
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
			// Codex InfoChip status for one of our statuses.
			chipStatus: function ( s ) {
				return CHIP_STATUS[ s ] || 'notice';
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
			// Text of a status chip: the number of passages to fix if any,
			// otherwise the status in words.
			chipText: function ( s, count ) {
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
				}[ s ] || 'qualitychecklist-attention' );
			}
		}
	} );
	app.component( 'cdx-button', Codex.CdxButton );
	app.component( 'cdx-accordion', Codex.CdxAccordion );
	app.component( 'cdx-tabs', Codex.CdxTabs );
	app.component( 'cdx-tab', Codex.CdxTab );
	app.component( 'cdx-card', Codex.CdxCard );
	app.component( 'cdx-info-chip', Codex.CdxInfoChip );
	app.mount( $mount[ 0 ] );
}
