# Architecture and development

[Русский](DEVELOPMENT.md) · **English** · [README](../README.md#english)

The project has three independent Manifest V3 components. There is no bundler, npm dependency tree, server, or analytics.

- `theme/manifest.json`: Chromium palette and raster dot grid.
- `new-tab/index.html`, `style.css`: start page; Doto, Space Grotesk, and Space Mono are loaded locally.
- `new-tab/new-tab.js`: clock, date, web address recognition, and `chrome.search.query`.
- `new-tab/pinned.js`: pinned site editing, local storage, favicon cache, and updates between open new tab pages through storage change events.
- `new-tab/startup-worker.js`: guarded new tab repair at startup.
- `sites/`: CSS and scripts for matching Google / YouTube URLs.

## Permissions

| Permission | Purpose |
| --- | --- |
| `search` | Use Chromium's selected search engine |
| `storage` | Store pinned sites in the current profile |
| `favicon` | Read the local site icon cache |
| `tabs` | Check tab URLs and state during startup |
| Content scripts on Google / YouTube | Style matching pages, including relevant YouTube frames |

`sites` includes executable scripts and can access matching pages. Review `sites/manifest.json` when changing its scope. The separate angelOS download integration from the original user's system is not included: the theme and new tab do not require it.

## Making changes

Work on your own branch, load extensions from a permanent folder, and reload them in `chrome://extensions` after edits. Refresh website pages to test their styling. Check website CSS changes on real pages: the home page, search, videos, Shorts, Music, and Studio have different structures.

Before publishing, run:

```bash
node --test tests/*.test.cjs
bash scripts/package.sh
```

The tests execute the real startup worker in an isolated context with a mocked Chrome API. They check logic and do not replace the manual browser checks in [TABS.en.md](TABS.en.md). GitHub Actions runs the same tests, JavaScript syntax checks, and packaging.

When reporting a bug, include the operating system, browser and version, extension versions, the action you took, and the result. Do not attach browser profiles, cookies, tokens, or personal pinned site exports.
