# Quality Checklist

A Wikipedia user script that gives editors a **pre-nomination checklist for Good Articles (GA / BA) and Featured Articles (FA / AdQ)**.

On any article, it adds a **"GA/FA checklist"** link to the *Tools* menu. The link opens a panel listing the criteria to check before nominating. Your progress is saved in your browser, separately for each article.

> Status: early development. The checklist criteria are placeholders and still need to be matched to the target wiki's actual GA/FA criteria.

## Installation (on-wiki)

1. Publish the script on your user subpages (see *Deployment* below), or use an existing copy.
2. Add the following line to your [common.js](https://en.wikipedia.org/wiki/Special:MyPage/common.js) (or `Spécial:MaPage/common.js` on fr.wikipedia):

   ```js
   mw.loader.load( '//en.wikipedia.org/w/index.php?title=User:<USERNAME>/qualitychecklist.js&action=raw&ctype=text/javascript' );
   mw.loader.load( '//en.wikipedia.org/w/index.php?title=User:<USERNAME>/qualitychecklist.css&action=raw&ctype=text/css', 'text/css' );
   ```

3. Bypass your browser cache, then open any article.

## Repository layout

```
src/
  qualitychecklist.js    the user script
  qualitychecklist.css   its styles
.claude/skills/          reference skills for AI coding agents (see below)
scripts/                 sync-skills.sh and the list of skills it copies
AGENTS.md, CLAUDE.md     instructions for AI coding agents
.github/                 issue/PR templates and the CI lint workflow
```

### Using an AI coding agent

`AGENTS.md` holds the project rules for AI coding agents; `CLAUDE.md` loads it for Claude Code. `.claude/skills/` contains 20 skills from [Wikipedia-AI-Skills](https://github.com/fuzheado/Wikipedia-AI-Skills), covering the Wikimedia APIs, citations, page assessments, edit history and more. To update them, run `scripts/sync-skills.sh`; to add one, list it in `scripts/skills.txt` first.

## Development

Requirements: Node.js 18 or later (only needed for linting).

```sh
npm install
npm run lint        # ESLint (Wikimedia config) + Stylelint
```

### Testing a change without publishing

Open any Wikipedia article, open the browser dev tools console, and paste the contents of `src/qualitychecklist.js`. For styles, use `mw.util.addCSS( '...' )`.

You can also load your local copy from a branch on GitHub through a CDN that serves raw files with the correct MIME type. Do this only for testing, and only on your own account.

### Deployment

The on-wiki copy is the published version. After a change is merged into `main`, a maintainer copies `src/qualitychecklist.js` and `src/qualitychecklist.css` to `User:<USERNAME>/qualitychecklist.js` and `.css`, with an edit summary that links to the commit.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released into the public domain under [the Unlicense](LICENSE). Anything published on a Wikimedia wiki is also released under CC BY-SA 4.0 and GFDL, as required by the [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use). By contributing, you agree to release your contribution into the public domain under the Unlicense.

The skills in `.claude/skills/` come from another project and keep their MIT licence: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
