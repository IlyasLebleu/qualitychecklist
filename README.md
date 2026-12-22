# Quality Checklist

A Wikipedia user script that gives editors a **pre-nomination checklist for Good Articles (GA / BA) and Featured Articles (FA / AdQ)**.

On any article, it adds a **"GA/FA checklist"** link to the *Tools* menu. The link opens a panel listing the criteria of the label you aim for, numbered as on the wiki's official criteria page. Automatic checks give each criterion a traffic light and list the passages to fix; criteria that cannot be checked automatically are marked as ones to judge yourself. The checks are hints for the editor, not a verdict.

> Status: early development.

## Supported wikis and labels

| Wiki | Labels | Criteria page |
|---|---|---|
| English Wikipedia | Good article, Featured article | [WP:GACR](https://en.wikipedia.org/wiki/Wikipedia:Good_article_criteria), [WP:FACR](https://en.wikipedia.org/wiki/Wikipedia:Featured_article_criteria) |
| French Wikipedia | Bon article, Article de qualité | [WP:BA](https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Bons_articles), [WP:AdQ](https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Articles_de_qualit%C3%A9) |
| test.wikipedia.org | as English Wikipedia | |

The panel shows the article's current label and the Lift Wing quality estimate, then one tab per label ("GA criteria", "FA criteria"; "Critères de BA", "Critères d’AdQ"). It opens on the Good Article (Bon article) tab for an article without a label, and on the Featured Article (Article de qualité) tab for an article that already has one. In each tab, every criterion is an accordion holding its sub-criteria as cards, with a status chip on each.

The criteria are summarised in the script's own words, with a link to the official wording of each one.

## Privacy

The script contacts only Wikimedia servers: the API of the wiki you are on (page history) and `api.wikimedia.org` (Lift Wing quality estimate). It stores nothing.

## Installation (on-wiki)

1. Publish the install file, `dist/qualitychecklist.js`, as a subpage of your user page, e.g. `User:<USERNAME>/qualitychecklist.js` (see *Deployment* below), or use an existing copy.
2. Add the following line to your [common.js](https://en.wikipedia.org/wiki/Special:MyPage/common.js) (or `Spécial:MaPage/common.js` on fr.wikipedia):

   ```js
   mw.loader.load( '//en.wikipedia.org/w/index.php?title=User:<USERNAME>/qualitychecklist.js&action=raw&ctype=text/javascript' );
   ```

3. Bypass your browser cache, then open any article.

## Repository layout

The code is split into small modules in `src/`; `npm run build` bundles them into the single install file `dist/qualitychecklist.js`. `dist/` is committed, so the install file can be taken straight from the repository. Rebuild it and commit it with every change to `src/`: CI fails if it does not match the sources.

```
src/
  index.js               entry point: adds the Tools menu link
  ui/                    the panel: panel.js (Vue app), panel.html (template), panel.css
  checklist.js           which label to show, statuses, rows of the panel
  checks/                the automatic checks, by theme; index.js registers them
  data/sites.js          supported wikis and their local settings
  data/checklists/       one file per label (GA, FA, BA, AdQ); index.js registers them
  i18n/                  interface messages, one file per language; i18n.js registers them
  passages.js            passages of the article that the checks point to
  liftwing.js            Lift Wing quality estimate
tests/                   tests of the data, the logic and the checks, run with npm test
rollup.config.mjs        the build
.claude/skills/          reference skills for AI coding agents (see below)
scripts/                 sync-skills.sh and the list of skills it copies
AGENTS.md, CLAUDE.md     instructions for AI coding agents
.github/                 issue/PR templates and the CI build workflow
```

### Using an AI coding agent

`AGENTS.md` holds the project rules for AI coding agents; `CLAUDE.md` loads it for Claude Code. `.claude/skills/` contains 20 skills from [Wikipedia-AI-Skills](https://github.com/fuzheado/Wikipedia-AI-Skills), covering the Wikimedia APIs, citations, page assessments, edit history and more. To update them, run `scripts/sync-skills.sh`; to add one, list it in `scripts/skills.txt` first.

## Development

Requirements: Node.js 18 or later.

```sh
npm install
npm run build       # bundle src/ into dist/qualitychecklist.js
npm run watch       # rebuild on every change
npm run lint        # build, then ESLint on src/ and on the bundle (Wikimedia config)
npm test            # checks the data, which label the panel opens on, and the checks on sample articles
```

The sources use `import`/`export` but otherwise only ES5, since the bundle is served to browsers as is: ESLint enforces it, on the sources and again on the bundle.

### Adding a label, a wiki, a check or a language

Each folder's `index.js` documents its format at the top.

- **A new label** (for example A-class on English Wikipedia): add a file in `src/data/checklists/` with its `rank` (A-class would sit between Good and Featured article), its badge category and its criteria, register it in `src/data/checklists/index.js`, and list it in its wiki's entry in `src/data/sites.js`.
- **A new wiki**: add an entry to `src/data/sites.js` (its checklists and the local names of sections and maintenance tags), and its checklists as above.
- **A new automatic check**: write it in the file of its theme in `src/checks/`, register it in `src/checks/index.js`, add its label message to every file in `src/i18n/`, and add its id to the `checks` of the criteria it supports.
- **A new interface language**: copy `src/i18n/en.js`, translate it, and register it in `src/i18n.js`. The checklist texts then need a version in that language too.

Then run `npm test`: it fails if a criterion names a check that does not exist, if an id is repeated, or if a text or message is missing in a language.

### Testing a change without publishing

Run `npm run build`, open any Wikipedia article, open the browser dev tools console, and paste the contents of `dist/qualitychecklist.js`.

### Deployment

The on-wiki copy is the published version. After a change is merged into `main`, a maintainer copies `dist/qualitychecklist.js` to `User:<USERNAME>/qualitychecklist.js`, with an edit summary that links to the commit.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released into the public domain under [the Unlicense](LICENSE). Anything published on a Wikimedia wiki is also released under CC BY-SA 4.0 and GFDL, as required by the [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use). By contributing, you agree to release your contribution into the public domain under the Unlicense.

The skills in `.claude/skills/` come from another project and keep their MIT licence: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
