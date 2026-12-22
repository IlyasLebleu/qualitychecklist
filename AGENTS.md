# Quality Checklist — instructions for AI agents

This file is the shared instruction set for every AI coding agent working in this repository (Claude Code reads it through `CLAUDE.md`). Human contributors: see `CONTRIBUTING.md`.

## What this project is

A Wikipedia **user script** (`src/qualitychecklist.js`, with its data in `src/qualitychecklist-data.js`) that shows editors a checklist to go through before nominating an article as a Good Article (GA / BA) or Featured Article (FA / AdQ). It runs in the editor's browser, inside a Wikipedia page, with the editor's own logged-in session. There is no server and no build step: the files in `src/` are copied as they are to the wiki.

## Commands

```sh
npm install
npm run lint                # ESLint, Wikimedia config; CI runs this
npm test                    # checklist data and label selection, without a browser; CI runs this
scripts/sync-skills.sh      # refresh the vendored skills (see "Skills" below)
```

To test the panel itself, paste the script into the browser console on a real article. There is no automated browser test yet.

## Code rules

- **ES5 only** in `src/`: no `let`/`const`, arrow functions, classes, template literals, `async`/`await`, `Object.assign`. MediaWiki serves user scripts untranspiled. ESLint (`wikimedia/client-es5`) enforces this.
- Load MediaWiki modules with `mw.loader.using( [...] )` before using them. Use `mw.util`, `mw.storage`, `mw.Api`, `mw.msg`; do not rewrite what they already provide.
- Two files, no more unless the team decides otherwise. `src/qualitychecklist-data.js` holds only data: `SITES` (supported wikis) and `CHECKLISTS` (criteria), exposed as `mw.libs.qualityChecklist`. `src/qualitychecklist.js` holds the code: messages, `CHECKS` (automatic checks), the logic and the display, styles included (`STYLES`). Users load the main file with `mw.loader.load`; it loads the data file from the same place when the panel opens, so the data file must keep its name.
- Add a wiki, label or check by adding data to these parts, not by adding special cases to the logic. Code (functions) never goes in the data file.
- Interface text goes through `mw.msg()`, with **both** `en` and `fr` messages. Criteria titles and texts are the exception: they live in `CHECKLISTS` as `{ en, fr }` objects, read with `tr()`.
- Criteria `id`s and check ids must stay stable: never rename or reuse one.
- Run `npm test` after changing `CHECKLISTS`, `CHECKS` or the selection logic. Extend `tests/checklists.test.js` when you add a rule it should enforce. It reads the script's internals through the list of names exported on its injected `globalThis.__qc` line: add a name there if a test needs it.

## Skills

