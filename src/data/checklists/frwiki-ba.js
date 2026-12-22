// Bon article, French Wikipedia: https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Bons_articles
// Field reference: see data/checklists/index.js.

export default {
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
