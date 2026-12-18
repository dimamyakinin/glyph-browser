const stockNewTabs = new Set([
  "chrome://newtab/",
  "chrome://new-tab-page/",
  "chrome-search://local-ntp/local-ntp.html"
]);
let startupTask;

async function restoreGlyphAtStartup() {
  // The command-line loader may register the override after the startup window
  // has picked its first page. Restored pinned tabs must not count towards
  // the lone regular new tab, and must never be changed by this repair.
  for (let attempt = 0; attempt < 20; attempt++) {
    const tabs = await chrome.tabs.query({ windowType: "normal", pinned: false });
    if (tabs.length > 1) return;

    const [tab] = tabs;
    if (tab && (tab.incognito || tab.pinned || !tab.active)) return;
    if (tab?.url || tab?.pendingUrl) {
      if (tab.url && !stockNewTabs.has(tab.url)) return;
      if (tab.pendingUrl && !stockNewTabs.has(tab.pendingUrl)) return;

      // Navigate to the extension page directly: revisiting the same newtab
      // URL can keep Chromium's already loaded stock page.
      await chrome.tabs.update(tab.id, { url: chrome.runtime.getURL("index.html") });
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}

function repairStartupTab() {
  startupTask ??= restoreGlyphAtStartup().catch((error) => console.debug(error.message));
}

chrome.runtime.onStartup.addListener(repairStartupTab);
chrome.runtime.onInstalled.addListener(repairStartupTab);

// A changed worker URL may be registered after the old worker has already
// received onStartup. Run the same guarded repair on its first evaluation too.
repairStartupTab();
