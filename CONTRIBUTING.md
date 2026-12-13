# Contributing

Thank you for helping! Contributions from both developers and experienced GA/FA reviewers are welcome.

## Ways to help

- **Improve the criteria**: open an issue with the *Checklist criterion* template, and link the policy page the criterion comes from.
- **Report a bug**: use the *Bug report* template. Include your browser and skin (Vector 2022, Monobook, Minerva…).
- **Write code**: see below.

## Workflow

For people added to the repository: YOLO.
For other contributors:
1. Fork the repository, or create a branch if you have write access: `feature/<short-name>` or `fix/<short-name>`.
2. Make your change in `src/`.
3. Run `npm run lint`, then test on a real article (see README, *Testing a change*).
4. Open a pull request against `main` and describe how you tested it.
5. A maintainer reviews and merges the PR, then deploys it on-wiki.

## Code conventions

- Follow the [Wikimedia JavaScript coding conventions](https://www.mediawiki.org/wiki/Manual:Coding_conventions/JavaScript). ESLint enforces them.
- Keep the script **ES5-compatible**. MediaWiki does not transpile user scripts.
- Write all user-facing text through `mw.msg()` and add it to **both** `en` and `fr` in the `messages` object.
- Never rename the `id` of an existing checklist item: those ids are the storage keys, and renaming one erases users' saved progress.
- Never make edits on a user's behalf without explicit confirmation.

## Commit messages

Use the imperative mood ("Add image licensing check"), with a short first line (72 characters or fewer). Reference issues with `#123`.
