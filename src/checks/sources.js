// Checks on sources and references.

import { passage } from '../passages.js';
import { status, inlineTemplates } from './page.js';

export function refs( page ) {
	var count = page.refItems.length;
	return {
		status: count ? 'ok' : 'bad',
		why: count ? '' : mw.msg( 'qualitychecklist-refs-bad' ),
		passages: []
	};
}

export function uncited( page ) {
	var found = page.longParagraphs.filter( function ( p ) {
		return !p.querySelector( 'sup.reference' );
	} );
	var total = page.longParagraphs.length;
	var ratio = total ? found.length / total : 0;
	return {
		status: status( ratio > 0.25, found.length > 0 ),
		why: mw.msg( 'qualitychecklist-uncited-why', found.length, total ),
		passages: found.map( function ( p ) {
			return passage( p );
		} )
	};
}

export function needref( page ) {
	var found = inlineTemplates( page.root, page.site.needsSource );
	return {
		status: status( found.length > 0 ),
		why: mw.msg( 'qualitychecklist-needref-why', found.length ),
		passages: found
	};
}

export function deadlinks( page ) {
	var found = inlineTemplates( page.root, page.site.deadLink );
	return {
		status: status( false, found.length > 0 ),
		why: mw.msg( 'qualitychecklist-deadlinks-why', found.length ),
		passages: found
	};
}

export function citeerrors( page ) {
	var found = Array.prototype.map.call(
		page.root.querySelectorAll( '.mw-ext-cite-error, .cite_error, ol.references .error' ),
		function ( el ) {
			return passage( el.closest( 'p, li' ) || el );
		}
	);
	return {
		status: status( found.length > 0 ),
		why: mw.msg( 'qualitychecklist-citeerrors-why', found.length ),
		passages: found
	};
}

export function refquality( page ) {
	var weak = page.refItems.filter( function ( li ) {
		var text = li.textContent
			.replace( /(Revenir plus haut en|Jump up to)\s*:?[\d\s]*/gi, '' )
			.replace( /[\s↑^]+/g, ' ' ).trim();
		var pageOnly = /^((op\. ?cit\.|ibid\.?|id\.|ibidem|art\. ?cit\.)[ ,]*)?(pp?\.|page|pages)\s*[\d\-–, ]+\.?$/i.test( text );
		return !pageOnly && !li.querySelector( 'a.external, a[href^="http"]:not(.mw-cite-backlink a)' ) && text.length < 40;
	} );
	return {
		status: status( false, weak.length > 0 ),
		why: mw.msg( 'qualitychecklist-refquality-why', weak.length ),
		passages: weak.map( function ( li ) {
			return passage( li );
		} )
	};
}

export function distinct( page ) {
	var keys = {};
	page.refItems.forEach( function ( li ) {
		var key = li.textContent.replace( /[↑^]/g, '' )
			.replace( /\b(pp?\.|pages?|chap(itre)?\.?)\s*[\d\-–ivxlc,\s]+/gi, '' )
			.replace( /\((consulté|retrieved|accessed)[^)]*\)/gi, '' )
			.replace( /\b(retrieved|accessed)\b[^.]*\./gi, '' )
			.replace( /\s+/g, ' ' ).trim().toLowerCase().slice( 0, 45 );
		if ( key.length > 5 ) {
			keys[ key ] = true;
		}
	} );
	var count = Object.keys( keys ).length;
	return {
		status: status( count < 3, count < 5 ),
		why: mw.msg( 'qualitychecklist-distinct-why', count ),
		passages: []
	};
}

export function bookpages( page ) {
	var found = page.refItems.filter( function ( li ) {
		var isBook = li.querySelector( 'span.Z3988[title*="mtx:book"], cite.book, a[href*="Ouvrages_de_r"], a[href*="isbn" i]' );
		return isBook && !/\b(pp?\.|pages?|chap(itre|ter)?\.?|§)\s*\d|\bp\.?\s*\d/i.test( li.textContent );
	} );
	return {
		status: status( false, found.length > 0 ),
		why: mw.msg( 'qualitychecklist-bookpages-why', found.length ),
		passages: found.map( function ( li ) {
			return passage( li );
		} )
	};
}