`.claude/skills/` holds 20 skills copied from [Wikipedia-AI-Skills](https://github.com/fuzheado/Wikipedia-AI-Skills) (MIT licence; the upstream commit is in `.claude/skills/UPSTREAM_COMMIT`). They are the team's reference library for Wikimedia APIs and article quality.

### Consult the skills before probing (rule)

Before writing a request to a Wikimedia endpoint, or stating how an API, template or model behaves, search the skills first: `grep -ri "<endpoint-or-term>" .claude/skills/`, then read the matching `SKILL.md` and `references/` file. Call the live service only when the skills do not answer, or to re-check a skill whose `last_verified` date is old. If a live result contradicts a skill, re-read the skill before concluding anything; report a confirmed contradiction upstream.

### Which skill for which part of the checklist

| Task | Skills |
|---|---|
| Current rating of the article, nomination process, WikiProjects | `wikimedia-page-assessment`, `wikipedia-wikiprojects`, `wikipedia-talk-page` (see `references/assessment-ratings.md`) |
| Structure, lead, infobox, templates, wikitext parsing | `wikipedia-page-anatomy`, `wikimedia-wikitext`, `wikipedia-templates` |
| Sources and verifiability | `wikipedia-citations`, `wikipedia-reference-verifiability` |
| Neutrality and full audit (English Wikipedia only) | `wikipedia-en-article-audit` |
| Stability (edit wars, recent large changes) | `wikipedia-edit-history`, `wikimedia-diffs` |
| Image licensing and captions | `wikimedia-commons` |
| Automated quality signals (predicted class, prose size) | `wikimedia-ml-services` (LiftWing `articlequality`), `xtools` |
| Choosing an API; requests; error handling | `wikimedia-api-strategy`, `wikimedia-api-access`, `wikipedia-error-handling` |
| UI, translations, security | `wikimedia-codex`, `wikimedia-i18n-l10n-for-tools`, `wikimedia-security-and-privacy` |

### Adapting the skills to a user script

Most skills were written for Python or server-side tools. In this project:

- **Same wiki:** use `new mw.Api()`. It uses the editor's session; there is no User-Agent, token or login code to write.
- **Another Wikimedia wiki** (e.g. Commons, Wikidata): use `mw.ForeignApi` (module `mediawiki.ForeignApi`).
- **Non-MediaWiki services** (XTools, LiftWing, REST API): plain `GET` requests with **no custom headers**. Never set `User-Agent` from the browser: it breaks CORS preflight in Firefox and Safari (see "CORS" in `wikimedia-api-access`). Check that an endpoint answers cross-origin requests from a wiki page before depending on it; the skills do not record this for XTools or LiftWing.
- **Ignore** the parts about SSH tunnels, SQL replicas, Toolforge, Pywikibot, OAuth, bot passwords and environment variables: none of them exist in a user script. When a skill gets data through SQL (e.g. `wikimedia-page-assessment`), use the matching Action API module instead.
- **Be light on the servers:** make no request on page load, only when the editor opens the checklist. Batch titles into one request, cache results for the page view, and follow the retry and backoff rules in `wikipedia-error-handling`.

### Editing the skills

Do not edit files under a vendored skill folder: `scripts/sync-skills.sh` overwrites them. Send fixes upstream instead. A skill specific to this project goes in its own folder under `.claude/skills/`, and must not be listed in `scripts/skills.txt`. Add an upstream skill by listing it in `scripts/skills.txt` and running the sync script.

## Wikipedia-specific rules

- **Criteria come from the wiki, not from the skills.** None of the skills defines the GA/FA criteria. English Wikipedia (WP:GACR, WP:FACR) and French Wikipedia (`Wikipédia:Bons articles`, `Wikipédia:Articles de qualité`) differ. Build each checklist from the target wiki's own criteria page and follow its numbering: numbered criteria and sub-criteria become `children`, and unnumbered lists on the page become groups without a `num`. Link each criterion to its anchor on the page.
- **Paraphrase the criteria, never copy them.** Wikipedia text is CC BY-SA and this project is under the Unlicense. Write short summaries in your own words, in English and French, and link to the official wording.
- **Attach a check to a criterion only if the criterion asks for what it measures.** For example, the GA criteria say dead links are acceptable, so `deadlinks` is not attached to any GA criterion.
- **Read-only by default.** The script must never edit a page, a talk page or a nomination page without an explicit click by the editor, a preview or confirmation step, and an edit summary that names the tool.
- **No XSS.** Treat wikitext, API responses and page titles as untrusted. Insert them with `.text()` or `mw.html.element()`, never `.html()` or string-built HTML. No `eval`. See "XSS Prevention" in `wikimedia-security-and-privacy`.
- **Privacy.** Keep the editor's data in their browser (`mw.storage`). Contact only Wikimedia-hosted services, and keep the list of hosts the script contacts in the README up to date.
- **Advice, not verdict.** Automated checks (ML scores, keyword scans) are hints to help the editor review the article. Present them that way, never as a pass or fail.

## Git workflow

- Branch from `main` (`feature/…` or `fix/…`), open a pull request, and wait for the Lint check to pass.
- Commit messages in the imperative mood with a first line of 72 characters or fewer.
- Do not push, merge or force-push unless the user asks.
