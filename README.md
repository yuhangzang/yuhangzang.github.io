# Yuhang Zang’s academic website

Hugo renders English at `/` and Chinese at `/zh/`. Node generates the paper pages, citation exports, search records and project links. The OINK theme is pinned as a Git submodule. Site overrides live in `layouts/` and `assets/`.

## Run locally

Use Node.js 22 and Hugo Extended 0.170.1 to match the Pages build.

```sh
git submodule update --init --recursive
npm ci
npx playwright install chromium
npm run dev
```

Open the URL printed by Hugo. Restart `npm run dev` after editing JSON or generator code so that derived data is rebuilt. You can also run `npm run generate` from another terminal.

## Edit content

| Change | Files and fields |
| --- | --- |
| Bio, affiliations, news and service | Edit both language blocks and the shared conference and editor lists in `data/profile.json`. Navigation links are in `hugo.yaml`. |
| Homepage project | Set `openSource.featuredRepo` to a single repository with a `projectPage`. Its model links come from matching `relatedRepo` entries. |
| Publications | Add a record to `data/publications.json` with a stable ID, verified author order, links, citation metadata and sourced takeaways. Use an existing record as a schema example. |
| Chinese paper text | Add translations under the same paper ID in `data/publications_zh.json`: the one-line summary in `takeaways`, the page body in `papers`. Keep contributions, table rows and columns in the English order. The list and paper pages fall back to English when a translation is absent. Add translated topics here and keyword aliases in `scripts/catalog.mjs`. |
| Open source | Add a repository with an `area` key under `openSource.code.repos`. Add weights, datasets and benchmarks to their respective `assets` arrays. A `relatedRepo` creates reciprocal links and inherits the repository’s area. Standalone assets need their own `area`. |
| Blog | Add a stable ID, external URL, date, localized titles and summaries to `data/blogs.json`. Put covers in `static/imgs/blog/`. |
| Translations | Only translate works in the public domain or under a licence that allows it. Book metadata and the chapter list are in `data/translations.json`. Add a chapter as `content/zh/translation/<book>/chNN.md`; the contents page and progress count link it automatically. Each book belongs to one `thread`, and to one `group` if the thread has groups (add them once a thread passes about 30 books). `/translation/` shows only the three `featured` books of each thread; the thread pages and the filterable catalogue at `/translation/all/` are built from the same file by `_content.gotmpl`. Reuse existing tags with the same spelling. Redraw every figure, and record sources and changes on the book's copyright page. In a new book’s `_index.md`, set `sidebar_root_for: self` and `sidebar_root_menu: false`, so the section menu lists “Translations” once instead of every book. The `repo` block under `cascade` there adds “修改本页” (edit on GitHub, then open a pull request) and “反馈错误” (new issue) to each page’s action menu. |

The selected publication list includes first and last authorship. A card shows a paper byline only when its URL matches a paper link. Project leadership is never inferred from authorship. Share the current publication view by copying its address, for example [2026 papers about tools](https://yuhangzang.github.io/publications/?scope=full&year=2026&q=tool).

The search template reads both language indexes from `data/paper_meta.json`. Paper pages exist in both languages: `/zh/papers/` has Chinese navigation and buttons around the same English text, and only the English page carries citation metadata. The generator overwrites that metadata file, `content/en/papers/`, `content/zh/papers/`, `static/papers/`, `static/data/publications.json`, the bibliography and the two LLM text exports.

## Build and check

- `npm run build` generates the site in `public/` using the existing metrics snapshot.
- `npm test` builds once and runs the Node and Playwright suites. To use an existing Chrome installation, set `PW_CHROMIUM_EXECUTABLE` to its executable path.
- `npm run check` runs both suites against the existing build. Playwright serves it on localhost port 8765 and mocks metric providers.
- `npm run metrics` refreshes `data/metrics_snapshot.json` over the network. An optional `GITHUB_TOKEN` increases the GitHub API quota. Rebuild to publish those numbers.

The tests read their expectations from `data/`, so ordinary content edits do not need test changes.

GitHub Actions refreshes metrics, builds and tests on pull requests, pushes to `main`, manual runs and the Monday/Thursday schedule. Only runs on `main` deploy to Pages, and only after the tests pass. The browser refreshes nearby cards as they enter view and caches responses for six hours. Missing counters and failed requests retain the snapshot values.
