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

// Text of a footnote or citation, without the "Jump up to" / "Revenir plus
// haut" backlinks.
function citationText( el ) {
	return el.textContent
		.replace( /(Revenir plus haut en|Jump up to)\s*:?[\d\s]*/gi, '' )
		.replace( /[\s↑^]+/g, ' ' ).trim();
}

// Whether `el` has a web link, other than the footnote's own backlinks.
function hasWebLink( el ) {
	return Array.prototype.some.call( el.querySelectorAll( 'a.external, a[href^="http"]' ), function ( a ) {
		return !a.closest( '.mw-cite-backlink' );
	} );
}

// Whether `el` describes a source well enough to find it: a link, or a text
// long enough to hold a title.
function describesSource( el ) {
	return hasWebLink( el ) || citationText( el ).length >= 40;
}

// Ids are sometimes percent-encoded in links (#CITEREFGu%C3%A9rin1970).
function anchorId( href ) {
	try {
		return decodeURIComponent( href.slice( 1 ) );
	} catch ( e ) {
		return href.slice( 1 );
	}
}

/*
 * Shortened footnotes ({{sfn}}, {{harvsp}}…) link to the full citation
 * elsewhere in the article: #CITEREFSmith2001 on a <cite> on the English
 * Wikipedia, #Smith2001 on a <span class="ouvrage"> on the French one.
 * Returns the full citation of each such link in the footnote, or null for a
 * link whose anchor is not in the article.
 */
function linkedCitations( li ) {
	var doc = li.ownerDocument;
	return Array.prototype.filter.call( li.querySelectorAll( 'a[href^="#"]' ), function ( a ) {
		return !a.closest( '.mw-cite-backlink' ) && !/^#cite_(note|ref)/.test( a.getAttribute( 'href' ) );
	} ).map( function ( a ) {
		var target = doc.getElementById( anchorId( a.getAttribute( 'href' ) ) );
		// An anchor template may only mark the place: then read its paragraph or list item.
		if ( target && !describesSource( target ) ) {
			target = target.closest( 'li, p, dd' ) || target;
		}
		return target;
	} );
}

export function refquality( page ) {
	var weak = [];
	var broken = [];
	page.refItems.forEach( function ( li ) {
		var linked = linkedCitations( li );
		if ( linked.length ) {
			if ( linked.indexOf( null ) !== -1 ) {
				broken.push( li );
			} else if ( !linked.every( describesSource ) ) {
				weak.push( li );
			}
			return;
		}
		var text = citationText( li );
		var pageOnly = /^((op\. ?cit\.|ibid\.?|id\.|ibidem|art\. ?cit\.)[ ,]*)?(pp?\.|page|pages)\s*[\d\-–, ]+\.?$/i.test( text );
		if ( !pageOnly && !describesSource( li ) ) {
			weak.push( li );
		}
	} );
	var why = [ mw.msg( 'qualitychecklist-refquality-why', weak.length ) ];
	if ( broken.length ) {
		why.push( mw.msg( 'qualitychecklist-refquality-broken', broken.length ) );
	}
	return {
		status: status( broken.length > 0, weak.length > 0 ),
		why: why.join( ' ' ),
		passages: broken.concat( weak ).map( function ( li ) {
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
