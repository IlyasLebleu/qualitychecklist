// Checks on the page history. These call the API, so they return a promise.

var DAY = 24 * 3600 * 1000;

// WPCleaner was used on the page in the last week.
export function wpcleaner() {
	return new mw.Api().get( {
		action: 'query',
		prop: 'revisions',
		titles: mw.config.get( 'wgPageName' ),
		rvprop: 'tags|timestamp',
		rvlimit: 'max',
		formatversion: 2
	} ).then( function ( res ) {
		var revs = res.query.pages[ 0 ].revisions || [];
		var hit = revs.filter( function ( r ) {
			return r.tags.indexOf( 'WPCleaner' ) !== -1 && Date.now() - Date.parse( r.timestamp ) <= 30 * DAY;
		} )[ 0 ];
		if ( !hit ) {
			return { status: 'bad', why: mw.msg( 'qualitychecklist-wpcleaner-none' ), passages: [] };
		}
		var date = hit.timestamp.slice( 0, 10 );
		return Date.now() - Date.parse( hit.timestamp ) <= 7 * DAY ?
			{ status: 'ok', why: mw.msg( 'qualitychecklist-wpcleaner-ok', date ), passages: [] } :
			{ status: 'warn', why: mw.msg( 'qualitychecklist-wpcleaner-old', date ), passages: [] };
	}, function () {
		return { status: 'warn', why: mw.msg( 'qualitychecklist-wpcleaner-none' ), passages: [] };
	} );
}
