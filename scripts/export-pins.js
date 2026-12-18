// Run in DevTools on the Glyph extension's new-tab page.
(async () => {
  const { pinnedSites = [] } = await chrome.storage.local.get("pinnedSites");
  const blob = new Blob([JSON.stringify({ version: 1, pinnedSites }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "glyph-pins.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
})();
