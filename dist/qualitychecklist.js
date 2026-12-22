/**
 * Quality Checklist 0.1.0: pre-nomination checklist for Good and
 * Featured Articles on Wikipedia.
 *
 * GENERATED FILE, do not edit: built from https://github.com/IlyasLebleu/qualitychecklist
 * with `npm run build`. Edit the files in src/ instead.
 *
 * Released into the public domain (the Unlicense). When published on-wiki, also under
 * CC BY-SA 4.0 and GFDL as required by the Wikimedia Terms of Use.
 */
(function () {
	'use strict';

	var styles = "/* Styles of the panel and of the highlighted passages in the article. */\n\n.qualitychecklist-panel {\n\tposition: fixed;\n\ttop: 4em;\n\tright: 1em;\n\tz-index: 1000;\n\tbox-sizing: border-box;\n\twidth: 28em;\n\tmax-height: 80vh;\n\toverflow-y: auto;\n\tpadding: 0.5em 1em 1em;\n\tbackground: var( --background-color-base, #fff );\n\tcolor: var( --color-base, #202122 );\n\tborder: 1px solid var( --border-color-base, #a2a9b1 );\n\tborder-radius: 2px;\n\tbox-shadow: 0 2px 6px rgba( 0, 0, 0, 0.2 );\n\tfont-size: 0.875rem;\n}\n\n.qualitychecklist-head {\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: space-between;\n}\n\n.qualitychecklist-summary {\n\tmargin: 0.25em 0;\n}\n\n.qualitychecklist-num {\n\tmargin-right: 0.4em;\n\tfont-weight: bold;\n}\n\n.qualitychecklist-panel .cdx-button {\n\tposition: absolute;\n\ttop: 0.3em;\n\tright: 0.3em;\n\tz-index: 1001;\n}\n\n/* The \"Overall\" heading of a tab, with its status chip beside it. */\n.qualitychecklist-overall {\n\tdisplay: flex;\n\talign-items: center;\n\tgap: 0.5em;\n\tmargin: 0.75em 0 0.5em;\n}\n\n/* Sub-criteria: one card each, stacked inside their criterion's accordion. */\n.qualitychecklist-card {\n\tmargin-bottom: 0.5em;\n}\n\n/* The card's supporting text holds blocks: the criterion, then the checks. */\n.qualitychecklist-criterion {\n\tdisplay: block;\n\tmargin-bottom: 0.5em;\n}\n\n.qualitychecklist-checks {\n\tmargin: 0;\n\tlist-style: none;\n}\n\n.qualitychecklist-checks > li {\n\tmargin: 0 0 0.5em;\n}\n\n.qualitychecklist-checks > li > .cdx-info-chip {\n\tmargin-right: 0.4em;\n}\n\n.qualitychecklist-passages {\n\tmargin: 0.5em 0 0 1em;\n}\n\n.qualitychecklist-highlight {\n\tbackground: var( --background-color-warning-subtle, #fef6e7 );\n\toutline: 2px solid var( --color-warning, #edab00 );\n}\n\n.qualitychecklist-panel .cdx-tabs__list__item {\n\tfont-family: inherit;\n}";

	// Interface messages in English. Every key must exist in all languages (npm test checks it).

	var en = {
		'qualitychecklist-portlet': 'GA/FA checklist',
		'qualitychecklist-portlet-tooltip': 'Check this article against the Good or Featured Article criteria',
		'qualitychecklist-title': 'Pre-nomination checklist',
		'qualitychecklist-close': 'Close',
		'qualitychecklist-current-label': 'Current label:',
		'qualitychecklist-no-label': 'none',
		'qualitychecklist-class': 'Lift Wing estimate:',
		'qualitychecklist-class-unavailable': 'unavailable',
		'qualitychecklist-overall': 'Overall:',
		'qualitychecklist-problems': '$1 to fix',
		'qualitychecklist-fine': 'OK',
		'qualitychecklist-attention': 'To check',
		'qualitychecklist-pending': 'Checking...',
		'qualitychecklist-manual': 'Judge yourself',
		'qualitychecklist-manual-why': 'No automatic check for this criterion: read it and judge for yourself.',
		'qualitychecklist-official': 'Official wording',
		'qualitychecklist-refs-label': 'The article has references',
		'qualitychecklist-refs-bad': 'No reference list found.',
		'qualitychecklist-uncited-label': 'Paragraphs are sourced',
		'qualitychecklist-uncited-why': '$1 of $2 long paragraphs have no reference.',
		'qualitychecklist-needref-label': 'No “citation needed” tag',
		'qualitychecklist-needref-why': '$1 passages are flagged as needing a source.',
		'qualitychecklist-deadlinks-label': 'No dead link tag',
		'qualitychecklist-deadlinks-why': '$1 sources are flagged as dead links.',
		'qualitychecklist-citeerrors-label': 'No reference error',
		'qualitychecklist-citeerrors-why': '$1 reference errors in the text or the list.',
		'qualitychecklist-lead-label': 'The lead is developed',
		'qualitychecklist-lead-why': 'The lead has $1 words.',
		'qualitychecklist-short-label': 'No empty or very short section',
		'qualitychecklist-short-why': '$1 sections have fewer than 50 words.',
		'qualitychecklist-repeat-label': 'No repeated text',
		'qualitychecklist-repeat-why': '$1 passages repeat text, or a sentence already used elsewhere in the article.',
		'qualitychecklist-wpcleaner-label': 'WPCleaner was used in the last week',
		'qualitychecklist-wpcleaner-ok': 'Last WPCleaner edit: $1.',
		'qualitychecklist-wpcleaner-old': 'Last WPCleaner edit: $1 (older than a week).',
		'qualitychecklist-wpcleaner-none': 'No WPCleaner edit found in the last 30 days.',
		'qualitychecklist-distinct-label': 'Enough different sources',
		'qualitychecklist-distinct-why': '$1 different sources found (at least 5 expected).',
		'qualitychecklist-bookpages-label': 'Books seem to give a page or chapter',
		'qualitychecklist-bookpages-why': '$1 possible book references have no page or chapter number (indicative: book references take many forms).',
		'qualitychecklist-refquality-label': 'References are complete',
		'qualitychecklist-refquality-why': '$1 references have no title or link. Shortened footnotes are judged by the full citation they link to.',
		'qualitychecklist-refquality-broken': '$1 shortened footnotes link to a citation that is not in the article.',
		'qualitychecklist-wiki-unsupported': 'There is no checklist for this wiki yet. Supported: English and French Wikipedia, and the test wiki.'
	};

	// Interface messages in French. Every key must exist in all languages (npm test checks it).

	var fr = {
		'qualitychecklist-portlet': 'Checklist BA/AdQ',
		'qualitychecklist-portlet-tooltip': 'Vérifier cet article par rapport aux critères du Bon article ou de l’Article de qualité',
		'qualitychecklist-title': 'Liste de vérification avant proposition',
		'qualitychecklist-close': 'Fermer',
		'qualitychecklist-current-label': 'Label actuel :',
		'qualitychecklist-no-label': 'aucun',
		'qualitychecklist-class': 'Estimation Lift Wing :',
		'qualitychecklist-class-unavailable': 'indisponible',
		'qualitychecklist-overall': 'Bilan :',
		'qualitychecklist-problems': '$1 à corriger',
		'qualitychecklist-fine': 'OK',
		'qualitychecklist-attention': 'À vérifier',
		'qualitychecklist-pending': 'Vérification...',
		'qualitychecklist-manual': 'À juger soi-même',
		'qualitychecklist-manual-why': 'Aucun contrôle automatique pour ce critère : lisez-le et jugez par vous-même.',
		'qualitychecklist-official': 'Texte officiel',
		'qualitychecklist-refs-label': 'L’article contient des références',
		'qualitychecklist-refs-bad': 'Aucune liste de références trouvée.',
		'qualitychecklist-uncited-label': 'Les paragraphes sont sourcés',
		'qualitychecklist-uncited-why': '$1 paragraphes longs sur $2 n’ont aucune référence.',
		'qualitychecklist-needref-label': 'Aucun bandeau « référence nécessaire »',
		'qualitychecklist-needref-why': '$1 passages sont signalés comme à sourcer.',
		'qualitychecklist-deadlinks-label': 'Aucun lien brisé signalé',
		'qualitychecklist-deadlinks-why': '$1 sources sont signalées comme liens brisés.',
		'qualitychecklist-citeerrors-label': 'Aucune erreur de référence',
		'qualitychecklist-citeerrors-why': '$1 erreurs de référence dans le texte ou la liste.',
		'qualitychecklist-lead-label': 'L’introduction est développée',
		'qualitychecklist-lead-why': 'L’introduction compte $1 mots.',
		'qualitychecklist-short-label': 'Aucune section vide ou très courte',
		'qualitychecklist-short-why': '$1 sections font moins de 50 mots.',
		'qualitychecklist-repeat-label': 'Aucun texte répété',
		'qualitychecklist-repeat-why': '$1 passages répètent du texte, ou une phrase déjà employée ailleurs dans l’article.',
		'qualitychecklist-wpcleaner-label': 'WPCleaner a été passé dans la semaine',
		'qualitychecklist-wpcleaner-ok': 'Dernière modification avec WPCleaner : $1.',
		'qualitychecklist-wpcleaner-old': 'Dernière modification avec WPCleaner : $1 (il y a plus d’une semaine).',
		'qualitychecklist-wpcleaner-none': 'Aucune modification avec WPCleaner dans les 30 derniers jours.',
		'qualitychecklist-distinct-label': 'Assez de sources différentes',
		'qualitychecklist-distinct-why': '$1 sources différentes trouvées (au moins 5 attendues).',
		'qualitychecklist-bookpages-label': 'Les ouvrages semblent préciser une page ou un chapitre',
		'qualitychecklist-bookpages-why': '$1 références d’ouvrages possibles sans page ni chapitre (indicatif : les références d’ouvrages prennent de nombreuses formes).',
		'qualitychecklist-refquality-label': 'Les références sont complètes',
		'qualitychecklist-refquality-why': '$1 références n’ont ni titre ni lien. Les notes abrégées sont jugées d’après la référence complète vers laquelle elles pointent.',
		'qualitychecklist-refquality-broken': '$1 notes abrégées pointent vers une référence absente de l’article.',
		'qualitychecklist-wiki-unsupported': 'Aucune liste de vérification pour ce wiki pour l’instant. Wikis pris en charge : Wikipédia en anglais et en français, et le wiki de test.'
	};

	// Interface language and translations. To add a language, add a file in
	// i18n/ with every message key, and register it below.


	var messages = { en: en, fr: fr };

	// The interface language follows the user's MediaWiki setting, English otherwise.
	var lang = messages[ mw.config.get( 'wgUserLanguage' ) ] ? mw.config.get( 'wgUserLanguage' ) : 'en';

	// Text of a { en, fr, … } object (used by the checklist data) in the
	// interface language, English otherwise.
	function tr( text ) {
		return text ? ( text[ lang ] || text.en || '' ) : '';
	}

	function registerMessages() {
		mw.messages.set( messages[ lang ] );
	}

	var template = "<div>\n\t<cdx-button\n\t\tweight=\"quiet\"\n\t\t:aria-label=\"$i18n( 'qualitychecklist-close' ).text()\"\n\t\t@click=\"close\"\n\t>✕</cdx-button>\n\t<p v-if=\"!supported\">{{ $i18n( 'qualitychecklist-wiki-unsupported' ).text() }}</p>\n\n\t\n\t<cdx-tabs v-else v-model:active=\"selected\">\n\t\t<cdx-tab v-for=\"tab in tabs\" :key=\"tab.id\" :name=\"tab.id\" :label=\"tab.label\">\n\t\t\t\n\t\t\t<p v-if=\"supported\" class=\"qualitychecklist-summary\">\n\t\t\t\t<strong>{{ $i18n( 'qualitychecklist-current-label' ).text() }}</strong>\n\t\t\t\t{{ currentLabel || $i18n( 'qualitychecklist-no-label' ).text() }}\n\t\t\t</p>\n\t\t\t<p class=\"qualitychecklist-summary\">\n\t\t\t\t<strong>{{ $i18n( 'qualitychecklist-class' ).text() }}</strong> <span v-if=\"quality\">{{ quality }}</span><span\n\t\t\t\t\tv-else-if=\"qualityFailed\">{{ $i18n( 'qualitychecklist-class-unavailable' ).text() }}</span>\n\t\t\t</p>\n\t\t\t<p class=\"qualitychecklist-overall\">\n\t\t\t\t<strong>{{ $i18n( 'qualitychecklist-overall' ).text() }}</strong>\n\t\t\t\t<cdx-info-chip :status=\"chipStatus( tab.overall )\">{{ chipText( tab.overall, 0 ) }}</cdx-info-chip>\n\t\t\t</p>\n\n\t\t\t\n\t\t\t<cdx-accordion v-for=\"section in tab.sections\" :key=\"section.key\">\n\t\t\t\t<template #title>\n\t\t\t\t\t<span v-if=\"section.num\" class=\"qualitychecklist-num\">{{ section.num }}.</span>{{ section.title }}\n\t\t\t\t</template>\n\t\t\t\t<template #description>\n\t\t\t\t\t<cdx-info-chip :status=\"chipStatus( section.status )\">{{ chipText( section.status, section.count ) }}</cdx-info-chip>\n\t\t\t\t</template>\n\n\t\t\t\t<template v-for=\"row in section.items\" :key=\"row.key\">\n\t\t\t\t\t\n\t\t\t\t\t<h4 v-if=\"row.type === 'heading'\">\n\t\t\t\t\t\t<span v-if=\"row.num\" class=\"qualitychecklist-num\">{{ row.num }}.</span>{{ row.title }}\n\t\t\t\t\t</h4>\n\n\t\t\t\t\t\n\t\t\t\t\t<cdx-card v-else class=\"qualitychecklist-card\">\n\t\t\t\t\t\t<template #title>\n\t\t\t\t\t\t\t<span v-if=\"row.num\" class=\"qualitychecklist-num\">{{ row.num }}</span>{{ row.title }}\n\t\t\t\t\t\t</template>\n\t\t\t\t\t\t<template #description>\n\t\t\t\t\t\t\t<cdx-info-chip :status=\"chipStatus( row.status )\">{{ chipText( row.status, row.count ) }}</cdx-info-chip>\n\t\t\t\t\t\t</template>\n\t\t\t\t\t\t<template #supporting-text>\n\t\t\t\t\t\t\t<span class=\"qualitychecklist-criterion\">\n\t\t\t\t\t\t\t\t{{ row.text }}\n\t\t\t\t\t\t\t\t<a :href=\"row.url\" target=\"_blank\" rel=\"noopener\">{{ $i18n( 'qualitychecklist-official' ).text() }}</a>\n\t\t\t\t\t\t\t</span>\n\t\t\t\t\t\t\t<span v-if=\"!row.checks.length\" class=\"qualitychecklist-criterion\">\n\t\t\t\t\t\t\t\t{{ $i18n( 'qualitychecklist-manual-why' ).text() }}\n\t\t\t\t\t\t\t</span>\n\t\t\t\t\t\t\t<ul v-else class=\"qualitychecklist-checks\">\n\t\t\t\t\t\t\t\t<li v-for=\"c in row.checks\" :key=\"c.id\">\n\t\t\t\t\t\t\t\t\t<cdx-info-chip :status=\"chipStatus( c.status )\">{{ chipText( c.status, c.passages.length ) }}</cdx-info-chip>\n\t\t\t\t\t\t\t\t\t<strong>{{ label( c.id ) }}</strong>\n\t\t\t\t\t\t\t\t\t<div v-if=\"c.why\">{{ c.why }}</div>\n\t\t\t\t\t\t\t\t\t<ul v-if=\"c.passages.length\" class=\"qualitychecklist-passages\">\n\t\t\t\t\t\t\t\t\t\t<li v-for=\"p in c.passages\" :key=\"p.id\">\n\t\t\t\t\t\t\t\t\t\t\t<a href=\"#\" @click.prevent=\"go( p.id )\">{{ p.text }}</a>\n\t\t\t\t\t\t\t\t\t\t</li>\n\t\t\t\t\t\t\t\t\t</ul>\n\t\t\t\t\t\t\t\t</li>\n\t\t\t\t\t\t\t</ul>\n\t\t\t\t\t\t</template>\n\t\t\t\t\t</cdx-card>\n\t\t\t\t</template>\n\t\t\t</cdx-accordion>\n\t\t</cdx-tab>\n\t</cdx-tabs>\n</div>";

	// Passages of the article that a check points to. Each one keeps a reference
	// to its element, so that clicking it in the panel scrolls to it and
	// highlights it.

	var targets = [];

	function resetPassages() {
		targets = [];
	}

	// Records an element and returns { id, text } for the panel. `text` defaults
	// to the element's own text, shortened.
	function passage( el, text ) {
		targets.push( el );
		var clean = ( text || el.textContent ).replace( /\s+/g, ' ' ).trim();
		return { id: targets.length - 1, text: clean.length > 140 ? clean.slice( 0, 137 ) + '…' : clean };
	}

	function clearHighlight() {
		Array.prototype.forEach.call( document.querySelectorAll( '.qualitychecklist-highlight' ), function ( el ) {
			// The following classes are used here:
			// * qualitychecklist-highlight
			el.classList.remove( 'qualitychecklist-highlight' );
		} );
	}

	function highlight( id ) {
		clearHighlight();
		var el = targets[ id ];
		el.scrollIntoView( { behavior: 'smooth', block: 'center' } );
		// The following classes are used here:
		// * qualitychecklist-highlight
		el.classList.add( 'qualitychecklist-highlight' );
	}

	// Reads the article once into a structure that every check uses, plus small
	// helpers shared by the checks.


	function wordCount( text ) {
		return text.split( /\s+/ ).filter( Boolean ).length;
	}

	// 'bad' if `bad`, else 'warn' if `warn`, else 'ok'.
	function status( bad, warn ) {
		return bad ? 'bad' : ( warn ? 'warn' : 'ok' );
	}

	// Passages containing an inline maintenance template whose text matches `pattern`.
	function inlineTemplates( root, pattern ) {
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
	function readPage( root, site ) {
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

	// The Lift Wing article quality estimate for the current revision.

	var LIFTWING = 'https://api.wikimedia.org/service/lw/inference/v1/models/';

	// Resolves with the three most likely classes, e.g. "GA 61 % · B 30 % · FA 6 %".
	function fetchQuality() {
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

	/*
	 * Supported wikis. Key: the wiki's wgWikiID.
	 *
	 * To support a new wiki, add an entry listing its checklists (files in
	 * data/checklists/, registered in data/checklists/index.js) and the local
	 * names used by the checks in checks/.
	 */

	var SITES = {
		enwiki: {
			checklists: [ 'enwiki-ga', 'enwiki-fa' ],
			// Section titles that close an article and are not part of its body.
			endSections: /^(notes?|references?|citations?|footnotes|sources?|bibliography|works cited|further reading|see also|external links)$/i,
			// Inline tags that ask for a (better) source.
			needsSource: /citation needed|better source needed|unreliable source|failed verification|verification needed/i,
			deadLink: /dead link/i
		},
		frwiki: {
			checklists: [ 'frwiki-ba', 'frwiki-adq' ],
			endSections: /^(notes?|références?|notes et références|voir aussi|liens? externes?|bibliographie|sources?|articles? connexes?|annexes?)$/i,
			needsSource: /référence nécessaire|source nécessaire|passage à sourcer|source insuffisante|à sourcer/i,
			deadLink: /lien brisé|lien mort/i
		}
	};
	// The test wiki uses the English Wikipedia settings and criteria.
	SITES.testwiki = SITES.enwiki;

	// Good article criteria, English Wikipedia: https://en.wikipedia.org/wiki/Wikipedia:Good_article_criteria
	// Field reference: see data/checklists/index.js.

	var enwikiGa = {
		rank: 1,
		abbr: { en: 'GA', fr: 'GA' },
		tab: { en: 'GA criteria', fr: 'Critères de GA' },
		badge: { categories: [ 'Good articles' ] },
		page: { host: 'en.wikipedia.org', title: 'Wikipedia:Good article criteria' },
		criteria: [
			{
				id: 'quickfail',
				title: { en: 'Immediate failures', fr: 'Échecs immédiats' },
				anchor: 'Immediate failures',
				children: [
					{
						id: '0a',
						num: '0a',
						title: { en: 'Far from the criteria', fr: 'Loin des critères' },
						text: {
							en: 'The article must not be a long way from meeting any of the six criteria.',
							fr: 'L’article ne doit pas être très loin de remplir l’un des six critères.'
						}
					},
					{
						id: '0b',
						num: '0b',
						title: { en: 'Copyright violations, LLM misuse', fr: 'Violations du droit d’auteur, usage abusif d’IA' },
						text: {
							en: 'No copyright violation and no clear sign of misused large language models.',
							fr: 'Aucune violation du droit d’auteur ni signe clair d’un usage abusif de modèles de langage.'
						}
					},
					{
						id: '0c',
						num: '0c',
						title: { en: 'Valid cleanup banners', fr: 'Bandeaux de maintenance justifiés' },
						text: {
							en: 'No cleanup banner that is still justified (cleanup, POV, unreferenced…), and no large number of “citation needed”, “clarify” or similar tags.',
							fr: 'Aucun bandeau de maintenance encore justifié (cleanup, POV, unreferenced…), ni grand nombre de modèles « citation needed », « clarify » ou similaires.'
						},
						checks: [ 'needref' ]
					},
					{
						id: '0d',
						num: '0d',
						title: { en: 'Edit warring', fr: 'Guerre d’édition' },
						text: {
							en: 'The article must not be unstable because of an edit war.',
							fr: 'L’article ne doit pas être instable à cause d’une guerre d’édition.'
						}
					},
					{
						id: '0e',
						num: '0e',
						title: { en: 'Issues from a previous review', fr: 'Problèmes d’une évaluation précédente' },
						text: {
							en: 'Issues raised in an earlier GA review must have been addressed.',
							fr: 'Les problèmes relevés lors d’une évaluation GA précédente doivent avoir été traités.'
						}
					}
				]
			},
			{
				id: '1',
				num: '1',
				title: { en: 'Well-written', fr: 'Bien écrit' },
				anchor: '1',
				children: [
					{
						id: '1a',
						num: '1a',
						anchor: '1a',
						title: { en: 'Clear prose', fr: 'Style clair' },
						text: {
							en: 'Clear and concise prose that a broad audience can understand, with correct spelling and grammar. Professional-level prose is not required.',
							fr: 'Un style clair et concis, compréhensible par un large public, avec une orthographe et une grammaire correctes. Un style de niveau professionnel n’est pas exigé.'
						},
						checks: [ 'repeat' ]
					},
					{
						id: '1b',
						num: '1b',
						anchor: '1b',
						title: { en: 'Key Manual of Style points', fr: 'Points clés du Manual of Style' },
						text: {
							en: 'Follows the Manual of Style for the lead, layout, words to watch, fiction, embedded lists and table accessibility. The rest of the Manual of Style is not required.',
							fr: 'Respecte le Manual of Style pour l’introduction, la mise en page, les mots à surveiller, la fiction, les listes intégrées et l’accessibilité des tableaux. Le reste du Manual of Style n’est pas exigé.'
						},
						checks: [ 'lead', 'short' ]
					}
				]
			},
			{
				id: '2',
				num: '2',
				title: { en: 'Verifiable, no original research', fr: 'Vérifiable, sans travail inédit' },
				anchor: '2',
				children: [
					{
						id: '2a',
						num: '2a',
						anchor: '2a',
						title: { en: 'Reference list', fr: 'Liste de références' },
						text: {
							en: 'A list of all the sources, laid out as the guideline describes. Each source must be identifiable; consistent formatting is not required, and dead links are fine unless they are bare URLs.',
							fr: 'Une liste de toutes les sources, présentée selon la recommandation. Chaque source doit être identifiable ; une mise en forme homogène n’est pas exigée, et les liens morts sont acceptés s’ils ne sont pas des URL nues.'
						},
						checks: [ 'refs', 'citeerrors', 'refquality' ]
					},
					{
						id: '2b',
						num: '2b',
						anchor: '2b',
						title: { en: 'Reliable inline citations', fr: 'Sources fiables citées en ligne' },
						text: {
							en: 'Reliable sources are cited inline. Anything that could reasonably be challenged is cited by the end of its paragraph, except plot summaries and summaries of content cited elsewhere.',
							fr: 'Des sources fiables sont citées en ligne. Tout ce qui pourrait raisonnablement être contesté est sourcé au plus tard à la fin du paragraphe, sauf les résumés d’intrigue et ce qui résume un contenu sourcé ailleurs.'
						},
						checks: [ 'uncited', 'needref' ]
					},
					{
						id: '2c',
						num: '2c',
						anchor: '2c',
						title: { en: 'No original research', fr: 'Aucun travail inédit' },
						text: {
							en: 'Nothing in the article goes beyond what its sources say.',
							fr: 'Rien dans l’article ne va au-delà de ce que disent ses sources.'
						}
					},
					{
						id: '2d',
						num: '2d',
						anchor: '2d',
						title: { en: 'No copyright violation or plagiarism', fr: 'Ni violation du droit d’auteur ni plagiat' },
						text: {
							en: 'No copied or closely paraphrased text from the sources.',
							fr: 'Aucun texte copié ou paraphrasé de trop près depuis les sources.'
						}
					}
				]
			},
			{
				id: '3',
				num: '3',
				title: { en: 'Broad in its coverage', fr: 'Couverture large' },
				anchor: '3',
				children: [
					{
						id: '3a',
						num: '3a',
						anchor: '3a',
						title: { en: 'Main aspects', fr: 'Aspects principaux' },
						text: {
							en: 'Covers the main aspects of the topic. This is less demanding than the comprehensiveness asked of featured articles.',
							fr: 'Traite les aspects principaux du sujet. C’est moins exigeant que l’exhaustivité demandée aux articles de qualité.'
						}
					},
					{
						id: '3b',
						num: '3b',
						anchor: '3b',
						title: { en: 'Focused', fr: 'Centré sur le sujet' },
						text: {
							en: 'Stays on the topic without unnecessary detail, using summary style.',
							fr: 'Reste centré sur le sujet sans détails superflus, en style résumé.'
						}
					}
				]
			},
			{
				id: '4',
				num: '4',
				anchor: '4',
				title: { en: 'Neutral', fr: 'Neutre' },
				text: {
					en: 'Presents viewpoints fairly and without editorial bias, giving each its due weight.',
					fr: 'Présente les points de vue équitablement et sans parti pris, en donnant à chacun le poids qui lui revient.'
				}
			},
			{
				id: '5',
				num: '5',
				anchor: '5',
				title: { en: 'Stable', fr: 'Stable' },
				text: {
					en: 'Does not change significantly from day to day because of an edit war or content dispute. Ordinary improvements and reverted vandalism do not count.',
					fr: 'Ne change pas beaucoup d’un jour à l’autre à cause d’une guerre d’édition ou d’un conflit sur le contenu. Les améliorations ordinaires et les annulations de vandalisme ne comptent pas.'
				}
			},
			{
				id: '6',
				num: '6',
				title: { en: 'Illustrated, if possible', fr: 'Illustré, si possible' },
				anchor: '6',
				children: [
					{
						id: '6a',
						num: '6a',
						anchor: '6a',
						title: { en: 'Copyright status of media', fr: 'Statut légal des médias' },
						text: {
							en: 'Media are tagged with their copyright status, and non-free media have a valid use rationale.',
							fr: 'Les médias indiquent leur statut légal, et les médias non libres ont une justification d’usage valable.'
						}
					},
					{
						id: '6b',
						num: '6b',
						anchor: '6b',
						title: { en: 'Relevant, captioned media', fr: 'Médias pertinents et légendés' },
						text: {
							en: 'Media are relevant to the topic, with suitable captions and alt text.',
							fr: 'Les médias sont pertinents pour le sujet, avec des légendes et un texte alternatif adaptés.'
						}
					}
				]
			}
		]
	};

	// Featured article criteria, English Wikipedia: https://en.wikipedia.org/wiki/Wikipedia:Featured_article_criteria
	// Field reference: see data/checklists/index.js.

	var enwikiFa = {
		rank: 2,
		abbr: { en: 'FA', fr: 'FA' },
		tab: { en: 'FA criteria', fr: 'Critères de FA' },
		badge: { categories: [ 'Featured articles' ] },
		page: { host: 'en.wikipedia.org', title: 'Wikipedia:Featured article criteria' },
		criteria: [
			{
				id: '1',
				num: '1',
				title: { en: 'Content and sourcing', fr: 'Fond et sources' },
				anchor: '1',
				children: [
					{
						id: '1a',
						num: '1a',
						anchor: '1A',
						title: { en: 'Well-written', fr: 'Bien écrit' },
						text: {
							en: 'Engaging prose of a professional standard.',
							fr: 'Un style agréable à lire, de niveau professionnel.'
						},
						checks: [ 'repeat' ]
					},
					{
						id: '1b',
						num: '1b',
						anchor: '1B',
						title: { en: 'Comprehensive', fr: 'Complet' },
						text: {
							en: 'No major fact or detail is left out, and the subject is placed in context.',
							fr: 'Aucun fait ni détail majeur n’est omis, et le sujet est replacé dans son contexte.'
						}
					},
					{
						id: '1c',
						num: '1c',
						anchor: '1C',
						title: { en: 'Well-researched', fr: 'Bien documenté' },
						text: {
							en: 'A thorough, representative survey of the literature on the topic. Claims can be checked against high-quality reliable sources, with inline citations where appropriate.',
							fr: 'Un tour d’horizon complet et représentatif de la littérature sur le sujet. Les affirmations sont vérifiables dans des sources fiables de grande qualité, avec des citations en ligne là où il le faut.'
						},
						checks: [ 'refs', 'uncited', 'needref', 'deadlinks', 'distinct', 'bookpages' ]
					},
					{
						id: '1d',
						num: '1d',
						anchor: '1D',
						title: { en: 'Neutral', fr: 'Neutre' },
						text: {
							en: 'Views are presented fairly and without bias.',
							fr: 'Les points de vue sont présentés équitablement et sans parti pris.'
						}
					},
					{
						id: '1e',
						num: '1e',
						anchor: '1E',
						title: { en: 'Stable', fr: 'Stable' },
						text: {
							en: 'No ongoing edit war, and no large day-to-day changes outside the featured article process.',
							fr: 'Aucune guerre d’édition en cours, ni grands changements d’un jour à l’autre en dehors de la procédure de labellisation.'
						}
					},
					{
						id: '1f',
						num: '1f',
						anchor: '1F',
						title: { en: 'Copyright and plagiarism', fr: 'Droit d’auteur et plagiat' },
						text: {
							en: 'Follows the copyright policy, with no plagiarism or too-close paraphrasing.',
							fr: 'Respecte la politique sur le droit d’auteur, sans plagiat ni paraphrase trop proche.'
						}
					}
				]
			},
			{
				id: '2',
				num: '2',
				title: { en: 'Style guidelines', fr: 'Conventions de style' },
				anchor: '2',
				children: [
					{
						id: '2a',
						num: '2a',
						anchor: '2A',
						title: { en: 'Lead', fr: 'Introduction' },
						text: {
							en: 'A concise lead that summarises the topic and prepares the reader for the rest of the article.',
							fr: 'Une introduction concise qui résume le sujet et prépare le lecteur à la suite de l’article.'
						},
						checks: [ 'lead' ]
					},
					{
						id: '2b',
						num: '2b',
						anchor: '2B',
						title: { en: 'Appropriate structure', fr: 'Structure adaptée' },
						text: {
							en: 'A substantial but not overwhelming hierarchy of section headings.',
							fr: 'Une hiérarchie de titres de sections substantielle, mais pas écrasante.'
						},
						checks: [ 'short' ]
					},
					{
						id: '2c',
						num: '2c',
						anchor: '2C',
						title: { en: 'Consistent citations', fr: 'Références homogènes' },
						text: {
							en: 'Inline citations, where criterion 1c requires them, use footnotes and are formatted consistently. Citation templates are not required.',
							fr: 'Les citations en ligne, là où le critère 1c les exige, utilisent des notes et sont mises en forme de façon homogène. Les modèles de citation ne sont pas obligatoires.'
						},
						checks: [ 'citeerrors', 'refquality' ]
					}
				]
			},
			{
				id: '3',
				num: '3',
				anchor: '3',
				title: { en: 'Media', fr: 'Médias' },
				text: {
					en: 'Images and other media where appropriate, with short captions and an acceptable copyright status, following the image use policy. Non-free media meet the non-free content criteria.',
					fr: 'Des images et autres médias là où c’est pertinent, avec des légendes courtes et un statut légal acceptable, selon la politique d’utilisation des images. Les médias non libres respectent les critères du contenu non libre.'
				}
			},
			{
				id: '4',
				num: '4',
				anchor: '4',
				title: { en: 'Length', fr: 'Longueur' },
				text: {
					en: 'Stays focused on the main topic without unnecessary detail, using summary style where appropriate.',
					fr: 'Reste centré sur le sujet principal sans détails superflus, en style résumé là où c’est pertinent.'
				}
			}
		]
	};

	// Bon article, French Wikipedia: https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Bons_articles
	// Field reference: see data/checklists/index.js.

	var frwikiBa = {
		rank: 1,
		abbr: { en: 'BA', fr: 'BA' },
		tab: { en: 'BA criteria', fr: 'Critères de BA' },
		badge: { categories: [ 'Bon article' ] },
		page: { host: 'fr.wikipedia.org', title: 'Wikipédia:Bons articles' },
		criteria: [
			{
				id: 'fond',
				title: { en: 'Content criteria', fr: 'Critères de fond' },
				anchor: 'Critères de fond',
				children: [
					{
						id: 'fond-1',
						num: '1',
						title: { en: 'Useful to the reader', fr: 'Utile au lecteur' },
						text: {
							en: 'Gives an interested reader what they need to understand the topic: facts, concepts, explanations, neutrally presented viewpoints, references and links to related topics.',
							fr: 'Apporte au lecteur intéressé ce qu’il faut pour comprendre le sujet : faits, concepts, explications, points de vue présentés de façon neutre, références et liens vers les sujets connexes.'
						}
					},
					{
						id: 'fond-2',
						num: '2',
						title: { en: 'Clear for a non-specialist', fr: 'Clair pour un non-spécialiste' },
						text: {
							en: 'Clearly structured, coherent and educational (general points before specialised ones), accessible, without excessive jargon, and linking to general or specialised articles where needed.',
							fr: 'Clairement structuré, cohérent et didactique (les généralités avant les points spécialisés), accessible, sans abus de jargon, avec des liens vers des articles généraux ou spécialisés si besoin.'
						},
						checks: [ 'lead', 'short' ]
					},
					{
						id: 'fond-3',
						num: '3',
						title: { en: 'Neutral and verifiable', fr: 'Neutre et vérifiable' },
						text: {
							en: 'Neutral and reliable, and gives readers the means to verify the information.',
							fr: 'Neutre et fiable, et donne au lecteur les moyens de vérifier les informations.'
						},
						checks: [ 'uncited', 'needref', 'distinct' ]
					}
				]
			},
			{
				id: 'forme',
				title: { en: 'Form criteria', fr: 'Critères de forme' },
				anchor: 'Critères de forme',
				children: [
					{
						id: 'forme-1',
						num: '1',
						title: { en: 'Correct French', fr: 'Français correct' },
						text: {
							en: 'Flawless French, with foreign-language quotations translated; correct spelling, grammar and typography; a neutral, clear and precise style without stylistic effects.',
							fr: 'Un français irréprochable, avec les citations en langue étrangère traduites ; orthographe, grammaire et typographie correctes ; un style neutre, clair et précis, sans effets de style.'
						},
						checks: [ 'repeat' ]
					},
					{
						id: 'forme-2',
						num: '2',
						title: { en: 'Appropriate length', fr: 'Longueur adaptée' },
						text: {
							en: 'Neither too long nor too short for the topic, with balanced coverage of its important aspects.',
							fr: 'Ni trop long ni trop court pour le sujet, avec un traitement équilibré de ses aspects importants.'
						}
					},
					{
						id: 'forme-3',
						num: '3',
						title: { en: 'Cites its sources', fr: 'Cite ses sources' },
						text: {
							en: 'Cites its sources, in particular through notes.',
							fr: 'Cite ses sources, en particulier au moyen de notes.'
						},
						checks: [ 'refs', 'citeerrors', 'refquality', 'deadlinks', 'bookpages' ]
					},
					{
						id: 'forme-4',
						num: '4',
						title: { en: 'Wikified', fr: 'Wikifié' },
						text: {
							en: 'All the relevant internal links, and a reasonable number of red links.',
							fr: 'Tous les liens internes pertinents, et un nombre raisonnable de liens rouges.'
						},
						checks: [ 'wpcleaner' ]
					},
					{
						id: 'forme-5',
						num: '5',
						title: { en: 'Categories, templates, layout', fr: 'Catégories, modèles, mise en page' },
						text: {
							en: 'Has its categories and the banners and templates it needs, with a satisfactory layout.',
							fr: 'Dispose de ses catégories et des bandeaux et modèles nécessaires, avec une mise en page satisfaisante.'
						}
					},
					{
						id: 'forme-6',
						num: '6',
						title: { en: 'Stable', fr: 'Stable' },
						text: {
							en: 'Broadly stable: not the subject of an edit war.',
							fr: 'Globalement stable : ne fait pas l’objet d’une guerre d’édition.'
						}
					}
				]
			}
		]
	};

	// Article de qualité, French Wikipedia: https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Articles_de_qualit%C3%A9
	// Field reference: see data/checklists/index.js.

	var frwikiAdq = {
		rank: 2,
		abbr: { en: 'AdQ', fr: 'AdQ' },
		tab: { en: 'AdQ criteria', fr: 'Critères d’AdQ' },
		badge: { categories: [ 'Article de qualité' ] },
		page: { host: 'fr.wikipedia.org', title: 'Wikipédia:Articles de qualité' },
		criteria: [
			{
				id: '1',
				num: '1',
				title: { en: 'Well-written, complete, supported and neutral', fr: 'Bien écrit, complet, argumenté et neutre' },
				children: [
					{
						id: '1.1',
						num: '1.1',
						title: { en: 'Well-written', fr: 'Bien écrit' },
						text: {
							en: 'Correct, even refined, language without stylistic faults; flawless and consistent spelling, grammar and typography.',
							fr: 'Un niveau de langue correct, voire recherché, sans faute de style ; orthographe, grammaire et typographie irréprochables et homogènes.'
						},
						checks: [ 'repeat' ]
					},
					{
						id: '1.2',
						num: '1.2',
						title: { en: 'Complete', fr: 'Complet' },
						text: {
							en: 'Covers the whole topic without leaving out any major fact; related information can be developed in detailed articles. All relevant wikilinks are present, and red links are turned blue where possible.',
							fr: 'Traite le sujet en entier sans omettre de fait majeur ; les informations connexes peuvent être développées dans des articles détaillés. Tous les wikiliens pertinents sont présents, et les liens rouges sont bleuis autant que possible.'
						},
						checks: [ 'wpcleaner' ]
					},
					{
						id: '1.3',
						num: '1.3',
						title: { en: 'Supported by sources', fr: 'Argumenté' },
						text: {
							en: 'Facts are backed by precise evidence and reliable external references, with a part dedicated to sources and/or quotations and notes.',
							fr: 'Les faits sont étayés par des preuves précises et des références externes fiables, avec une partie consacrée aux sources et/ou des citations et des notes.'
						},
						checks: [ 'refs', 'uncited', 'needref', 'deadlinks', 'citeerrors', 'refquality', 'distinct', 'bookpages' ]
					},
					{
						id: '1.4',
						num: '1.4',
						title: { en: 'Neutral', fr: 'Neutre' },
						text: {
							en: 'Neither the neutrality of the article nor the accuracy of its facts is disputed.',
							fr: 'Ni la neutralité de l’article ni l’exactitude des faits rapportés ne prêtent à controverse.'
						}
					}
				]
			},
			{
				id: '2',
				num: '2',
				title: { en: 'Style conventions', fr: 'Conventions de style' },
				children: [
					{
						id: '2.1',
						num: '2.1',
						title: { en: 'Lead', fr: 'Résumé introductif' },
						text: {
							en: 'A lead that defines the topic and prepares the reader for the details that follow.',
							fr: 'Un résumé introductif qui cerne le sujet et prépare le lecteur aux détails qui suivent.'
						},
						checks: [ 'lead' ]
					},
					{
						id: '2.2',
						num: '2.2',
						title: { en: 'Clear sections', fr: 'Découpage clair' },
						text: {
							en: 'A clear division into sections and subsections.',
							fr: 'Un découpage clair en sections et sous-sections.'
						},
						checks: [ 'short' ]
					},
					{
						id: '2.3',
						num: '2.3',
						title: { en: 'Table of contents', fr: 'Table des matières' },
						text: {
							en: 'A substantial but not excessive table of contents.',
							fr: 'Une table des matières fournie sans être trop importante.'
						}
					}
				]
			},
			{
				id: '3',
				num: '3',
				title: { en: 'Illustrations', fr: 'Illustrations' },
				text: {
					en: 'Relevant illustrations that follow the guidelines, with short captions and an acceptable legal status. Not required if the topic does not lend itself to it or no free media exist.',
					fr: 'Des illustrations pertinentes conformes aux recommandations, avec des légendes courtes et un statut légal acceptable. Pas indispensables si le sujet ne s’y prête pas ou s’il n’existe pas de ressources libres.'
				}
			},
			{
				id: '4',
				num: '4',
				title: { en: 'Length and scope', fr: 'Longueur et limites du sujet' },
				text: {
					en: 'An appropriate length that stays within the topic, moving developments to detailed articles, with relevant further reading and external links.',
					fr: 'Une longueur adéquate, dans les limites du sujet, en déplaçant les développements dans des articles détaillés, avec une bibliographie et des liens externes pertinents.'
				}
			},
			{
				id: '5',
				num: '5',
				title: { en: 'Accessibility', fr: 'Accessibilité' },
				text: {
					en: 'Follows the main web accessibility practices listed on the AdQ accessibility page, for the article’s own content.',
					fr: 'Respecte les principales bonnes pratiques d’accessibilité listées sur la page dédiée des AdQ, pour le contenu propre de l’article.'
				}
			}
		]
	};

	/*
	 * The checklists, one file per label. To add a label, create its file here,
	 * register it below, and list it in its wiki's entry in data/sites.js.
	 *
	 * One entry per label. Fields:
	 *   rank      order of the labels on a wiki, from the easiest to the hardest.
	 *             The panel opens on the first label the article does not have
	 *             yet, or on the hardest one if it has them all. A new level
	 *             (e.g. A-class between GA and FA) only needs the right rank.
	 *   abbr      short name of the label (GA, AdQ…), shown as the article's
	 *             current label.
	 *   tab       title of the label's tab in the panel ("GA criteria").
	 *   badge     how to tell that the article already has the label. Only
	 *             categories are supported for now (read from wgCategories, so
	 *             no request); other methods can be added in hasBadge(), in checklist.js.
	 *   page      the official criteria page, linked from each criterion.
	 *   criteria  a tree that follows the numbering of the official page.
	 *
	 * Criterion fields:
	 *   id        stable identifier, unique within the checklist. Never rename.
	 *   num       the number shown, as on the official page (optional).
	 *   title     a short name; text: a summary in our own words. Both are
	 *             paraphrased, not copied: the official wording is under
	 *             CC BY-SA, and each criterion links to it instead.
	 *   anchor    the anchor of the criterion on the official page; children
	 *             without one link to their parent's anchor.
	 *   checks    ids of the automatic checks supporting a criterion (see
	 *             checks/index.js). Only criteria without children
	 *             can have checks. A criterion without checks is shown as one
	 *             to judge by hand.
	 *   children  sub-criteria. A criterion with children is shown as a heading.
	 *
	 * Every title and text has an `en` and an `fr` version; tr() falls back to
	 * English for other interface languages.
	 */


	var CHECKLISTS = {
		'enwiki-ga': enwikiGa,
		'enwiki-fa': enwikiFa,
		'frwiki-ba': frwikiBa,
		'frwiki-adq': frwikiAdq
	};

	// Checks on sources and references.


	function refs( page ) {
		var count = page.refItems.length;
		return {
			status: count ? 'ok' : 'bad',
			why: count ? '' : mw.msg( 'qualitychecklist-refs-bad' ),
			passages: []
		};
	}

	function uncited( page ) {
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

	function needref( page ) {
		var found = inlineTemplates( page.root, page.site.needsSource );
		return {
			status: status( found.length > 0 ),
			why: mw.msg( 'qualitychecklist-needref-why', found.length ),
			passages: found
		};
	}

	function deadlinks( page ) {
		var found = inlineTemplates( page.root, page.site.deadLink );
		return {
			status: status( false, found.length > 0 ),
			why: mw.msg( 'qualitychecklist-deadlinks-why', found.length ),
			passages: found
		};
	}

	function citeerrors( page ) {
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

	function refquality( page ) {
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

	function distinct( page ) {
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

	function bookpages( page ) {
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

	// Checks on the lead and the sections.


	function lead( page ) {
		var words = page.sections[ 0 ].words;
		return {
			status: status( words < 50, words < 150 ),
			why: mw.msg( 'qualitychecklist-lead-why', words ),
			passages: []
		};
	}

	function short( page ) {
		var found = page.body.filter( function ( s ) {
			return !s.hasChildren && s.words < 50;
		} );
		return {
			status: status( found.length > 3, found.length > 0 ),
			why: mw.msg( 'qualitychecklist-short-why', found.length ),
			passages: found.map( function ( s ) {
				return passage( s.el, s.title );
			} )
		};
	}

	// Checks on the prose.


	// Paragraphs that repeat the same words, and sentences used twice.
	function repeat( page ) {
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

	// Checks on the page history. These call the API, so they return a promise.

	var DAY = 24 * 3600 * 1000;

	// WPCleaner was used on the page in the last week.
	function wpcleaner() {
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

	/*
	 * The automatic checks, by id. Criteria in data/checklists/ refer to these ids.
	 *
	 * A check is a function that receives the article as read by readPage()
	 * (checks/page.js) and returns { status: 'ok' | 'warn' | 'bad', why: string,
	 * passages: [...] }, or a promise of it. Its label is the message
	 * qualitychecklist-<id>-label, in every file of i18n/.
	 *
	 * To add a check: write it in the file of its theme (or a new one), register
	 * it below, add its messages, and list its id in the criteria it supports.
	 * Checks only run when a checklist of the current wiki uses them.
	 */


	var CHECKS = {
		refs: refs,
		uncited: uncited,
		needref: needref,
		deadlinks: deadlinks,
		citeerrors: citeerrors,
		refquality: refquality,
		distinct: distinct,
		bookpages: bookpages,
		lead: lead,
		short: short,
		repeat: repeat,
		wpcleaner: wpcleaner
	};

	// Which label to show, how the checks combine into statuses, and how a
	// criteria tree becomes the rows displayed in the panel.


	// The settings of the given wiki (data/sites.js), or null if unsupported.
	function siteFor( wikiId ) {
		return SITES[ wikiId ] || null;
	}

	function checklist( id ) {
		return CHECKLISTS[ id ];
	}

	// Ids of the site's checklists, from the easiest label to the hardest.
	function siteChecklists( site ) {
		return site.checklists.slice().sort( function ( a, b ) {
			return CHECKLISTS[ a ].rank - CHECKLISTS[ b ].rank;
		} );
	}

	// Whether the article already has the label. Only badge categories are
	// supported; add other detection methods here.
	function hasBadge( list ) {
		var categories = mw.config.get( 'wgCategories' ) || [];
		return list.badge.categories.some( function ( c ) {
			return categories.indexOf( c ) !== -1;
		} );
	}

	// The highest label the article has among `ids`, or null.
	function currentBadge( ids ) {
		var held = ids.filter( function ( id ) {
			return hasBadge( CHECKLISTS[ id ] );
		} );
		return held.length ? held[ held.length - 1 ] : null;
	}

	// The first label above the article's current one, or the hardest label.
	function defaultChecklist( ids ) {
		var held = currentBadge( ids );
		var reached = held ? CHECKLISTS[ held ].rank : -Infinity;
		var next = ids.filter( function ( id ) {
			return CHECKLISTS[ id ].rank > reached;
		} )[ 0 ];
		return next || ids[ ids.length - 1 ];
	}

	// Ids of the checks used anywhere in the given checklists.
	function collectChecks( ids ) {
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
	function runChecks( checkIds, page, onUpdate ) {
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
	function worst( statuses ) {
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
	function overall( sections ) {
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
	function buildSections( id, results ) {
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

	// The checklist panel: a Vue app using Codex components, mounted when the
	// editor clicks the Tools menu link.


	// How our statuses map to Codex InfoChip statuses. Not yet known ('pending')
	// and to judge by hand ('manual') are neutral notices.
	var CHIP_STATUS = {
		ok: 'success',
		warn: 'warning',
		bad: 'error'
	};

	function mount( Vue, Codex ) {
		var site = siteFor( mw.config.get( 'wgWikiID' ) );
		var ids = site ? siteChecklists( site ) : [];
		var held = currentBadge( ids );
		var root = document.querySelector( '#mw-content-text .mw-parser-output' );

		var $mount = $( '<div>' ).attr( 'id', 'qualitychecklist-panel' ).addClass( 'qualitychecklist-panel' ).appendTo( document.body );
		var app = Vue.createMwApp( {
			template: template,
			data: function () {
				return {
					supported: !!site,
					// The active tab: the label to aim for next.
					selected: site ? defaultChecklist( ids ) : '',
					currentLabel: held ? tr( checklist( held ).abbr ) : '',
					results: {},
					quality: '',
					qualityFailed: false
				};
			},
			computed: {
				// One tab per label of the wiki, from the easiest to the hardest.
				tabs: function () {
					var results = this.results;
					return ids.map( function ( id ) {
						var sections = buildSections( id, results );
						return {
							id: id,
							label: tr( checklist( id ).tab ),
							sections: sections,
							overall: overall( sections )
						};
					} );
				}
			},
			created: function () {
				var vm = this;
				if ( site ) {
					var page = readPage( root, site );
					vm.results = runChecks( collectChecks( ids ), page, function ( id, result ) {
						vm.results[ id ] = result;
					} );
				}
				fetchQuality().then( function ( text ) {
					vm.quality = text;
				}, function () {
					vm.qualityFailed = true;
				} );
			},
			methods: {
				close: function () {
					clearHighlight();
					app.unmount();
					$mount.remove();
				},
				go: highlight,
				// Codex InfoChip status for one of our statuses.
				chipStatus: function ( s ) {
					return CHIP_STATUS[ s ] || 'notice';
				},
				label: function ( id ) {
					// Messages that can be used here:
					// * qualitychecklist-refs-label
					// * qualitychecklist-uncited-label
					// * qualitychecklist-needref-label
					// * qualitychecklist-deadlinks-label
					// * qualitychecklist-citeerrors-label
					// * qualitychecklist-lead-label
					// * qualitychecklist-short-label
					// * qualitychecklist-repeat-label
					// * qualitychecklist-wpcleaner-label
					// * qualitychecklist-distinct-label
					// * qualitychecklist-bookpages-label
					// * qualitychecklist-refquality-label
					return mw.msg( 'qualitychecklist-' + id + '-label' );
				},
				// Text of a status chip: the number of passages to fix if any,
				// otherwise the status in words.
				chipText: function ( s, count ) {
					if ( count ) {
						return mw.msg( 'qualitychecklist-problems', count );
					}
					// Messages that can be used here:
					// * qualitychecklist-fine
					// * qualitychecklist-manual
					// * qualitychecklist-pending
					// * qualitychecklist-attention
					return mw.msg( {
						ok: 'qualitychecklist-fine',
						manual: 'qualitychecklist-manual',
						pending: 'qualitychecklist-pending'
					}[ s ] || 'qualitychecklist-attention' );
				}
			}
		} );
		app.component( 'cdx-button', Codex.CdxButton );
		app.component( 'cdx-accordion', Codex.CdxAccordion );
		app.component( 'cdx-tabs', Codex.CdxTabs );
		app.component( 'cdx-tab', Codex.CdxTab );
		app.component( 'cdx-card', Codex.CdxCard );
		app.component( 'cdx-info-chip', Codex.CdxInfoChip );
		app.mount( $mount[ 0 ] );
	}

	/*
	 * Quality Checklist: criterion-by-criterion check of an article before a
	 * Good Article (GA, BA) or Featured Article (FA, AdQ) nomination.
	 *
	 * Entry point of the build (npm run build → dist/qualitychecklist.js). Adds a
	 * link to the Tools menu on articles; the panel (ui/panel.js) loads Vue and
	 * Codex only when the link is clicked.
	 */


	function init() {
		registerMessages();
		mw.util.addCSS( styles );
		var link = mw.util.addPortletLink(
			'p-tb',
			'#',
			mw.msg( 'qualitychecklist-portlet' ),
			't-qualitychecklist',
			mw.msg( 'qualitychecklist-portlet-tooltip' )
		);
		if ( !link ) {
			return;
		}
		$( link ).on( 'click', function ( e ) {
			e.preventDefault();
			if ( document.getElementById( 'qualitychecklist-panel' ) ) {
				return;
			}
			mw.loader.using( [ 'vue', '@wikimedia/codex', 'mediawiki.api' ] ).then( function ( require ) {
				mount( require( 'vue' ), require( '@wikimedia/codex' ) );
			} );
		} );
	}

	if (
		mw.config.get( 'wgNamespaceNumber' ) === 0 &&
		mw.config.get( 'wgArticleId' ) > 0 &&
		mw.config.get( 'wgAction' ) === 'view'
	) {
		mw.loader.using( 'mediawiki.util' ).then( function () {
			$( init );
		} );
	}

})();
