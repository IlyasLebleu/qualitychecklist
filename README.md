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

The panel opens on the Good Article (Bon article) criteria for an article without a label, and on the Featured Article (Article de qualité) criteria for an article that already has one. A switch at the top of the panel shows the other label.

The criteria are summarised in the script's own words, with a link to the official wording of each one.

## Privacy

The script contacts only Wikimedia servers: the API of the wiki you are on (page history) and `api.wikimedia.org` (Lift Wing quality estimate). It stores nothing.

## Installation (on-wiki)

1. Publish `src/qualitychecklist.js` and `src/qualitychecklist-data.js` as two subpages of your user page, side by side (see *Deployment* below), or use an existing copy.
2. Add the following line to your [common.js](https://en.wikipedia.org/wiki/Special:MyPage/common.js) (or `Spécial:MaPage/common.js` on fr.wikipedia):

   ```js
   mw.loader.load( '//en.wikipedia.org/w/index.php?title=User:<USERNAME>/qualitychecklist.js&action=raw&ctype=text/javascript' );
   ```

   Load only the main script: it loads `qualitychecklist-data.js` itself, from the same place, when you open the panel.

3. Bypass your browser cache, then open any article.

## Repository layout

```
src/
  qualitychecklist.js       the user script: checks, display and styles
  qualitychecklist-data.js  the supported wikis and the criteria of each label
tests/                   tests of the checklist data, run with npm test
.claude/skills/          reference skills for AI coding agents (see below)
scripts/                 sync-skills.sh and the list of skills it copies
AGENTS.md, CLAUDE.md     instructions for AI coding agents
.github/                 issue/PR templates and the CI lint workflow
```

### Using an AI coding agent

`AGENTS.md` holds the project rules for AI coding agents; `CLAUDE.md` loads it for Claude Code. `.claude/skills/` contains 20 skills from [Wikipedia-AI-Skills](https://github.com/fuzheado/Wikipedia-AI-Skills), covering the Wikimedia APIs, citations, page assessments, edit history and more. To update them, run `scripts/sync-skills.sh`; to add one, list it in `scripts/skills.txt` first.

## Development

Requirements: Node.js 18 or later (only needed for linting and tests).

```sh
npm install
npm run lint        # ESLint (Wikimedia config)
npm test            # checks the checklist data and which label the panel opens on
```

### Adding a label, a wiki or a check

Labels and wikis are data in `src/qualitychecklist-data.js`; checks are code in `src/qualitychecklist.js`. Each part is documented at its top:

- **A new label** (for example A-class on English Wikipedia): add an entry to `CHECKLISTS` with its `rank` (A-class would sit between Good and Featured article), its badge category and its criteria, then list it in the wiki's entry in `SITES`.
- **A new wiki**: add an entry to `SITES` (its checklists and the local names of sections and maintenance tags), and its checklists to `CHECKLISTS`.
- **A new automatic check**: add a function to `CHECKS`, its label message in English and French, and its id to the `checks` of the criteria it supports.

Then run `npm test`: it fails if a criterion names a check that does not exist, if an id is repeated, or if a text is missing in English or French.

### Testing a change without publishing

Open any Wikipedia article, open the browser dev tools console, and paste the contents of `src/qualitychecklist-data.js`, then those of `src/qualitychecklist.js`.

You can also load your local copy from a branch on GitHub through a CDN that serves raw files with the correct MIME type. Do this only for testing, and only on your own account.

### Deployment

The on-wiki copy is the published version. After a change is merged into `main`, a maintainer copies `src/qualitychecklist.js` and `src/qualitychecklist-data.js` to `User:<USERNAME>/qualitychecklist.js` and `User:<USERNAME>/qualitychecklist-data.js`, with an edit summary that links to the commit. Publish both when either changes; the data file must keep that name, next to the script.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released into the public domain under [the Unlicense](LICENSE). Anything published on a Wikimedia wiki is also released under CC BY-SA 4.0 and GFDL, as required by the [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use). By contributing, you agree to release your contribution into the public domain under the Unlicense.

The skills in `.claude/skills/` come from another project and keep their MIT licence: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
