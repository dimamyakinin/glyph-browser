// Run in DevTools on the Glyph extension's new-tab page. Replaces current pins.
(() => {
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = ".json,application/json";
  picker.addEventListener("change", async () => {
    try {
      const file = picker.files[0];
      if (!file) return;
      if (file.size > 1024 * 1024) throw new Error("Файл больше 1 МБ.");
      const data = JSON.parse(await file.text());
      if (data.version !== 1 || !Array.isArray(data.pinnedSites)) throw new Error("Неизвестный формат экспорта.");
      const seen = new Set();
      const pins = [];
      for (const site of data.pinnedSites) {
        if (!site || typeof site.url !== "string" || typeof site.name !== "string") throw new Error("Неверная запись сайта.");
        const url = new URL(site.url);
        if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("Недопустимый адрес сайта.");
        if (seen.has(url.href)) continue;
        seen.add(url.href);
        pins.push({ id: crypto.randomUUID(), url: url.href, name: site.name.trim().slice(0, 80) || url.hostname });
      }
      if (!confirm(`Заменить текущие закрепления на ${pins.length} из файла?`)) return;
      await navigator.locks.request("glyph-pinned-sites", () => chrome.storage.local.set({ pinnedSites: pins }));
      console.info(`Glyph: импортировано сайтов: ${pins.length}`);
    } catch (error) {
      console.error("Glyph: импорт не выполнен:", error.message);
    }
  });
  picker.click();
})();
