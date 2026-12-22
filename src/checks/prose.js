// Checks on the prose.

import { passage } from '../passages.js';
import { status } from './page.js';

// Paragraphs that repeat the same words, and sentences used twice.
export function repeat( page ) {
	var repeated = page.allParagraphs.filter( function ( p ) {
		var words = p.textContent.toLowerCase().split( /[\s.,;:!?"'()«»[\]-]+/ ).filter( Boolean );
		var seen = {};
		words.forEach( function ( w ) {
			seen[ w ] = true;
		} );
		return words.length >= 30 && Object.keys( seen ).length / words.length < 0.4;
	} );
	var firstSeen = {};
	var duplicates = [];
	page.allParagraphs.forEach( function ( para ) {
		var text = para.textContent.replace( /\[[^\]]{1,12}\]/g, '' );
		( text.match( /[^.!?…]+[.!?…]+/g ) || [] ).forEach( function ( sentence ) {
			var key = sentence.toLowerCase().replace( /\s+/g, ' ' ).trim();
			if ( key.split( ' ' ).length < 8 ) {
				return;
			}
			if ( firstSeen[ key ] && firstSeen[ key ] !== para ) {
				duplicates.push( { el: para, text: sentence.trim() } );
			} else if ( !firstSeen[ key ] ) {
				firstSeen[ key ] = para;
			}
		} );
	} );
	var found = repeated.map( function ( para ) {
		return passage( para );
	} ).concat( duplicates.map( function ( d ) {
		return passage( d.el, d.text );
	} ) );
	return {
		status: status( found.length > 0 ),
		why: mw.msg( 'qualitychecklist-repeat-why', found.length ),
		passages: found
	};
}
