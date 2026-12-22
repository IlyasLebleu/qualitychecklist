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

export default SITES;
