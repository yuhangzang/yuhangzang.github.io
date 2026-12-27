# Yuhang Zang’s academic website

Use the Node.js and Hugo Extended versions in the [Pages workflow](.github/workflows/hugo.yaml).

```sh
git submodule update --init --recursive
npm ci
npm run dev
```

Run `npm run generate` after changing source data during development. For a full check, run `npx playwright install chromium` once, then `npm test`. Use `npm run build` for a production build including legacy Markdown and RSS aliases.

## Editing

- Keep paper IDs stable. Match translated tables and contributions to the English order in [publications](data/publications.json).
- Use stable book IDs and chapter slugs. Preserve old paths in `aliases` without the language prefix. Register original works and edition years separately in [translations](data/translations.json).
- Translate only public-domain or licensed texts. Record sources and changes on the copyright page. Use `{{< t-note "stable-id" >}}` for our own notes and leave the author’s notes intact.
- An English edition lives at `content/en/translations/<slug>/` with the same files and heading IDs as the Chinese, so the two can be read side by side. Link the two front pages to each other, using `{{< english-edition >}}` on the Chinese one. Set `enUrl`, `enTocUrl` and `enCover` in [translations](data/translations.json). If the original is in English, transcribe it, check it against a scan and set `"enEdition": "original"`: the credit becomes “Edited and annotated by” and the notes become “Editor’s note”. Notes in the two languages need not match one to one.
- When reprinting a historical English translation, also use `"enEdition": "original"` and credit the translator on each translated work in `edition.works`. For example, Menabrea’s paper has `"enTranslation": { "by": "lovelace", "year": 1843 }`, where `by` names a key in `contributors`. Lovelace’s own notes list her as the author and omit `enTranslation`.
- Use `npm run metrics` only when you want to refresh the local snapshot from external providers.
- Run `npm run sync:code` after classics-lean4 or classics-sim changes. It refreshes the code quoted on the Math & Proofs pages (`/blog/math/`).
