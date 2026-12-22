// Tests of the automatic checks on small hand-written articles, in a simulated
// browser (jsdom). Run: npm test

import { JSDOM } from 'jsdom';

globalThis.mw = {
	config: { get: () => 'en' },
	// Returns the key and its parameters, e.g. "qualitychecklist-refquality-why 2".
	msg: ( key, ...params ) => [ key ].concat( params ).join( ' ' ),
	messages: { set() {} }
};

const { refquality } = await import( '../src/checks/sources.js' );
const { readPage } = await import( '../src/checks/page.js' );
const { default: SITES } = await import( '../src/data/sites.js' );

let failures = 0;
function ok( condition, message ) {
	if ( !condition ) {
		failures++;
		console.log( 'FAIL', message );
	}
}

// Builds an article whose reference list holds `notes` (inner HTML of each
// <li>), followed by `bibliography` (HTML), as MediaWiki renders them.
function article( notes, bibliography = '' ) {
	const items = notes.map( ( n, i ) => `<li id="cite_note-${ i }"><span class="mw-cite-backlink"><a href="#cite_ref-${ i }">^</a></span> <span class="reference-text">${ n }</span></li>` );
	const html = `<div class="mw-parser-output"><p>Lead.</p><div class="mw-heading mw-heading2"><h2>References</h2></div>
		<div class="mw-references-wrap"><ol class="references">${ items.join( '' ) }</ol></div>${ bibliography }</div>`;
	const dom = new JSDOM( html );
	globalThis.document = dom.window.document;
	return readPage( dom.window.document.querySelector( '.mw-parser-output' ), SITES.enwiki );
}

function flagged( page ) {
	return refquality( page ).passages.map( ( p ) => p.text );
}

const fullBook = 'Smith, John (2001). <i>A Long and Descriptive Book Title</i>. Example Press.';

// Plain footnotes.
ok( flagged( article( [ fullBook ] ) ).length === 0, 'a full citation is complete' );
ok( flagged( article( [ 'Smith 2001.' ] ) ).length === 1, 'a short citation without link is flagged' );
ok( flagged( article( [ '<a class="external" href="https://example.org">Smith</a>' ] ) ).length === 0, 'a short citation with a link is complete' );
ok( flagged( article( [ 'p. 12.' ] ) ).length === 0, 'a page-only footnote is not flagged' );

// English Wikipedia: {{sfn}} → <cite id="CITEREF…">.
const enBiblio = `<ul><li><cite id="CITEREFSmith2001" class="citation book cs1">${ fullBook }</cite></li>
	<li><cite id="CITEREFDoe1999" class="citation book cs1">Doe 1999.</cite></li></ul>`;
ok( flagged( article( [ '<a href="#CITEREFSmith2001">Smith 2001</a>, p. 5.' ], enBiblio ) ).length === 0,
	'sfn: a shortened footnote linking to a full citation is complete' );
ok( flagged( article( [ '<a href="#CITEREFDoe1999">Doe 1999</a>, p. 5.' ], enBiblio ) ).length === 1,
	'sfn: a shortened footnote linking to a thin citation is flagged' );
ok( flagged( article( [ '<a href="#CITEREFSmith2001">Smith 2001</a>; <a href="#CITEREFDoe1999">Doe 1999</a>.' ], enBiblio ) ).length === 1,
	'sfn: a footnote is flagged if one of its citations is thin' );

// French Wikipedia: {{harvsp}} → <span class="ouvrage" id="…">.
const frBiblio = `<ul><li><span class="ouvrage" id="Durand2003">Jeanne Durand, <cite>Un titre d’ouvrage assez long</cite>, Paris, 2003</span></li></ul>`;
ok( flagged( article( [ '<a href="#Durand2003">Durand 2003</a>, <abbr>p.</abbr> 12.' ], frBiblio ) ).length === 0,
	'harvsp: a shortened footnote linking to a full citation is complete' );

// Anchors.
const accented = `<ul><li><cite id="CITEREFGuérin1970" class="citation book cs1">${ fullBook }</cite></li></ul>`;
ok( flagged( article( [ '<a href="#CITEREFGu%C3%A9rin1970">Guérin 1970</a>, p. 12.' ], accented ) ).length === 0,
	'a percent-encoded anchor is followed' );
const marker = `<ul><li><span id="Smith2001"></span>${ fullBook }</li></ul>`;
ok( flagged( article( [ '<a href="#Smith2001">Smith 2001</a>, p. 5.' ], marker ) ).length === 0,
	'an empty anchor marker is judged by its list item' );

const broken = refquality( article( [ '<a href="#CITEREFNobody2000">Nobody 2000</a>, p. 1.' ], enBiblio ) );
ok( broken.status === 'bad' && broken.passages.length === 1 && /refquality-broken 1/.test( broken.why ),
	'a shortened footnote linking to a missing citation is flagged as broken' );

console.log( failures ? `\n${ failures } FAILURES` : 'ALL CHECKS PASSED' );
process.exit( failures ? 1 : 0 );
