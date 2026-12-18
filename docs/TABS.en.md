# Tab opening scenarios

[Русский](TABS.md) · **English** · [README](../README.md#english)

The new tab page is replaced through `chrome_url_overrides`. A separate background worker handles a startup timing issue. It does not replace arbitrary user pages.

| Action | Expected behavior |
| --- | --- |
| `Ctrl+T` or the “+” button | Opens a Glyph new tab |
| New normal window (`Ctrl+N`) | Shows Glyph if Chromium creates a standard new tab |
| Cold start with “Open the New Tab page” | Shows Glyph; the worker repairs late extension registration |
| Startup restores pinned tabs and one normal new tab | Keeps pinned tabs; replaces the normal new tab with Glyph |
| Session restore with regular websites | Preserves those websites; the worker does not replace them |
| Specific pages configured for startup | Opens those pages; Glyph remains available with `Ctrl+T` |
| Link from a messenger or another application | Chromium opens the supplied URL according to its settings; Glyph does not intercept it |
| `glyph-browser https://example.com` | Opens the specified website |
| URL entered into the Glyph search field | Opens the website in the current tab; addresses without a scheme use HTTPS |
| Plain text entered into the Glyph search field | Searches in the current tab using Chromium's selected search engine |
| Click on a pinned site | Opens a normal link in the current tab; middle-click and `Ctrl+click` use standard browser behavior |
| Multiple normal tabs at startup | Startup repair changes nothing |
| A single inactive new tab | Startup repair changes nothing |
| Incognito | The extension is not forcibly enabled in incognito; the worker excludes incognito tabs. The stock incognito page is not replaced |
| Apps / PWAs | The worker queries normal windows only, excluding app windows |
| Initial service worker load or update | The same guarded check runs when the worker loads and on `onInstalled` |

## How startup repair works

`new-tab/startup-worker.js` queries unpinned tabs in normal windows. All such windows are checked together. If there is more than one normal tab, the check stops. The single tab must be active, non-incognito, unpinned, and have a stock new tab URL. If its URL is not available yet, the worker makes up to 20 attempts at 100 ms intervals. It navigates directly to the extension page.

No navigation takes place if a website URL is already present or `pendingUrl` points to a website. Repeated events share one task during a service worker lifetime.

## Verification

Automated checks: `node --test tests/*.test.cjs`. They cover stock URLs, pinned and inactive tabs, websites and pending navigation, multiple tabs, repeated events, waiting for a URL, and error handling.

Manual checklist for a new computer:

1. Close all windows, then start the browser with a new tab.
2. Check `Ctrl+T`, `Ctrl+N`, search, URL navigation, and pinned sites.
3. Pin a website tab, leave one new tab, and restart.
4. Enable session restore and check several regular websites.
5. Open a link from an external application.
6. Check incognito and startup with an explicit URL.

This is a checklist for manual verification. Its presence does not mean that every scenario has been tested in every browser.
