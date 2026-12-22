// Checks the checklist data and the label selection logic, without a browser.
// Run: npm test   (add --verbose to print every checklist as the panel shows it)
/* eslint-disable */
const fs = require('fs');
const path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8');
// Expose the script's internals to the test, with a way to give it the data as mount() does.
const src = read('qualitychecklist.js').replace(/\}\(\) \);\s*$/,
  'globalThis.__qc = { CHECKS, siteChecklists, defaultChecklist, currentBadge, buildRows, collectChecks, worst, messages,\n' +
  '  setData: function ( d ) { SITES = d.sites; CHECKLISTS = d.checklists; } };\n}() );');
let cats = [];
const cfg = { wgUserLanguage: 'en', wgCategories: [], wgNamespaceNumber: -1 };
globalThis.mw = { config: { get: k => k === 'wgCategories' ? cats : cfg[k] },
  util: { wikiUrlencode: t => encodeURIComponent(t.replace(/ /g, '_')).replace(/%3A/g, ':'), escapeIdForLink: a => a.replace(/ /g, '_') },
  msg: k => k, loader: { using: () => ({ then() {} }) }, libs: {} };
globalThis.$ = () => {};
globalThis.document = {};
eval(read('qualitychecklist-data.js'));
eval(src);
globalThis.__qc.setData(mw.libs.qualityChecklist);
Object.assign(globalThis.__qc, { SITES: mw.libs.qualityChecklist.sites, CHECKLISTS: mw.libs.qualityChecklist.checklists });
const q = globalThis.__qc; let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
// every referenced check exists, ids unique, checks only on leaves, texts in en+fr
for (const [id, cl] of Object.entries(q.CHECKLISTS)) {
  const seen = new Set();
  (function walk(nodes) { for (const n of nodes) {
    ok(!seen.has(n.id), id + ' duplicate id ' + n.id); seen.add(n.id);
    ok(n.title && n.title.en && n.title.fr, id + ' ' + n.id + ' title en/fr');
    if (n.children) { ok(!n.checks, id + ' ' + n.id + ' checks on parent'); walk(n.children); }
    else ok(n.text && n.text.en && n.text.fr, id + ' ' + n.id + ' text en/fr');
    (n.checks || []).forEach(c => ok(q.CHECKS[c], id + ' unknown check ' + c));
  } })(cl.criteria);
  ok(cl.name.en && cl.name.fr, id + ' name');
}
// every check is used somewhere, and every check has en+fr label
const used = q.collectChecks(Object.values(q.CHECKLISTS).map(c => ({ children: c.criteria })), []);
Object.keys(q.CHECKS).forEach(c => { ok(used.includes(c), 'check unused: ' + c);
  ok(q.messages.en['qualitychecklist-' + c + '-label'] && q.messages.fr['qualitychecklist-' + c + '-label'], 'label ' + c); });
ok(JSON.stringify(Object.keys(q.messages.en).sort()) === JSON.stringify(Object.keys(q.messages.fr).sort()), 'en/fr message keys differ');
// default selection
const cases = [
  ['enwiki', [], 'enwiki-ga'], ['enwiki', ['Good articles'], 'enwiki-fa'], ['enwiki', ['Featured articles'], 'enwiki-fa'],
  ['testwiki', [], 'enwiki-ga'], ['testwiki', ['Good articles'], 'enwiki-fa'],
  ['frwiki', [], 'frwiki-ba'], ['frwiki', ['Bon article'], 'frwiki-adq'], ['frwiki', ['Article de qualité'], 'frwiki-adq'],
];
for (const [wiki, c, want] of cases) { cats = c; const got = q.defaultChecklist(q.siteChecklists(q.SITES[wiki])); ok(got === want, `${wiki} ${JSON.stringify(c)} -> ${got}, want ${want}`); }
// rows
const results = {}; Object.keys(q.CHECKS).forEach(c => results[c] = { status: 'ok', why: '', passages: [] });
results.repeat = { status: 'bad', why: '', passages: [{ id: 0 }, { id: 1 }] };
results.wpcleaner = { status: 'pending', why: '', passages: [] };
if (process.argv.includes("--verbose")) for (const id of Object.keys(q.CHECKLISTS)) {
  const rows = q.buildRows(id, q.CHECKLISTS[id].criteria, results, 0, '', []);
  console.log('\n== ' + id + ' (' + rows.length + ' rows)');
  rows.forEach(r => console.log('  '.repeat(r.depth) + (r.type === 'heading' ? '# ' : '- ') + (r.num ? r.num + ' ' : '') + r.title + ' [' + r.status + ']' + (r.url ? ' ' + r.url : '') + (r.checks ? ' {' + r.checks.map(c => c.id).join(',') + '}' : '')));
}
console.log(fail ? `\n${fail} FAILURES` : '\nALL CHECKS PASSED');
process.exit(fail ? 1 : 0);
