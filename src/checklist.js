// Which label to show, how the checks combine into statuses, and how a
// criteria tree becomes the rows displayed in the panel.

import SITES from './data/sites.js';
import CHECKLISTS from './data/checklists/index.js';
import CHECKS from './checks/index.js';
import { tr } from './i18n.js';
import { resetPassages } from './passages.js';

// The settings of the given wiki (data/sites.js), or null if unsupported.
export function siteFor( wikiId ) {
	return SITES[ wikiId ] || null;
}

export function checklist( id ) {
	return CHECKLISTS[ id ];
}

// Ids of the site's checklists, from the easiest label to the hardest.
export function siteChecklists( site ) {
	return site.checklists.slice().sort( function ( a, b ) {
		return CHECKLISTS[ a ].rank - CHECKLISTS[ b ].rank;
	} );
}

// Whether the article already has the label. Only badge categories are
// supported; add other detection methods here.
export function hasBadge( list ) {
	var categories = mw.config.get( 'wgCategories' ) || [];
	return list.badge.categories.some( function ( c ) {
		return categories.indexOf( c ) !== -1;
	} );
}

// The highest label the article has among `ids`, or null.
export function currentBadge( ids ) {
	var held = ids.filter( function ( id ) {
		return hasBadge( CHECKLISTS[ id ] );
	} );
	return held.length ? held[ held.length - 1 ] : null;
}

// The first label above the article's current one, or the hardest label.
export function defaultChecklist( ids ) {
	var held = currentBadge( ids );
	var reached = held ? CHECKLISTS[ held ].rank : -Infinity;
	var next = ids.filter( function ( id ) {
		return CHECKLISTS[ id ].rank > reached;
	} )[ 0 ];
	return next || ids[ ids.length - 1 ];
}

// Ids of the checks used anywhere in the given checklists.
export function collectChecks( ids ) {
	var out = [];
	function walk( nodes ) {
		nodes.forEach( function ( node ) {
			( node.checks || [] ).forEach( function ( id ) {
				if ( out.indexOf( id ) === -1 ) {
					out.push( id );
				}
			} );
			walk( node.children || [] );
		} );
	}
	ids.forEach( function ( id ) {
		walk( CHECKLISTS[ id ].criteria );
	} );
	return out;
}

// Runs the checks once. Returns a map of results by check id; asynchronous
// checks start as 'pending' and call onUpdate( id, result ) when done.
export function runChecks( checkIds, page, onUpdate ) {
	resetPassages();
	var results = {};
	checkIds.forEach( function ( id ) {
		var result = CHECKS[ id ]( page );
		if ( typeof result.then === 'function' ) {
			results[ id ] = { status: 'pending', why: mw.msg( 'qualitychecklist-pending' ), passages: [] };
			result.then( function ( r ) {
				onUpdate( id, r );
			} );
		} else {
			results[ id ] = result;
		}
	} );
	return results;
}

// Combined status: the worst one wins; no status at all means 'manual'.
export function worst( statuses ) {
	var order = [ 'bad', 'warn', 'pending', 'ok' ];
	for ( var i = 0; i < order.length; i++ ) {
		if ( statuses.indexOf( order[ i ] ) !== -1 ) {
			return order[ i ];
		}
	}
	return 'manual';
}

// Overall status of the sections: the worst status among criteria already
// checked automatically.
export function overall( sections ) {
	var statuses = [];
	sections.forEach( function ( s ) {
		s.items.forEach( function ( r ) {
			if ( r.type === 'item' && r.status !== 'pending' && r.status !== 'manual' ) {
				statuses.push( r.status );
			}
		} );
	} );
	return worst( statuses );
}

// Number of passages to fix found by the given checks, each check counted once.
function passageCount( checks ) {
	var seen = {};
	return checks.reduce( function ( n, c ) {
		if ( seen[ c.id ] ) {
			return n;
		}
		seen[ c.id ] = true;
		return n + c.passages.length;
	}, 0 );
}

function criterionUrl( list, anchor ) {
	var url = 'https://' + list.page.host + '/wiki/' + mw.util.wikiUrlencode( list.page.title );
	return anchor ? url + '#' + mw.util.escapeIdForLink( anchor ) : url;
}

function addRows( id, nodes, results, depth, parentAnchor, rows ) {
	nodes.forEach( function ( node ) {
		var anchor = node.anchor || parentAnchor;
		var key = id + ':' + node.id;
		if ( node.children ) {
			var heading = {
				type: 'heading',
				key: key,
				depth: depth,
				num: node.num || '',
				title: tr( node.title ),
				status: 'manual'
			};
			rows.push( heading );
			var start = rows.length;
			addRows( id, node.children, results, depth + 1, anchor, rows );
			heading.status = worst( rows.slice( start ).filter( function ( r ) {
				return r.type === 'item';
			} ).map( function ( r ) {
				return r.status;
			} ) );
			return;
		}
		var checks = ( node.checks || [] ).map( function ( checkId ) {
			var r = results[ checkId ];
			return { id: checkId, status: r.status, why: r.why, passages: r.passages };
		} );
		rows.push( {
			type: 'item',
			key: key,
			depth: depth,
			num: node.num || '',
			title: tr( node.title ),
			text: tr( node.text ),
			url: criterionUrl( CHECKLISTS[ id ], anchor ),
			checks: checks,
			count: passageCount( checks ),
			status: worst( checks.map( function ( c ) {
				return c.status;
			} ) )
		} );
	} );
	return rows;
}

/*
 * Turns checklist `id` into what the panel shows: one section per top-level
 * criterion, holding its sub-criteria as rows. A row is either an item (a
 * criterion without children, with its check results) or, below the first
 * level, a heading. A top-level criterion without children is its own single
 * item.
 */
export function buildSections( id, results ) {
	return CHECKLISTS[ id ].criteria.map( function ( node ) {
		var items = addRows( id, node.children || [ node ], results, 0, node.anchor || '', [] );
		var leaves = items.filter( function ( r ) {
			return r.type === 'item';
		} );
		return {
			key: id + ':' + node.id,
			num: node.num || '',
			title: tr( node.title ),
			items: items,
			count: passageCount( [].concat.apply( [], leaves.map( function ( r ) {
				return r.checks;
			} ) ) ),
			status: worst( leaves.map( function ( r ) {
				return r.status;
			} ) )
		};
	} );
}
