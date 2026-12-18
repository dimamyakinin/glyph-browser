(() => {
  if (location.pathname !== "/search") return;

  const results = "#rcnt, #search, #appbar";
  const surface = "div, section, header, footer, aside, nav, main, form, [role='navigation'], [role='complementary']";
  const followUp = [
    'textarea[placeholder*="ask" i]',
    '[contenteditable][aria-label*="ask" i]',
    '[role="textbox"][aria-label*="ask" i]',
    'textarea[placeholder*="вопрос" i]',
    '[contenteditable][aria-label*="вопрос" i]',
    '[role="textbox"][aria-label*="вопрос" i]'
  ].join(", ");
  const genericControls = 'button, [role="button"]';
  const colors = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/g;
  const pending = new Set();
  let scheduled = false;

  function glyphColor(red, green, blue) {
    const darkest = Math.min(red, green, blue);
    const lightest = Math.max(red, green, blue);
    if (darkest < 22 || lightest > 78 || lightest - darkest > 14) return null;
    if (lightest <= 39) return 14;
    return lightest <= 62 ? 26 : 42;
  }

  function setMarker(element, name, value) {
    if (value === null) {
      element.removeAttribute(name);
    } else if (element.getAttribute(name) !== String(value)) {
      element.setAttribute(name, value);
    }
  }

  function updateSurface(element) {
    if (!element.isConnected || element.closest('svg, video, picture, [role="img"]')) return;
    element.removeAttribute("data-glyph-google-surface");
    const wideResultSurface = element.closest("#rcnt") && element.offsetWidth >= 360
      && !element.matches(genericControls);
    if (wideResultSurface) updateGradient(element);
    const style = getComputedStyle(element);
    if (style.backgroundImage !== "none") return;
    const [color] = style.backgroundColor.matchAll(colors);
    if (!color || (color[4] && Number(color[4]) < 0.7)) return;
    const tone = glyphColor(...color.slice(1, 4).map(Number));
    setMarker(element, "data-glyph-google-surface", wideResultSurface && tone === 14 ? 0 : tone);
  }

  function updateGradient(element) {
    element.style.removeProperty("--glyph-google-gradient");
    const background = getComputedStyle(element).backgroundImage;
    if (!background.startsWith("linear-gradient(")) return;
    const adjusted = background.replace(colors, (color, red, green, blue, alpha) => {
      const tone = glyphColor(Number(red), Number(green), Number(blue));
      if (tone === null) return color;
      const output = tone === 14 ? 0 : tone;
      return `rgba(${output}, ${output}, ${output}, ${alpha ?? 1})`;
    });
    if (adjusted !== background) element.style.setProperty("--glyph-google-gradient", adjusted);
  }

  function updateFollowUp(field) {
    // The composer and its fade belong to different wrappers in AI Overviews.
    let element = field;
    for (let depth = 0; element && depth < 8 && !element.matches("#rcnt, #center_col, #search, body"); depth++) {
      updateGradient(element);
      element = element.parentElement;
    }
  }

  function flush() {
    scheduled = false;
    if (!document.querySelector(results)) {
      pending.clear();
      return;
    }
    const roots = [...pending];
    pending.clear();
    for (const root of roots) {
      if (root.matches(surface) || root.matches(genericControls)) updateSurface(root);
      root.querySelectorAll(`${surface}, ${genericControls}`).forEach(updateSurface);
      if (root.matches(followUp)) updateFollowUp(root);
      root.querySelectorAll(followUp).forEach(updateFollowUp);
    }
  }

  function schedule(root) {
    if (!(root instanceof HTMLElement) || !root.isConnected) return;
    if ([...pending].some((parent) => parent.contains(root))) return;
    for (const child of pending) if (root.contains(child)) pending.delete(child);
    pending.add(root);
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(flush);
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes") {
        schedule(mutation.target);
      } else {
        for (const node of mutation.addedNodes) schedule(node);
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "aria-label", "placeholder"]
  });
  schedule(document.body);
})();
