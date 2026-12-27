const LINKS = [
  { name: "Gmail",    url: "https://mail.google.com" },
  { name: "YouTube",  url: "https://www.youtube.com" },
  { name: "GitHub",   url: "https://github.com" },
  { name: "Calendar", url: "https://calendar.google.com" },
  { name: "Maps",     url: "https://maps.google.com" },
  { name: "News",     url: "https://news.google.com" }
];

const THEME_KEY = "homepage-theme";

const $ = (id) => document.getElementById(id);

function updateClock() {
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("date").textContent = now.toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric"
  });

  const h = now.getHours();
  const part = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  $("greeting").textContent = part;
}

function renderLinks() {
  $("links").innerHTML = LINKS.map(l =>
    `<a class="link" href="${l.url}"><span class="dot"></span>${l.name}</a>`
  ).join("");
}

function applyTheme(theme) {
  document.body.classList.remove("theme-minimal", "theme-futuristic");
  document.body.classList.add(`theme-${theme}`);
  localStorage.setItem(THEME_KEY, theme);
}

function setupThemeToggle() {
  const saved = localStorage.getItem(THEME_KEY) || "minimal";
  applyTheme(saved);

  $("themeToggle").addEventListener("click", () => {
    const current = document.body.classList.contains("theme-futuristic") ? "futuristic" : "minimal";
    applyTheme(current === "minimal" ? "futuristic" : "minimal");
  });
}

updateClock();
setInterval(updateClock, 1000);
renderLinks();
setupThemeToggle();
