// Reads the article once into a structure that every check uses, plus small
// helpers shared by the checks.

import { passage } from '../passages.js';

export function wordCount( text ) {
	return text.split( /\s+/ ).filter( Boolean ).length;
}

// 'bad' if `bad`, else 'warn' if `warn`, else 'ok'.
export function status( bad, warn ) {
	return bad ? 'bad' : ( warn ? 'warn' : 'ok' );
}

// Passages containing an inline maintenance template whose text matches `pattern`.
export function inlineTemplates( root, pattern ) {
	return Array.prototype.filter.call( root.querySelectorAll( '.Inline-Template, .need_ref_tag' ), function ( el ) {
		return pattern.test( el.textContent );
	} ).map( function ( el ) {
		return passage( el.closest( 'p, li, td' ) || el );
	} );
}

function headingOf( el ) {
	var h = el.matches( 'h2, h3, h4, h5' ) ? el : el.querySelector( ':scope > h2, :scope > h3, :scope > h4, :scope > h5' );
	return h && el.matches( 'h2, h3, h4, h5, .mw-heading' ) ? h : null;
}

// Wikipedia wraps each section in a <section> element: flatten them.
function flatten( parent ) {
	var out = [];
	Array.prototype.forEach.call( parent.children, function ( child ) {
		if ( child.tagName === 'SECTION' ) {
			out = out.concat( flatten( child ) );
		} else {
			out.push( child );
		}
	} );
	return out;
}

function isReferenceList( node ) {
	return node.matches( '.reflist, .mw-references-wrap, ol.references, .navbox, .mw-empty-elt' ) ||
		!!node.querySelector( ':scope > ol.references' );
}

function getSections( root ) {
	var sections = [ { title: '', level: 1, nodes: [], el: null } ];
	flatten( root ).forEach( function ( child ) {
		var h = headingOf( child );
		if ( h ) {
			sections.push( {
				title: h.textContent.replace( /\[.*?\]/g, '' ).trim(),
				level: Number( h.tagName.charAt( 1 ) ),
				nodes: [],
				el: child
			} );
		} else {
			sections[ sections.length - 1 ].nodes.push( child );
		}
	} );
	return sections.map( function ( s, i ) {
		s.hasChildren = !!sections[ i + 1 ] && sections[ i + 1 ].level > s.level;
		s.words = wordCount( s.nodes.filter( function ( n ) {
			return !isReferenceList( n );
		} ).map( function ( n ) {
			return n.textContent;
		} ).join( ' ' ) );
		return s;
	} );
}

// Analyses the article (the .mw-parser-output element) for the given site
// settings (data/sites.js).
export function readPage( root, site ) {
	var sections = getSections( root );
	var bodyParagraphs = [];
	var allParagraphs = [];
	sections.forEach( function ( s, i ) {
		s.nodes.forEach( function ( n ) {
			if ( n.tagName === 'P' ) {
				allParagraphs.push( n );
				if ( i > 0 && !site.endSections.test( s.title ) ) {
					bodyParagraphs.push( n );
				}
			}
		} );
	} );
	return {
		root: root,
		site: site,
		sections: sections,
		body: sections.filter( function ( s ) {
			return s.el && !site.endSections.test( s.title );
		} ),
		allParagraphs: allParagraphs,
		longParagraphs: bodyParagraphs.filter( function ( p ) {
			return p.textContent.length >= 200;
		} ),
		refItems: Array.prototype.slice.call( root.querySelectorAll( 'ol.references li' ) )
	};
}
