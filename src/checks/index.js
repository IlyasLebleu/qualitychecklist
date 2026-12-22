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

import { refs, uncited, needref, deadlinks, citeerrors, refquality, distinct, bookpages } from './sources.js';
import { lead, short } from './structure.js';
import { repeat } from './prose.js';
import { wpcleaner } from './history.js';

export default {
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
