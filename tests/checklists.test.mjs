// Checks the checklist data and the label selection logic, without a browser.
// Run: npm test   (add --verbose to print every checklist as the panel shows it)

// Minimal stand-ins for the MediaWiki globals the modules use.
let categories = [];
const config = { wgUserLanguage: 'en', wgCategories: [] };
globalThis.mw = {
	config: { get: ( k ) => ( k === 'wgCategories' ? categories : config[ k ] ) },
	util: {
		wikiUrlencode: ( t ) => encodeURIComponent( t.replace( / /g, '_' ) ).replace( /%3A/g, ':' ),
		escapeIdForLink: ( a ) => a.replace( / /g, '_' )
	},
	msg: ( k ) => k,
	messages: { set() {} }
};

// Imported after the globals exist, since some modules read them when loaded.
const { default: SITES } = await import( '../src/data/sites.js' );
const { default: CHECKLISTS } = await import( '../src/data/checklists/index.js' );
const { default: CHECKS } = await import( '../src/checks/index.js' );
const { messages } = await import( '../src/i18n.js' );
const { siteChecklists, defaultChecklist, collectChecks, buildRows } = await import( '../src/checklist.js' );

const languages = Object.keys( messages );
let failures = 0;
function ok( condition, message ) {
	if ( !condition ) {
		failures++;
		console.log( 'FAIL', message );
	}
}
const translated = ( t ) => t && languages.every( ( l ) => t[ l ] );

// Each wiki lists existing checklists, and each checklist belongs to a wiki.
for ( const [ wiki, site ] of Object.entries( SITES ) ) {
	site.checklists.forEach( ( id ) => ok( CHECKLISTS[ id ], `${ wiki } lists unknown checklist ${ id }` ) );
}
for ( const id of Object.keys( CHECKLISTS ) ) {
	ok( Object.values( SITES ).some( ( s ) => s.checklists.includes( id ) ), `checklist ${ id } is not listed in data/sites.js` );
}

// Criteria: unique ids, checks only on leaves and known, texts in every language.
for ( const [ id, list ] of Object.entries( CHECKLISTS ) ) {
	ok( typeof list.rank === 'number', `${ id }: rank` );
	ok( translated( list.name ), `${ id }: name missing in a language` );
	ok( list.badge && Array.isArray( list.badge.categories ), `${ id }: badge.categories` );
	ok( list.page && list.page.host && list.page.title, `${ id }: page` );
	const seen = new Set();
	( function walk( nodes ) {
		for ( const n of nodes ) {
			ok( !seen.has( n.id ), `${ id }: duplicate criterion id ${ n.id }` );
			seen.add( n.id );
			ok( translated( n.title ), `${ id } ${ n.id }: title missing in a language` );
			if ( n.children ) {
				ok( !n.checks, `${ id } ${ n.id }: checks on a criterion with children` );
				walk( n.children );
			} else {
				ok( translated( n.text ), `${ id } ${ n.id }: text missing in a language` );
			}
			( n.checks || [] ).forEach( ( c ) => ok( CHECKS[ c ], `${ id } ${ n.id }: unknown check ${ c }` ) );
		}
	}( list.criteria ) );
}

// Checks: each one is used, and has a label in every language.
const used = collectChecks( Object.keys( CHECKLISTS ) );
for ( const c of Object.keys( CHECKS ) ) {
	ok( used.includes( c ), `check ${ c } is not used by any criterion` );
	languages.forEach( ( l ) => ok( messages[ l ][ `qualitychecklist-${ c }-label` ], `check ${ c }: no label in ${ l }` ) );
}

// Messages: the same keys in every language.
const keys = JSON.stringify( Object.keys( messages.en ).sort() );
languages.forEach( ( l ) => ok( JSON.stringify( Object.keys( messages[ l ] ).sort() ) === keys, `messages in ${ l } do not have the same keys as in en` ) );

// The label the panel opens on.
const cases = [
	[ 'enwiki', [], 'enwiki-ga' ],
	[ 'enwiki', [ 'Good articles' ], 'enwiki-fa' ],
	[ 'enwiki', [ 'Featured articles' ], 'enwiki-fa' ],
	[ 'testwiki', [], 'enwiki-ga' ],
	[ 'testwiki', [ 'Good articles' ], 'enwiki-fa' ],
	[ 'frwiki', [], 'frwiki-ba' ],
	[ 'frwiki', [ 'Bon article' ], 'frwiki-adq' ],
	[ 'frwiki', [ 'Article de qualité' ], 'frwiki-adq' ]
];
for ( const [ wiki, cats, want ] of cases ) {
	categories = cats;
	const got = defaultChecklist( siteChecklists( SITES[ wiki ] ) );
	ok( got === want, `${ wiki } with categories ${ JSON.stringify( cats ) } opens on ${ got }, expected ${ want }` );
}

// Every checklist turns into rows; --verbose prints them. Skipped if the data
// is already broken, since rows cannot be built from it.
const results = {};
Object.keys( CHECKS ).forEach( ( c ) => {
	results[ c ] = { status: 'ok', why: '', passages: [] };
} );
for ( const id of failures ? [] : Object.keys( CHECKLISTS ) ) {
	const rows = buildRows( id, results );
	ok( rows.length > 0, `${ id }: no rows` );
	if ( process.argv.includes( '--verbose' ) ) {
		console.log( `\n== ${ id } (${ rows.length } rows)` );
		rows.forEach( ( r ) => console.log( '  '.repeat( r.depth ) + ( r.type === 'heading' ? '# ' : '- ' ) +
			( r.num ? r.num + ' ' : '' ) + r.title + ` [${ r.status }]` + ( r.url ? ' ' + r.url : '' ) +
			( r.checks ? ' {' + r.checks.map( ( c ) => c.id ).join( ',' ) + '}' : '' ) ) );
	}
}

console.log( failures ? `\n${ failures } FAILURES` : 'ALL CHECKS PASSED' );
process.exit( failures ? 1 : 0 );
