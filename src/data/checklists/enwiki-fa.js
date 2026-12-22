// Featured article criteria, English Wikipedia: https://en.wikipedia.org/wiki/Wikipedia:Featured_article_criteria
// Field reference: see data/checklists/index.js.

export default {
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
