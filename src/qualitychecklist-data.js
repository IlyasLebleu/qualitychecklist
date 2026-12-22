/**
 * Quality Checklist: data. The supported wikis and the criteria of each label.
 *
 * Loaded by qualitychecklist.js when the panel opens, from the same place:
 * publish both files side by side (e.g. User:<you>/qualitychecklist.js and
 * User:<you>/qualitychecklist-data.js). This file only contains data; the
 * checks and the display are in qualitychecklist.js.
 *
 * Source & issues: https://github.com/IlyasLebleu/qualitychecklist
 *
 * Released into the public domain (the Unlicense). When published on-wiki, also under
 * CC BY-SA 4.0 and GFDL as required by the Wikimedia Terms of Use.
 */
( function () {
	'use strict';

	/* -----------------------------------------------------------------------
	 * 1. SITES
	 *
	 * Key: the wiki's wgWikiID. To support a new wiki, add an entry listing its
	 * checklists (from CHECKLISTS) and the local names used by the checks in
	 * qualitychecklist.js.
	 * --------------------------------------------------------------------- */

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

	/* -----------------------------------------------------------------------
	 * 2. CHECKLISTS
	 *
	 * One entry per label. Fields:
	 *   rank      order of the labels on a wiki, from the easiest to the hardest.
	 *             The panel opens on the first label the article does not have
	 *             yet, or on the hardest one if it has them all. A new level
	 *             (e.g. A-class between GA and FA) only needs the right rank.
	 *   name      shown in the label switch, per interface language.
	 *   badge     how to tell that the article already has the label. Only
	 *             categories are supported for now (read from wgCategories, so
	 *             no request); other methods can be added in hasBadge().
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
	 *             CHECKS in qualitychecklist.js). Only criteria without children
	 *             can have checks. A criterion without checks is shown as one
	 *             to judge by hand.
	 *   children  sub-criteria. A criterion with children is shown as a heading.
	 *
	 * Every title and text has an `en` and an `fr` version; tr() falls back to
	 * English for other interface languages.
	 * --------------------------------------------------------------------- */

	var CHECKLISTS = {
		'enwiki-ga': {
			rank: 1,
			name: { en: 'Good article', fr: 'Good article (GA)' },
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
		},

		'enwiki-fa': {
			rank: 2,
			name: { en: 'Featured article', fr: 'Featured article (FA)' },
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
		},

		'frwiki-ba': {
			rank: 1,
			name: { en: 'Bon article (BA)', fr: 'Bon article' },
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
		},

		'frwiki-adq': {
			rank: 2,
			name: { en: 'Article de qualité (AdQ)', fr: 'Article de qualité' },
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
		}
	};

	mw.libs.qualityChecklist = {
		sites: SITES,
		checklists: CHECKLISTS
	};
}() );
