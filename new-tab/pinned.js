(() => {
  const list = document.querySelector("#pinned-list");
  const template = document.querySelector("#pin-template");
  const add = document.querySelector("#pin-add");
  const addItem = add.closest("li");
  const status = document.querySelector("#pinned-status");
  const dialog = document.querySelector("#pin-dialog");
  const heading = document.querySelector("#pin-dialog-title");
  const form = document.querySelector("#pin-form");
  const addressField = document.querySelector("#pin-url");
  const nameField = document.querySelector("#pin-name");
  const error = document.querySelector("#pin-error");
  const remove = document.querySelector("#pin-remove");
  const cancel = document.querySelector("#pin-cancel");
  const save = document.querySelector("#pin-save");
  const storageKey = "pinnedSites";
  let editingId = null;
  let busy = false;
  let shownSites;
  let returnFocus;
  let emptyFavicon;
  const pitch = 6;
  const iconSize = 18 * pitch;

  async function faviconPixels(pageUrl) {
    const source = new URL(chrome.runtime.getURL("/_favicon/"));
    source.search = new URLSearchParams({ pageUrl, size: "32" });
    const image = new Image();
    image.src = source.href;
    await image.decode();

    const sample = document.createElement("canvas");
    sample.width = sample.height = iconSize;
    const pixels = sample.getContext("2d", { willReadFrequently: true });
    pixels.drawImage(image, 0, 0, iconSize, iconSize);
    return pixels.getImageData(0, 0, iconSize, iconSize).data;
  }

  async function findFaviconPixels(pageUrl) {
    // Chromium returns a generic favicon on a cache miss. Compare it with the
    // response for a reserved domain to distinguish it from the site's icon.
    emptyFavicon ??= faviconPixels("https://glyph-favicon-placeholder.invalid/").catch(() => null);
    const address = new URL(pageUrl);
    address.hash = "";
    const candidates = new Set([address.href, new URL("/", address).href]);

    // Sites such as YouTube redirect the bare host to its www address. Chromium
    // can have the favicon only under the destination host.
    if (address.hostname.includes(".") && !/^[\d.]+$/.test(address.hostname)) {
      address.hostname = address.hostname.startsWith("www.")
        ? address.hostname.slice(4)
        : `www.${address.hostname}`;
      candidates.add(address.href);
      candidates.add(new URL("/", address).href);
    }

    const empty = await emptyFavicon;
    for (const candidate of candidates) {
      const data = await faviconPixels(candidate).catch(() => null);
      if (data && (!empty || data.some((channel, index) => channel !== empty[index]))) return data;
    }
    return null;
  }

  async function drawFavicon(canvas, pageUrl) {
    const data = await findFaviconPixels(pageUrl);
    if (!data) return;

    // Match the Launcher shader: read the luminance and alpha at each cell center.
    canvas.width = canvas.height = iconSize;
    const dots = canvas.getContext("2d");
    let visible = false;
    for (let y = pitch / 2; y < iconSize; y += pitch) {
      for (let x = pitch / 2; x < iconSize; x += pitch) {
        const offset = (y * iconSize + x) * 4;
        const alpha = data[offset + 3] / 255;
        if (!alpha) continue;

        const luminance = 0.299 * data[offset] + 0.587 * data[offset + 1] + 0.114 * data[offset + 2];
        const tone = Math.round(48 + luminance * 0.81);
        dots.fillStyle = `rgba(${tone}, ${tone}, ${tone}, ${alpha})`;
        dots.beginPath();
        // Align circles to CSS pixel centers so a 1× display resolves the grid.
        dots.arc(x - 1.5, y - 1.5, pitch * 0.3, 0, Math.PI * 2);
        dots.fill();
        visible = true;
      }
    }
    if (visible) {
      canvas.hidden = false;
      canvas.previousElementSibling.setAttribute("hidden", "");
    }
  }

  function render(sites) {
    if (JSON.stringify(sites) === JSON.stringify(shownSites)) return;
    shownSites = sites;
    const focused = list.contains(document.activeElement) ? document.activeElement : null;
    const focusedId = focused?.closest(".pin-item")?.dataset.id;
    const wasEditing = focused?.classList.contains("pin-edit");
    const items = document.createDocumentFragment();

    for (const site of sites) {
      const item = template.content.firstElementChild.cloneNode(true);
      item.dataset.id = site.id;
      const link = item.querySelector("a");
      link.href = site.url;
      link.title = site.name;
      item.querySelector(".pin-label").textContent = site.name;
      const edit = item.querySelector(".pin-edit");
      edit.setAttribute("aria-label", `Изменить ${site.name}`);
      edit.addEventListener("click", () => openEditor(site, edit));
      const icon = item.querySelector("canvas");
      drawFavicon(icon, site.url).catch(() => {
        // Keep the placeholder if Chromium has no favicon for this site yet.
      });
      items.append(item);
    }

    list.replaceChildren(items, addItem);
    if (focused) focusTile(focusedId, wasEditing);
  }

  function focusTile(id, editing = false) {
    const item = id && list.querySelector(`[data-id="${id}"]`);
    (item?.querySelector(editing ? ".pin-edit" : "a") || add).focus();
  }

  function openEditor(site, opener) {
    editingId = site?.id ?? null;
    returnFocus = { id: editingId, editing: !!site, opener };
    heading.textContent = site ? "Изменить сайт" : "Закрепить сайт";
    addressField.value = site?.url ?? "";
    nameField.value = site?.name ?? "";
    error.textContent = "";
    addressField.removeAttribute("aria-invalid");
    remove.hidden = !site;
    dialog.showModal();
    addressField.focus();
  }

  async function readSites() {
    const stored = await chrome.storage.local.get({ [storageKey]: [] });
    return stored[storageKey];
  }

  function setBusy(value) {
    busy = value;
    for (const button of [save, remove, cancel]) button.disabled = value;
  }

  async function updateSite(site) {
    if (busy) return;
    setBusy(true);
    error.textContent = "";
    try {
      const failure = await navigator.locks.request("glyph-pinned-sites", async () => {
        const current = await readSites();
        const index = current.findIndex((entry) => entry.id === editingId);
        if (editingId && index === -1) return "Этот сайт уже убран из закреплённых.";
        if (site && current.some((entry) => entry.url === site.url && entry.id !== editingId)) {
          return "Этот адрес уже закреплён.";
        }

        if (!site) {
          current.splice(index, 1);
        } else if (index === -1) {
          current.push(site);
        } else {
          current[index] = site;
        }
        await chrome.storage.local.set({ [storageKey]: current });
        render(current);
        return "";
      });
      if (failure) {
        error.textContent = failure;
        return;
      }
      returnFocus = { id: site?.id, editing: false };
      dialog.close();
    } catch {
      error.textContent = "Не удалось сохранить изменения. Попробуйте ещё раз.";
    } finally {
      setBusy(false);
    }
  }

  add.addEventListener("click", () => openEditor(null, add));
  cancel.addEventListener("click", () => dialog.close());
  remove.addEventListener("click", () => updateSite(null));
  dialog.addEventListener("cancel", (event) => {
    if (busy) event.preventDefault();
  });
  dialog.addEventListener("close", () => {
    if (returnFocus?.opener?.isConnected) {
      returnFocus.opener.focus();
    } else {
      focusTile(returnFocus?.id, returnFocus?.editing);
    }
  });

  addressField.addEventListener("input", () => {
    addressField.removeAttribute("aria-invalid");
    error.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = addressField.value.trim();
    const url = getWebAddress(value);
    const hasScheme = /^[a-z][\w+.-]*:/i.test(value) && !/^[\w.-]+:\d+(?:[/?#]|$)/.test(value);
    if (!url || (hasScheme && !/^https?:\/\//i.test(value))) {
      error.textContent = "Введите адрес сайта, например example.com.";
      addressField.setAttribute("aria-invalid", "true");
      addressField.focus();
      return;
    }

    const hostname = new URL(url).hostname.replace(/^www\./, "");
    updateSite({
      id: editingId ?? crypto.randomUUID(),
      url,
      name: nameField.value.trim() || hostname
    });
  });

  function start() {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes[storageKey]) render(changes[storageKey].newValue ?? []);
    });
    return readSites();
  }

  start().then((sites) => {
    if (!shownSites) render(sites);
    add.disabled = false;
  }).catch(() => {
    status.textContent = "Не удалось загрузить закреплённые сайты.";
  });
})();
