/**
 * Quality Checklist: criterion-by-criterion check of an article before a
 * Good Article (BA) or Featured Article (AdQ) nomination.
 *
 * Adds a link to the Tools menu. The panel shows the Lift Wing quality class,
 * then a traffic light per criterion; opening a criterion lists the passages
 * to fix, and clicking one scrolls to it and highlights it in the article.
 *
 * Source & issues: https://github.com/IlyasLebleu/qualitychecklist
 * Install: see README.md
 *
 * Released into the public domain (the Unlicense). When published on-wiki, also under
 * CC BY-SA 4.0 and GFDL as required by the Wikimedia Terms of Use.
 */
( function () {
	'use strict';

	var LIFTWING = 'https://api.wikimedia.org/service/lw/inference/v1/models/';
	var END_SECTIONS = /^(notes?|références?|notes et références|voir aussi|liens? externes?|bibliographie|sources?|articles? connexes?|annexes?)$/i;
	var NEEDS_SOURCE = /référence nécessaire|source nécessaire|citation needed|passage à sourcer|source insuffisante|à sourcer/i;
	var DEAD_LINK = /lien brisé|dead link|lien mort/i;

	var STYLES = [
		'.qualitychecklist-panel {',
		'  position: fixed;',
		'  top: 4em;',
		'  right: 1em;',
		'  z-index: 1000;',
		'  box-sizing: border-box;',
		'  width: 26em;',
		'  max-height: 80vh;',
		'  overflow-y: auto;',
		'  padding: 0.5em 1em 1em;',
		'  background: var( --background-color-base, #fff );',
		'  color: var( --color-base, #202122 );',
		'  border: 1px solid var( --border-color-base, #a2a9b1 );',
		'  border-radius: 2px;',
		'  box-shadow: 0 2px 6px rgba( 0, 0, 0, 0.2 );',
		'  font-size: 0.875rem;',
		'}',
		'',
		'.qualitychecklist-head {',
		'  display: flex;',
		'  align-items: center;',
		'  justify-content: space-between;',
		'}',
		'',
		'.qualitychecklist-dot {',
		'  display: inline-block;',
		'  width: 0.8em;',
		'  height: 0.8em;',
		'  margin-right: 0.5em;',
		'  border-radius: 50%;',
		'  background: var( --border-color-base, #a2a9b1 );',
		'}',
		'',
		'.qualitychecklist-dot--ok {',
		'  background: var( --color-success, #177860 );',
		'}',
		'',
		'.qualitychecklist-dot--warn {',
		'  background: var( --color-warning, #edab00 );',
		'}',
		'',
		'.qualitychecklist-dot--bad {',
		'  background: var( --color-error, #d73333 );',
		'}',
		'',
		'.qualitychecklist-passages {',
		'  margin: 0.5em 0 0 1em;',
		'}',
		'',
		'.qualitychecklist-highlight {',
		'  background: var( --background-color-warning-subtle, #fef6e7 );',
		'  outline: 2px solid var( --color-warning, #edab00 );',
		'}'
	].join( '\n' );

	var messages = {
		en: {
			'qualitychecklist-portlet': 'BA/AdQ checklist',
			'qualitychecklist-portlet-tooltip': 'Check this article against the Good Article criteria',
			'qualitychecklist-title': 'Pre-nomination checklist',
			'qualitychecklist-close': 'Close',
			'qualitychecklist-class': 'Lift Wing estimate',
			'qualitychecklist-class-unavailable': 'Lift Wing estimate unavailable',
			'qualitychecklist-overall': 'Overall',
			'qualitychecklist-problems': '$1 to fix',
			'qualitychecklist-fine': 'OK',
			'qualitychecklist-attention': 'To check',
			'qualitychecklist-section-sources': 'Sources',
			'qualitychecklist-section-structure': 'Structure',
			'qualitychecklist-section-prose': 'Prose',
			'qualitychecklist-refs-label': 'The article has references',
			'qualitychecklist-refs-bad': 'No reference list found.',
			'qualitychecklist-uncited-label': 'Paragraphs are sourced',
			'qualitychecklist-uncited-why': '$1 of $2 long paragraphs have no reference.',
			'qualitychecklist-needref-label': 'No “reference needed” tag',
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
			'qualitychecklist-section-form': 'Form',
			'qualitychecklist-wpcleaner-label': 'WPCleaner was used in the last week',
			'qualitychecklist-wpcleaner-ok': 'Last WPCleaner edit: $1.',
			'qualitychecklist-wpcleaner-old': 'Last WPCleaner edit: $1 (older than a week).',
			'qualitychecklist-wpcleaner-none': 'No WPCleaner edit found in the last 30 days.',
			'qualitychecklist-wpcleaner-pending': 'Checking the page history…',
			'qualitychecklist-distinct-label': 'Enough different sources',
			'qualitychecklist-distinct-why': '$1 different sources found (at least 5 expected).',
			'qualitychecklist-bookpages-label': 'Books seem to give a page or chapter',
			'qualitychecklist-bookpages-why': '$1 possible book references have no page or chapter number (indicative: book references take many forms).',
			'qualitychecklist-repeat-why': '$1 passages repeat text, or a sentence already used elsewhere in the article.',
			'qualitychecklist-refquality-label': 'References are complete',
			'qualitychecklist-refquality-why': '$1 references have no title or link.',
			'qualitychecklist-wiki-unsupported': 'The criteria only cover the French Wikipedia for now.'
		},
		fr: {
			'qualitychecklist-portlet': 'Checklist BA/AdQ',
			'qualitychecklist-portlet-tooltip': 'Vérifier cet article par rapport aux critères du Bon article',
			'qualitychecklist-title': 'Liste de vérification avant proposition',
			'qualitychecklist-close': 'Fermer',
			'qualitychecklist-class': 'Estimation Lift Wing',
			'qualitychecklist-class-unavailable': 'Estimation Lift Wing indisponible',
			'qualitychecklist-overall': 'Bilan',
			'qualitychecklist-problems': '$1 à corriger',
			'qualitychecklist-fine': 'OK',
			'qualitychecklist-attention': 'À vérifier',
			'qualitychecklist-section-sources': 'Sources',
			'qualitychecklist-section-structure': 'Structure',
			'qualitychecklist-section-prose': 'Prose',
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
			'qualitychecklist-section-form': 'Forme',
			'qualitychecklist-wpcleaner-label': 'WPCleaner a été passé dans la semaine',
			'qualitychecklist-wpcleaner-ok': 'Dernière modification avec WPCleaner : $1.',
			'qualitychecklist-wpcleaner-old': 'Dernière modification avec WPCleaner : $1 (il y a plus d’une semaine).',
			'qualitychecklist-wpcleaner-none': 'Aucune modification avec WPCleaner dans les 30 derniers jours.',
			'qualitychecklist-wpcleaner-pending': 'Lecture de l’historique de la page…',
			'qualitychecklist-distinct-label': 'Assez de sources différentes',
			'qualitychecklist-distinct-why': '$1 sources différentes trouvées (au moins 5 attendues).',
			'qualitychecklist-bookpages-label': 'Les ouvrages semblent préciser une page ou un chapitre',
			'qualitychecklist-bookpages-why': '$1 références d’ouvrages possibles sans page ni chapitre (indicatif : les références d’ouvrages prennent de nombreuses formes).',
			'qualitychecklist-repeat-why': '$1 passages répètent du texte, ou une phrase déjà employée ailleurs dans l’article.',
			'qualitychecklist-refquality-label': 'Les références sont complètes',
			'qualitychecklist-refquality-why': '$1 références n’ont ni titre ni lien.',
			'qualitychecklist-wiki-unsupported': 'Les critères ne couvrent pour l’instant que Wikipédia en français.'
		}
	};

	var lang = mw.config.get( 'wgUserLanguage' ) === 'fr' ? 'fr' : 'en';
	var targets = [];

	function wordCount( text ) {
		return text.split( /\s+/ ).filter( Boolean ).length;
	}

	function passage( el, text ) {
		targets.push( el );
		var clean = ( text || el.textContent ).replace( /\s+/g, ' ' ).trim();
		return { id: targets.length - 1, text: clean.length > 140 ? clean.slice( 0, 137 ) + '…' : clean };
	}

	function headingOf( el ) {
		var h = el.matches( 'h2, h3, h4, h5' ) ? el : el.querySelector( ':scope > h2, :scope > h3, :scope > h4, :scope > h5' );
		return h && el.matches( 'h2, h3, h4, h5, .mw-heading' ) ? h : null;
	}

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

	function status( bad, warn ) {
		return bad ? 'bad' : ( warn ? 'warn' : 'ok' );
	}

	function inlineTemplates( root, pattern ) {
		return Array.prototype.filter.call( root.querySelectorAll( '.Inline-Template, .need_ref_tag' ), function ( el ) {
			return pattern.test( el.textContent );
		} ).map( function ( el ) {
			return passage( el.closest( 'p, li, td' ) || el );
		} );
	}

	function runRules( root ) {
		targets = [];
		var sections = getSections( root );
		var body = sections.filter( function ( s ) {
			return s.el && !END_SECTIONS.test( s.title );
		} );
		var bodyParagraphs = [];
		var allParagraphs = [];
		sections.forEach( function ( s, i ) {
			s.nodes.forEach( function ( n ) {
				if ( n.tagName === 'P' ) {
					allParagraphs.push( n );
					if ( i > 0 && !END_SECTIONS.test( s.title ) ) {
						bodyParagraphs.push( n );
					}
				}
			} );
		} );
		var repeated = allParagraphs.filter( function ( p ) {
			var words = p.textContent.toLowerCase().split( /[\s.,;:!?"'()«»[\]-]+/ ).filter( Boolean );
			var seen = {};
			words.forEach( function ( w ) {
				seen[ w ] = true;
			} );
			return words.length >= 30 && Object.keys( seen ).length / words.length < 0.4;
		} );
		var firstSeen = {};
		var duplicates = [];
		allParagraphs.forEach( function ( para ) {
			var text = para.textContent.replace( /\[[^\]]{1,12}\]/g, '' );
			( text.match( /[^.!?…]+[.!?…]+/g ) || [] ).forEach( function ( sentence ) {
				var key = sentence.toLowerCase().replace( /\s+/g, ' ' ).trim();
				if ( key.split( ' ' ).length < 8 ) {
					return;
				}
				if ( firstSeen[ key ] && firstSeen[ key ] !== para ) {
					duplicates.push( { el: para, text: sentence.trim(), first: firstSeen[ key ] } );
				} else if ( !firstSeen[ key ] ) {
					firstSeen[ key ] = para;
				}
			} );
		} );
		var repeatPassages = repeated.map( function ( para ) {
			return passage( para );
		} ).concat( duplicates.map( function ( d ) {
			return passage( d.el, d.text );
		} ) );
		var refItems = Array.prototype.slice.call( root.querySelectorAll( 'ol.references li' ) );
		var sourceKeys = {};
		refItems.forEach( function ( li ) {
			var key = li.textContent.replace( /[↑^]/g, '' ).replace( /\b(pp?\.|pages?|chap(itre)?\.?)\s*[\d\-–ivxlc,\s]+/gi, '' )
				.replace( /\(consulté[^)]*\)/gi, '' ).replace( /\s+/g, ' ' ).trim().toLowerCase().slice( 0, 45 );
			if ( key.length > 5 ) {
				sourceKeys[ key ] = true;
			}
		} );
		var distinctCount = Object.keys( sourceKeys ).length;
		var bookNoPage = refItems.filter( function ( li ) {
			var isBook = li.querySelector( 'span.Z3988[title*="mtx:book"], a[href*="Ouvrages_de_r"], a[href*="isbn" i]' );
			return isBook && !/\b(pp?\.|pages?|chap(itre)?\.?|§)\s*\d|\bp\.?\s*\d/i.test( li.textContent );
		} );
		var weakRefs = refItems.filter( function ( li ) {
			var text = li.textContent.replace( /Revenir plus haut en\s*:?[\d\s]*/gi, '' ).replace( /[\s↑^]+/g, ' ' ).trim();
			var pageOnly = /^((op\. ?cit\.|ibid\.?|id\.|ibidem|art\. ?cit\.)[ ,]*)?(pp?\.|page|pages)\s*[\d\-–, ]+\.?$/i.test( text );
			return !pageOnly && !li.querySelector( 'a.external, a[href^="http"]:not(.mw-cite-backlink a)' ) && text.length < 40;
		} );

		var longParagraphs = bodyParagraphs.filter( function ( p ) {
			return p.textContent.length >= 200;
		} );
		var uncited = longParagraphs.filter( function ( p ) {
			return !p.querySelector( 'sup.reference' );
		} );
		var needRef = inlineTemplates( root, NEEDS_SOURCE );
		var deadLinks = inlineTemplates( root, DEAD_LINK );
		var citeErrors = Array.prototype.map.call(
			root.querySelectorAll( '.mw-ext-cite-error, .cite_error, ol.references .error' ),
			function ( el ) {
				return passage( el.closest( 'p, li' ) || el );
			}
		);
		var refCount = root.querySelectorAll( 'ol.references li' ).length;
		var leadWords = sections[ 0 ].words;
		var short = body.filter( function ( s ) {
			return !s.hasChildren && s.words < 50;
		} );
		var ratio = longParagraphs.length ? uncited.length / longParagraphs.length : 0;

		return [
			{
				group: 'sources',
				id: 'refs',
				status: refCount ? 'ok' : 'bad',
				why: refCount ? '' : mw.msg( 'qualitychecklist-refs-bad' ),
				passages: []
			},
			{
				group: 'sources',
				id: 'uncited',
				status: status( ratio > 0.25, uncited.length > 0 ),
				why: mw.msg( 'qualitychecklist-uncited-why', uncited.length, longParagraphs.length ),
				passages: uncited.map( function ( p ) {
					return passage( p );
				} )
			},
			{
				group: 'sources',
				id: 'needref',
				status: status( needRef.length > 0 ),
				why: mw.msg( 'qualitychecklist-needref-why', needRef.length ),
				passages: needRef
			},
			{
				group: 'sources',
				id: 'deadlinks',
				status: status( false, deadLinks.length > 0 ),
				why: mw.msg( 'qualitychecklist-deadlinks-why', deadLinks.length ),
				passages: deadLinks
			},
			{
				group: 'sources',
				id: 'citeerrors',
				status: status( citeErrors.length > 0 ),
				why: mw.msg( 'qualitychecklist-citeerrors-why', citeErrors.length ),
				passages: citeErrors
			},
			{
				group: 'sources',
				id: 'refquality',
				status: status( false, weakRefs.length > 0 ),
				why: mw.msg( 'qualitychecklist-refquality-why', weakRefs.length ),
				passages: weakRefs.map( function ( li ) {
					return passage( li );
				} )
			},
			{
				group: 'sources',
				id: 'distinct',
				status: status( distinctCount < 3, distinctCount < 5 ),
				why: mw.msg( 'qualitychecklist-distinct-why', distinctCount ),
				passages: []
			},
			{
				group: 'sources',
				id: 'bookpages',
				status: status( false, bookNoPage.length > 0 ),
				why: mw.msg( 'qualitychecklist-bookpages-why', bookNoPage.length ),
				passages: bookNoPage.map( function ( li ) {
					return passage( li );
				} )
			},
			{
				group: 'structure',
				id: 'lead',
				status: status( leadWords < 50, leadWords < 150 ),
				why: mw.msg( 'qualitychecklist-lead-why', leadWords ),
				passages: []
			},
			{
				group: 'structure',
				id: 'short',
				status: status( short.length > 3, short.length > 0 ),
				why: mw.msg( 'qualitychecklist-short-why', short.length ),
				passages: short.map( function ( s ) {
					return passage( s.el, s.title );
				} )
			},
			{
				group: 'prose',
				id: 'repeat',
				status: status( repeatPassages.length > 0 ),
				why: mw.msg( 'qualitychecklist-repeat-why', repeatPassages.length ),
				passages: repeatPassages
			},
			{
				group: 'form',
				id: 'wpcleaner',
				status: 'pending',
				why: mw.msg( 'qualitychecklist-wpcleaner-pending' ),
				passages: []
			}
		];
	}

	function overall( criteria ) {
		var all = criteria.map( function ( c ) {
			return c.status;
		} );
		return all.indexOf( 'bad' ) !== -1 ? 'bad' : ( all.indexOf( 'warn' ) !== -1 ? 'warn' : 'ok' );
	}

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

	function checkWpCleaner() {
		var DAY = 24 * 3600 * 1000;
		return $.ajax( {
			url: mw.util.wikiScript( 'api' ),
			dataType: 'json',
			data: {
				action: 'query',
				prop: 'revisions',
				titles: mw.config.get( 'wgPageName' ),
				rvprop: 'tags|timestamp',
				rvlimit: 'max',
				format: 'json',
				formatversion: 2
			}
		} ).then( function ( res ) {
			var revs = res.query.pages[ 0 ].revisions || [];
			var hit = revs.filter( function ( r ) {
				return r.tags.indexOf( 'WPCleaner' ) !== -1 && Date.now() - Date.parse( r.timestamp ) <= 30 * DAY;
			} )[ 0 ];
			if ( !hit ) {
				return { status: 'bad', why: mw.msg( 'qualitychecklist-wpcleaner-none' ) };
			}
			var date = hit.timestamp.slice( 0, 10 );
			return Date.now() - Date.parse( hit.timestamp ) <= 7 * DAY ?
				{ status: 'ok', why: mw.msg( 'qualitychecklist-wpcleaner-ok', date ) } :
				{ status: 'warn', why: mw.msg( 'qualitychecklist-wpcleaner-old', date ) };
		}, function () {
			return { status: 'warn', why: mw.msg( 'qualitychecklist-wpcleaner-none' ) };
		} );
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

	function mount( Vue, Codex ) {
		var root = document.querySelector( '#mw-content-text .mw-parser-output' );
		var supported = mw.config.get( 'wgWikiID' ) === 'frwiki';
		var criteria = supported ? runRules( root ) : [];
		var groups = [ 'sources', 'structure', 'prose', 'form' ].map( function ( g ) {
			return {
				id: g,
				items: criteria.filter( function ( c ) {
					return c.group === g;
				} )
			};
		} );

		var $mount = $( '<div>' ).attr( 'id', 'qualitychecklist-panel' ).addClass( 'qualitychecklist-panel' ).appendTo( document.body );
		var app = Vue.createMwApp( {
			data: function () {
				return {
					groups: groups,
					quality: '',
					qualityFailed: false,
					supported: supported
				};
			},
			computed: {
				overall: function () {
					var all = [];
					this.groups.forEach( function ( g ) {
						g.items.forEach( function ( c ) {
							if ( c.status !== 'pending' ) {
								all.push( c );
							}
						} );
					} );
					return all.length ? overall( all ) : '';
				}
			},
			created: function () {
				var vm = this;
				if ( supported ) {
					checkWpCleaner().then( function ( result ) {
						vm.groups.forEach( function ( g ) {
							g.items.forEach( function ( c ) {
								if ( c.id === 'wpcleaner' ) {
									c.status = result.status;
									c.why = result.why;
								}
							} );
						} );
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
				label: function ( c ) {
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
					return mw.msg( 'qualitychecklist-' + c.id + '-label' );
				},
				summary: function ( c ) {
					if ( c.passages.length ) {
						return mw.msg( 'qualitychecklist-problems', c.passages.length );
					}
					return c.status === 'ok' ? mw.msg( 'qualitychecklist-fine' ) : mw.msg( 'qualitychecklist-attention' );
				}
			},
			template: [
				'<div>',
				'<div class="qualitychecklist-head">',
				'<h2>{{ $i18n( "qualitychecklist-title" ).text() }}</h2>',
				'<cdx-button weight="quiet" aria-label="close" @click="close">✕</cdx-button>',
				'</div>',
				'<p class="qualitychecklist-quality">',
				'<strong>{{ $i18n( "qualitychecklist-class" ).text() }}</strong> ',
				'<span v-if="quality">{{ quality }}</span>',
				'<span v-else-if="qualityFailed">{{ $i18n( "qualitychecklist-class-unavailable" ).text() }}</span>',
				'</p>',
				'<p v-if="!supported">{{ $i18n( "qualitychecklist-wiki-unsupported" ).text() }}</p>',
				'<p v-else class="qualitychecklist-overall">',
				// The following classes are used here:
				// * qualitychecklist-dot--ok, qualitychecklist-dot--warn, qualitychecklist-dot--bad
				'<span :class="\'qualitychecklist-dot qualitychecklist-dot--\' + overall"></span>',
				'<strong>{{ $i18n( "qualitychecklist-overall" ).text() }}</strong>',
				'</p>',
				'<template v-for="g in groups" :key="g.id">',
				'<h3>{{ $i18n( "qualitychecklist-section-" + g.id ).text() }}</h3>',
				'<cdx-accordion v-for="c in g.items" :key="c.id">',
				'<template #title>',
				'<span :class="\'qualitychecklist-dot qualitychecklist-dot--\' + c.status"></span>{{ label( c ) }}',
				'</template>',
				'<template #description>{{ summary( c ) }}</template>',
				'<p v-if="c.why">{{ c.why }}</p>',
				'<ul v-if="c.passages.length" class="qualitychecklist-passages">',
				'<li v-for="p in c.passages" :key="p.id"><a href="#" @click.prevent="go( p.id )">{{ p.text }}</a></li>',
				'</ul>',
				'</cdx-accordion>',
				'</template>',
				'</div>'
			].join( '' )
		} );
		app.component( 'cdx-button', Codex.CdxButton );
		app.component( 'cdx-accordion', Codex.CdxAccordion );
		app.mount( $mount[ 0 ] );
	}

	function init() {
		mw.messages.set( messages[ lang ] );
		mw.util.addCSS( STYLES );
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
			mw.loader.using( [ 'vue', '@wikimedia/codex' ] ).then( function ( require ) {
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
}() );
