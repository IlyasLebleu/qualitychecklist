// Checks on the lead and the sections.

import { passage } from '../passages.js';
import { status } from './page.js';

export function lead( page ) {
	var words = page.sections[ 0 ].words;
	return {
		status: status( words < 50, words < 150 ),
		why: mw.msg( 'qualitychecklist-lead-why', words ),
		passages: []
	};
}

export function short( page ) {
	var found = page.body.filter( function ( s ) {
		return !s.hasChildren && s.words < 50;
	} );
	return {
		status: status( found.length > 3, found.length > 0 ),
		why: mw.msg( 'qualitychecklist-short-why', found.length ),
		passages: found.map( function ( s ) {
			return passage( s.el, s.title );
		} )
	};
}
