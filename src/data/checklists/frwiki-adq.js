// Article de qualité, French Wikipedia: https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Articles_de_qualit%C3%A9
// Field reference: see data/checklists/index.js.

export default {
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
