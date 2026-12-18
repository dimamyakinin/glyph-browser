const time = document.querySelector("#time");
const date = document.querySelector("#date");
const search = document.querySelector("#search");
const query = document.querySelector("#query");
const status = document.querySelector("#status");

const clockFormat = new Intl.DateTimeFormat("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});
const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long",
  day: "numeric",
  month: "long"
});

function renderClock() {
  const now = new Date();
  time.textContent = clockFormat.format(now);
  time.dateTime = time.textContent;
  date.textContent = dateFormat.format(now);
}

function getWebAddress(value) {
  if (/\s/.test(value)) return null;

  const explicitProtocol = /^https?:\/\//i.test(value);
  const address = URL.parse(explicitProtocol ? value : `https://${value}`);
  if (!address || address.username || address.password) return null;

  const host = address.hostname;
  if (explicitProtocol || host.includes(".") || host.startsWith("[") || host === "localhost") {
    return address.href;
  }
  return null;
}

search.addEventListener("submit", async (event) => {
  event.preventDefault();
  const value = query.value.trim();
  if (!value) {
    query.focus();
    return;
  }

  status.textContent = "";
  const address = getWebAddress(value);
  if (address) {
    location.assign(address);
    return;
  }

  try {
    await chrome.search.query({ text: value, disposition: "CURRENT_TAB" });
  } catch {
    status.textContent = "Поиск недоступен. Попробуйте через адресную строку.";
  }
});

query.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    query.value = "";
    status.textContent = "";
  }
});

renderClock();
setInterval(renderClock, 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) renderClock();
});
