/**
 * Quality Checklist: criterion-by-criterion check of an article before a
 * Good Article (GA, BA) or Featured Article (FA, AdQ) nomination.
 *
 * Adds a link to the Tools menu. The panel shows the Lift Wing quality class,
 * then the criteria of the chosen label, numbered as on the wiki's criteria
 * page. Each criterion gets a traffic light from the automatic checks attached
 * to it; opening a criterion lists the passages to fix, and clicking one
 * scrolls to it and highlights it in the article.
 *
 * The supported wikis and the criteria of each label are data, kept in
 * qualitychecklist-data.js (SITES and CHECKLISTS). This file has:
 *   1. messages    interface text (English and French)
 *   2. CHECKS      the automatic checks, reusable by any criterion
 *   3. selection, status and display logic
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

	// The wikis and their checklists live in qualitychecklist-data.js, loaded by
	// loadData() when the panel opens; mount() fills these two variables.
	var SITES = {};
	var CHECKLISTS = {};
	var DATA_FILE = 'qualitychecklist-data.js';
	// The address this script was loaded from: the data file is looked for next to it.
	var scriptSrc = document.currentScript ? document.currentScript.src : '';

	/* -----------------------------------------------------------------------
	 * 1. Interface messages
	 * --------------------------------------------------------------------- */

	var messages = {
		en: {
			'qualitychecklist-portlet': 'GA/FA checklist',
			'qualitychecklist-portlet-tooltip': 'Check this article against the Good or Featured Article criteria',
			'qualitychecklist-title': 'Pre-nomination checklist',
			'qualitychecklist-close': 'Close',
			'qualitychecklist-target': 'Criteria to check:',
			'qualitychecklist-has-badge': 'This article already has the “$1” label.',
			'qualitychecklist-class': 'Lift Wing estimate',
			'qualitychecklist-class-unavailable': 'Lift Wing estimate unavailable',
			'qualitychecklist-overall': 'Overall',
			'qualitychecklist-problems': '$1 to fix',
			'qualitychecklist-fine': 'OK',
			'qualitychecklist-attention': 'To check',
			'qualitychecklist-pending': 'Checking…',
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
			'qualitychecklist-refquality-why': '$1 references have no title or link.',
			'qualitychecklist-data-error': 'The checklists could not be loaded: qualitychecklist-data.js was not found next to the script.',
			'qualitychecklist-wiki-unsupported': 'There is no checklist for this wiki yet. Supported: English and French Wikipedia, and the test wiki.'
		},
		fr: {
			'qualitychecklist-portlet': 'Checklist BA/AdQ',
			'qualitychecklist-portlet-tooltip': 'Vérifier cet article par rapport aux critères du Bon article ou de l’Article de qualité',
			'qualitychecklist-title': 'Liste de vérification avant proposition',
			'qualitychecklist-close': 'Fermer',
			'qualitychecklist-target': 'Critères à vérifier :',
			'qualitychecklist-has-badge': 'Cet article a déjà le label « $1 ».',
			'qualitychecklist-class': 'Estimation Lift Wing',
			'qualitychecklist-class-unavailable': 'Estimation Lift Wing indisponible',
			'qualitychecklist-overall': 'Bilan',
			'qualitychecklist-problems': '$1 à corriger',
			'qualitychecklist-fine': 'OK',
			'qualitychecklist-attention': 'À vérifier',
			'qualitychecklist-pending': 'Vérification…',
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
			'qualitychecklist-refquality-why': '$1 références n’ont ni titre ni lien.',
			'qualitychecklist-data-error': 'Impossible de charger les listes de vérification : qualitychecklist-data.js est introuvable à côté du script.',
			'qualitychecklist-wiki-unsupported': 'Aucune liste de vérification pour ce wiki pour l’instant. Wikis pris en charge : Wikipédia en anglais et en français, et le wiki de test.'
		}
	};

	var STYLES = [
		'.qualitychecklist-panel {',
		'  position: fixed;',
		'  top: 4em;',
		'  right: 1em;',
		'  z-index: 1000;',
		'  box-sizing: border-box;',
		'  width: 28em;',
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
		'.qualitychecklist-switch {',
		'  margin: 0.5em 0;',
		'}',
		'',
		'.qualitychecklist-num {',
		'  margin-right: 0.4em;',
		'  font-weight: bold;',
		'}',
		'',
		'.qualitychecklist-dot {',
		'  display: inline-block;',
		'  box-sizing: border-box;',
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
		'.qualitychecklist-dot--pending {',
		'  background: transparent;',
		'  border: 2px solid var( --border-color-base, #a2a9b1 );',
		'}',
		'',
		'.qualitychecklist-checks {',
		'  margin: 0.5em 0;',
		'  list-style: none;',
		'}',
		'',
		'.qualitychecklist-checks > li {',
		'  margin-bottom: 0.5em;',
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

	var lang = mw.config.get( 'wgUserLanguage' ) === 'fr' ? 'fr' : 'en';
	var targets = [];

	// Text of a { en, fr } object in the interface language, English otherwise.
	function tr( text ) {
		return text ? ( text[ lang ] || text.en || '' ) : '';
	}

	/* -----------------------------------------------------------------------
	 * 2. CHECKS
	 *
	 * Each check reads the article once analysed by readPage() and returns
	 * { status: 'ok' | 'warn' | 'bad', why: string, passages: [...] }, or a
	 * promise of it. Its label is the message qualitychecklist-<id>-label.
	 * Checks only run when the checklists of the current wiki use them.
	 * --------------------------------------------------------------------- */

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

	// Analyses the article once; every check reads the result.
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

	var CHECKS = {
		refs: function ( page ) {
			var count = page.refItems.length;
			return {
				status: count ? 'ok' : 'bad',
				why: count ? '' : mw.msg( 'qualitychecklist-refs-bad' ),
				passages: []
			};
		},

		uncited: function ( page ) {
			var uncited = page.longParagraphs.filter( function ( p ) {
				return !p.querySelector( 'sup.reference' );
			} );
			var total = page.longParagraphs.length;
			var ratio = total ? uncited.length / total : 0;
			return {
				status: status( ratio > 0.25, uncited.length > 0 ),
				why: mw.msg( 'qualitychecklist-uncited-why', uncited.length, page.longParagraphs.length ),
				passages: uncited.map( function ( p ) {
					return passage( p );
				} )
			};
		},

		needref: function ( page ) {
			var found = inlineTemplates( page.root, page.site.needsSource );
			return {
				status: status( found.length > 0 ),
				why: mw.msg( 'qualitychecklist-needref-why', found.length ),
				passages: found
			};
		},

		deadlinks: function ( page ) {
			var found = inlineTemplates( page.root, page.site.deadLink );
			return {
				status: status( false, found.length > 0 ),
				why: mw.msg( 'qualitychecklist-deadlinks-why', found.length ),
				passages: found
			};
		},

		citeerrors: function ( page ) {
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
		},

		refquality: function ( page ) {
			var weak = page.refItems.filter( function ( li ) {
				var text = li.textContent
					.replace( /(Revenir plus haut en|Jump up to)\s*:?[\d\s]*/gi, '' )
					.replace( /[\s↑^]+/g, ' ' ).trim();
				var pageOnly = /^((op\. ?cit\.|ibid\.?|id\.|ibidem|art\. ?cit\.)[ ,]*)?(pp?\.|page|pages)\s*[\d\-–, ]+\.?$/i.test( text );
				return !pageOnly && !li.querySelector( 'a.external, a[href^="http"]:not(.mw-cite-backlink a)' ) && text.length < 40;
			} );
			return {
				status: status( false, weak.length > 0 ),
				why: mw.msg( 'qualitychecklist-refquality-why', weak.length ),
				passages: weak.map( function ( li ) {
					return passage( li );
				} )
			};
		},

		distinct: function ( page ) {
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
		},

		bookpages: function ( page ) {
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
		},

		lead: function ( page ) {
			var words = page.sections[ 0 ].words;
			return {
				status: status( words < 50, words < 150 ),
				why: mw.msg( 'qualitychecklist-lead-why', words ),
				passages: []
			};
		},

		short: function ( page ) {
			var short = page.body.filter( function ( s ) {
				return !s.hasChildren && s.words < 50;
			} );
			return {
				status: status( short.length > 3, short.length > 0 ),
				why: mw.msg( 'qualitychecklist-short-why', short.length ),
				passages: short.map( function ( s ) {
					return passage( s.el, s.title );
				} )
			};
		},

		repeat: function ( page ) {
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
		},

		wpcleaner: function () {
			var DAY = 24 * 3600 * 1000;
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
	};

	/* -----------------------------------------------------------------------
	 * 3. Selection, status and display logic
	 * --------------------------------------------------------------------- */

	// Ids of the checks used anywhere in the given criteria trees.
	function collectChecks( nodes, out ) {
		nodes.forEach( function ( node ) {
			( node.checks || [] ).forEach( function ( id ) {
				if ( out.indexOf( id ) === -1 ) {
					out.push( id );
				}
			} );
			collectChecks( node.children || [], out );
		} );
		return out;
	}

	/*
	 * Runs the checks once. Returns a map of results by check id; asynchronous
	 * checks start as 'pending' and call onUpdate( id, result ) when done.
	 */
	function runChecks( ids, page, onUpdate ) {
		targets = [];
		var results = {};
		ids.forEach( function ( id ) {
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

	function hasBadge( checklist ) {
		var categories = mw.config.get( 'wgCategories' ) || [];
		return checklist.badge.categories.some( function ( c ) {
			return categories.indexOf( c ) !== -1;
		} );
	}

	// The site's checklists, from the easiest label to the hardest.
	function siteChecklists( site ) {
		return site.checklists.slice().sort( function ( a, b ) {
			return CHECKLISTS[ a ].rank - CHECKLISTS[ b ].rank;
		} );
	}

	// The highest label the article has, or null.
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

	function criterionUrl( checklist, anchor ) {
		var url = 'https://' + checklist.page.host + '/wiki/' + mw.util.wikiUrlencode( checklist.page.title );
		return anchor ? url + '#' + mw.util.escapeIdForLink( anchor ) : url;
	}

	/*
	 * Flattens a criteria tree into display rows: criteria with children become
	 * headings, the others become items carrying their check results.
	 */
	function buildRows( checklistId, nodes, results, depth, parentAnchor, rows ) {
		var checklist = CHECKLISTS[ checklistId ];
		nodes.forEach( function ( node ) {
			var anchor = node.anchor || parentAnchor;
			var key = checklistId + ':' + node.id;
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
				buildRows( checklistId, node.children, results, depth + 1, anchor, rows );
				heading.status = worst( rows.slice( start ).filter( function ( r ) {
					return r.type === 'item';
				} ).map( function ( r ) {
					return r.status;
				} ) );
				return;
			}
			var checks = ( node.checks || [] ).map( function ( id ) {
				var r = results[ id ];
				return { id: id, status: r.status, why: r.why, passages: r.passages };
			} );
			rows.push( {
				type: 'item',
				key: key,
				depth: depth,
				num: node.num || '',
				title: tr( node.title ),
				text: tr( node.text ),
				url: criterionUrl( checklist, anchor ),
				checks: checks,
				status: worst( checks.map( function ( c ) {
					return c.status;
				} ) )
			} );
		} );
		return rows;
	}

	/*
	 * Loads qualitychecklist-data.js from next to this script, unless it is
	 * already there (e.g. pasted in the console first). Resolves with the data,
	 * or with null if it cannot be found.
	 */
	function loadData() {
		var url = scriptSrc.replace( /qualitychecklist\.js/, DATA_FILE );
		if ( mw.libs.qualityChecklist || !url || url === scriptSrc ) {
			return $.Deferred().resolve( mw.libs.qualityChecklist || null ).promise();
		}
		return mw.loader.getScript( url ).then( function () {
			return mw.libs.qualityChecklist || null;
		}, function () {
			return null;
		} );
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

	function mount( Vue, Codex, data ) {
		if ( data ) {
			SITES = data.sites;
			CHECKLISTS = data.checklists;
		}
		var site = SITES[ mw.config.get( 'wgWikiID' ) ];
		var ids = site ? siteChecklists( site ) : [];
		var held = currentBadge( ids );
		var root = document.querySelector( '#mw-content-text .mw-parser-output' );

		var $mount = $( '<div>' ).attr( 'id', 'qualitychecklist-panel' ).addClass( 'qualitychecklist-panel' ).appendTo( document.body );
		var app = Vue.createMwApp( {
			data: function () {
				return {
					dataError: !data,
					supported: !!site,
					selected: site ? defaultChecklist( ids ) : '',
					options: ids.map( function ( id ) {
						return { value: id, label: tr( CHECKLISTS[ id ].name ) };
					} ),
					badge: held ? tr( CHECKLISTS[ held ].name ) : '',
					results: {},
					quality: '',
					qualityFailed: false
				};
			},
			computed: {
				rows: function () {
					if ( !this.selected ) {
						return [];
					}
					return buildRows( this.selected, CHECKLISTS[ this.selected ].criteria, this.results, 0, '', [] );
				},
				overall: function () {
					return worst( this.rows.filter( function ( r ) {
						return r.type === 'item' && r.status !== 'pending' && r.status !== 'manual';
					} ).map( function ( r ) {
						return r.status;
					} ) );
				}
			},
			created: function () {
				var vm = this;
				if ( site ) {
					var checkIds = collectChecks( ids.map( function ( id ) {
						return { children: CHECKLISTS[ id ].criteria };
					} ), [] );
					var page = readPage( root, site );
					vm.results = runChecks( checkIds, page, function ( id, result ) {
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
				dot: function ( s ) {
					// The following classes are used here:
					// * qualitychecklist-dot--ok
					// * qualitychecklist-dot--warn
					// * qualitychecklist-dot--bad
					// * qualitychecklist-dot--pending
					// * qualitychecklist-dot--manual
					return 'qualitychecklist-dot qualitychecklist-dot--' + s;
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
				summary: function ( row ) {
					var count = row.checks.reduce( function ( n, c ) {
						return n + c.passages.length;
					}, 0 );
					if ( count ) {
						return mw.msg( 'qualitychecklist-problems', count );
					}
					return mw.msg( {
						ok: 'qualitychecklist-fine',
						manual: 'qualitychecklist-manual',
						pending: 'qualitychecklist-pending'
					}[ row.status ] || 'qualitychecklist-attention' );
				}
			},
			template: [
				'<div>',
				'<div class="qualitychecklist-head">',
				'<h2>{{ $i18n( "qualitychecklist-title" ).text() }}</h2>',
				'<cdx-button weight="quiet" :aria-label="$i18n( \'qualitychecklist-close\' ).text()"',
				' @click="close">✕</cdx-button>',
				'</div>',
				'<p class="qualitychecklist-quality">',
				'<strong>{{ $i18n( "qualitychecklist-class" ).text() }}</strong> ',
				'<span v-if="quality">{{ quality }}</span>',
				'<span v-else-if="qualityFailed">{{ $i18n( "qualitychecklist-class-unavailable" ).text() }}</span>',
				'</p>',
				'<p v-if="dataError">{{ $i18n( "qualitychecklist-data-error" ).text() }}</p>',
				'<p v-else-if="!supported">{{ $i18n( "qualitychecklist-wiki-unsupported" ).text() }}</p>',
				'<template v-else>',
				'<p v-if="badge">{{ $i18n( "qualitychecklist-has-badge", badge ).text() }}</p>',
				'<div class="qualitychecklist-switch">',
				'<div>{{ $i18n( "qualitychecklist-target" ).text() }}</div>',
				'<cdx-toggle-button-group v-model="selected" :buttons="options"></cdx-toggle-button-group>',
				'</div>',
				'<p class="qualitychecklist-overall">',
				'<span :class="dot( overall )"></span>',
				'<strong>{{ $i18n( "qualitychecklist-overall" ).text() }}</strong>',
				'</p>',
				'<template v-for="row in rows" :key="row.key">',
				'<h3 v-if="row.type === \'heading\' && row.depth === 0">',
				'<span :class="dot( row.status )"></span>',
				'<span v-if="row.num" class="qualitychecklist-num">{{ row.num }}.</span>{{ row.title }}',
				'</h3>',
				'<h4 v-else-if="row.type === \'heading\'">',
				'<span :class="dot( row.status )"></span>',
				'<span v-if="row.num" class="qualitychecklist-num">{{ row.num }}.</span>{{ row.title }}',
				'</h4>',
				'<cdx-accordion v-else>',
				'<template #title>',
				'<span :class="dot( row.status )"></span>',
				'<span v-if="row.num" class="qualitychecklist-num">{{ row.num }}</span>{{ row.title }}',
				'</template>',
				'<template #description>{{ summary( row ) }}</template>',
				'<p>{{ row.text }} <a :href="row.url" target="_blank" rel="noopener">',
				'{{ $i18n( "qualitychecklist-official" ).text() }}</a></p>',
				'<p v-if="!row.checks.length">{{ $i18n( "qualitychecklist-manual-why" ).text() }}</p>',
				'<ul v-else class="qualitychecklist-checks">',
				'<li v-for="c in row.checks" :key="c.id">',
				'<span :class="dot( c.status )"></span><strong>{{ label( c.id ) }}</strong>',
				'<div v-if="c.why">{{ c.why }}</div>',
				'<ul v-if="c.passages.length" class="qualitychecklist-passages">',
				'<li v-for="p in c.passages" :key="p.id"><a href="#" @click.prevent="go( p.id )">{{ p.text }}</a></li>',
				'</ul>',
				'</li>',
				'</ul>',
				'</cdx-accordion>',
				'</template>',
				'</template>',
				'</div>'
			].join( '' )
		} );
		app.component( 'cdx-button', Codex.CdxButton );
		app.component( 'cdx-accordion', Codex.CdxAccordion );
		app.component( 'cdx-toggle-button-group', Codex.CdxToggleButtonGroup );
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
			$.when(
				mw.loader.using( [ 'vue', '@wikimedia/codex', 'mediawiki.api' ] ),
				loadData()
			).then( function ( require, data ) {
				mount( require( 'vue' ), require( '@wikimedia/codex' ), data );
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
