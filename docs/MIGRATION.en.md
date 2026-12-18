# Migration and backups

[Русский](MIGRATION.md) · **English** · [README](../README.md#english)

## What can be transferred

Transfer the theme and extensions by copying the project or installing a release. Pinned sites are stored separately in the new tab extension's `chrome.storage.local`. They are not included in the ZIP and this project does not sync them automatically.

## Transfer pinned sites

On the old computer, open the Glyph new tab page itself, then open DevTools (`Ctrl+Shift+J`). Review `scripts/export-pins.js`, paste its contents into the console, and run it. This downloads `glyph-pins.json` containing the pinned URLs and names.

On the new computer, install the extension, open Glyph and DevTools, then run the contents of `scripts/import-pins.js`. Select the exported JSON file in the file picker. The import validates the format and replaces the current list; export the existing list first if you need to keep it. For duplicate URLs, the first entry is kept. Open a fresh new tab after importing.

Use the extension page's console, not a Google page or another website. Do not enable execution of code you have not reviewed. The export can contain private URLs: keep it private.

## Move to another computer step by step

1. Export pinned sites on the old computer. Note your chosen search engine and Chromium startup mode.
2. Install Chromium on the new computer and load the bundle using the [installation guide](INSTALL.en.md).
3. Import pinned sites and configure your search engine and startup mode.
4. Transfer bookmarks using Chromium's built-in export/import or sync, if your build supports it.
5. Complete the [tab behavior checks](TABS.en.md).

This project's scripts do not transfer passwords, cookies, website logins, history, open tabs, or PWAs. Use your browser's tools for those. Copying an entire profile between operating systems does not replace the supported migration process: some data is tied to the operating system's key storage.

## Updating

Export your pinned sites first. For a Git installation, run `git pull --ff-only`. For a ZIP installation, replace files at the same permanent path. For a Linux launcher installation, rerun `bash scripts/install-linux.sh`. Then reload the extensions in `chrome://extensions` and refresh open pages.

Do not remove or reinstall the extension without a data backup. Moving an unpacked extension's folder can change its ID and give it separate storage. Keeping the same path usually preserves the ID, but export your data before any move.
