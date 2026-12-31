const LINKS = [
  { name: "Gmail",    url: "https://mail.google.com" },
  { name: "YouTube",  url: "https://www.youtube.com" },
  { name: "GitHub",   url: "https://github.com" },
  { name: "Calendar", url: "https://calendar.google.com" },
  { name: "Maps",     url: "https://maps.google.com" },
  { name: "News",     url: "https://news.google.com" }
];

const $ = (id) => document.getElementById(id);

function updateClock() {
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("date").textContent = now.toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric"
  });

  const h = now.getHours();
  $("greeting").textContent = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function renderLinks() {
  $("links").innerHTML = LINKS.map(l =>
    `<a class="link" href="${l.url}"><span class="dot"></span>${l.name}</a>`
  ).join("");
}

/* 3D tilt for quick links and the hero clock, following the pointer */
function setupTilt() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  document.querySelectorAll(".link").forEach(card => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", ((px - 0.5) * 16).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - py) * 14).toFixed(2) + "deg");
      card.style.setProperty("--mx", (px * 100) + "%");
      card.style.setProperty("--my", (py * 100) + "%");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });

  const hero = $("tilt-hero");
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    hero.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 8}deg)`;
  });
  hero.addEventListener("pointerleave", () => {
    hero.style.transform = "none";
  });
}

updateClock();
setInterval(updateClock, 1000);
renderLinks();
setupTilt();
