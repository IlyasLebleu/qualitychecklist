// The Lift Wing article quality estimate for the current revision.

var LIFTWING = 'https://api.wikimedia.org/service/lw/inference/v1/models/';

// Resolves with the three most likely classes, e.g. "GA 61 % · B 30 % · FA 6 %".
export function fetchQuality() {
	var wiki = mw.config.get( 'wgWikiID' );
	var rev = mw.config.get( 'wgCurRevisionId' );
	return $.ajax( {
		url: LIFTWING + wiki + '-articlequality:predict',
		type: 'POST',
		contentType: 'application/json',
		dataType: 'json',
		data: JSON.stringify( { rev_id: rev } ) // eslint-disable-line camelcase
	} ).then( function ( res ) {
		var score = res[ wiki ].scores[ rev ].articlequality.score;
		var ranked = Object.keys( score.probability ).map( function ( k ) {
			return { name: k, pct: Math.round( score.probability[ k ] * 100 ) };
		} ).sort( function ( a, b ) {
			return b.pct - a.pct;
		} ).slice( 0, 3 );
		return ranked.map( function ( r ) {
			return r.name + ' ' + r.pct + ' %';
		} ).join( ' · ' );
	} );
}
