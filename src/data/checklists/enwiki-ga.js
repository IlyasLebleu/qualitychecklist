// Good article criteria, English Wikipedia: https://en.wikipedia.org/wiki/Wikipedia:Good_article_criteria
// Field reference: see data/checklists/index.js.

export default {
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
