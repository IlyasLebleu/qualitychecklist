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

import enwikiGa from './enwiki-ga.js';
import enwikiFa from './enwiki-fa.js';
import frwikiBa from './frwiki-ba.js';
import frwikiAdq from './frwiki-adq.js';

export default {
	'enwiki-ga': enwikiGa,
	'enwiki-fa': enwikiFa,
	'frwiki-ba': frwikiBa,
	'frwiki-adq': frwikiAdq
};
