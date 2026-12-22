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
const { siteChecklists, defaultChecklist, collectChecks, buildSections, overall } = await import( '../src/checklist.js' );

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
	ok( translated( list.abbr ), `${ id }: abbr missing in a language` );
	ok( translated( list.tab ), `${ id }: tab missing in a language` );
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

// Every checklist turns into sections (accordions) of items (cards);
// --verbose prints them. Skipped if the data is already broken.
const results = {};
Object.keys( CHECKS ).forEach( ( c ) => {
	results[ c ] = { status: 'ok', why: '', passages: [] };
} );
for ( const id of failures ? [] : Object.keys( CHECKLISTS ) ) {
	const sections = buildSections( id, results );
	ok( sections.length === CHECKLISTS[ id ].criteria.length, `${ id }: one section per top-level criterion` );
	sections.forEach( ( s ) => ok( s.items.some( ( r ) => r.type === 'item' ), `${ id } ${ s.key }: no card` ) );
	if ( process.argv.includes( '--verbose' ) ) {
		console.log( `\n== ${ id } (${ sections.length } sections)` );
		sections.forEach( ( s ) => {
			console.log( `# ${ s.num ? s.num + ' ' : '' }${ s.title } [${ s.status }]` );
			s.items.forEach( ( r ) => console.log( '  '.repeat( r.depth + 1 ) + ( r.type === 'heading' ? '# ' : '- ' ) +
				( r.num ? r.num + ' ' : '' ) + r.title + ` [${ r.status }]` + ( r.url ? ' ' + r.url : '' ) +
				( r.checks ? ' {' + r.checks.map( ( c ) => c.id ).join( ',' ) + '}' : '' ) ) );
		} );
	}
}

// Statuses and passage counts combine upwards: GA criterion 2 holds 2a and 2b.
if ( !failures ) {
	const mixed = Object.assign( {}, results, {
		uncited: { status: 'bad', why: '', passages: [ { id: 0 }, { id: 1 } ] },
		refquality: { status: 'warn', why: '', passages: [ { id: 2 } ] }
	} );
	const sections = buildSections( 'enwiki-ga', mixed );
	const two = sections.find( ( s ) => s.key === 'enwiki-ga:2' );
	ok( two.status === 'bad' && two.count === 3, `GA 2: status ${ two.status }, count ${ two.count }; expected bad, 3` );
	const neutral = sections.find( ( s ) => s.key === 'enwiki-ga:4' );
	ok( neutral.items.length === 1 && neutral.items[ 0 ].num === '4' && neutral.status === 'manual',
		'GA 4, without sub-criteria, is a section holding its own card, to judge by hand' );
	ok( overall( sections ) === 'bad', 'overall status is the worst checked status' );
}

console.log( failures ? `\n${ failures } FAILURES` : 'ALL CHECKS PASSED' );
process.exit( failures ? 1 : 0 );
