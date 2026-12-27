/* ============ CONFIG ============ */
const IMAGES = {
  // Dark theme uses the dark-background logo/hero; light theme uses the other pair.
  logoDark: "sf-logo-dark.png",
  logoLight: "sf-logo.png",
  heroDark: "sf-hero-dark.png",
  heroLight: "sf-hero-light.png"
};

const SCHEDULE_DATA = {
  day1: [
    { time: "10:00 AM – 12:30 PM", venue: "Main Gate & Arena", title: "Dragon Procession & Inauguration", description: "Opening ceremony with traditional drum ensembles, lantern avenue lighting and contingent welcomes." },
    { time: "02:00 PM – 05:30 PM", venue: "Kalidas Auditorium", title: "SF Idol — Prelims", description: "Solo vocalists from colleges nationwide across classical, Bollywood and western genres." },
    { time: "06:30 PM – 10:00 PM", venue: "TOAT (Open Air Theatre)", title: "Opening Star Night", description: "Opening evening concert beneath the Kharagpur sky with indie and fusion headliners." }
  ],
  day2: [
    { time: "10:30 AM – 01:30 PM", venue: "Gymkhana Arena", title: "Nukkad — Street Play", description: "Open-air street theatre tackling social themes with raw vocal power and rhythmic storytelling." },
    { time: "02:30 PM – 06:00 PM", venue: "Netaji Auditorium", title: "Rangmanch — Stage Play Finals", description: "Top college dramatics societies compete with full-scale productions, lighting and live scores." },
    { time: "07:00 PM – 10:30 PM", venue: "TOAT (Open Air Theatre)", title: "Crimson Fusion Pro-Nite", description: "Mainstage live concert featuring playback vocalists and visual stagecraft." }
  ],
  day3: [
    { time: "11:00 AM – 03:00 PM", venue: "Kalidas Auditorium", title: "Mary Bucknell Trophy — Quiz", description: "Flagship quizzing championship across culture, history, arts and current affairs." },
    { time: "03:30 PM – 06:30 PM", venue: "Gymkhana Arena", title: "Centrifuge — Group Dance", description: "Synchronised choreography and inter-collegiate western group dance face-offs." },
    { time: "07:30 PM – 11:00 PM", venue: "TOAT (Open Air Theatre)", title: "Wildfire — Grand Rock Finals", description: "Nationwide rock bands battle for the Wildfire crown before an electric crowd." }
  ],
  day4: [
    { time: "11:00 AM – 02:00 PM", venue: "Fine Arts Pavilion", title: "Paper Lantern & Calligraphy", description: "Spring Festival craft workshop blending Chinese New Year motifs with campus fine arts." },
    { time: "04:00 PM – 06:30 PM", venue: "Netaji Auditorium", title: "Navyata — Fashion Showcase", description: "Runway showcase celebrating crimson-and-gold couture and theatrical styling." },
    { time: "07:30 PM – 11:00 PM", venue: "TOAT (Open Air Theatre)", title: "Grand Finale & EDM Nite", description: "Closing ceremony, trophy presentations and the final night celebration." }
  ]
};

const EVENTS = [
  { name: "Wildfire", genre: "Music", venue: "TOAT", blurb: "Rock band championship with an electric crowd.", link: "https://springfest.in/events" },
  { name: "SF Idol", genre: "Music", venue: "Kalidas Auditorium", blurb: "Solo vocal battle across classical, Bollywood and western.", link: "https://springfest.in/events" },
  { name: "Centrifuge", genre: "Dance", venue: "Gymkhana Arena", blurb: "Inter-collegiate western group dance face-offs.", link: "https://springfest.in/events" },
  { name: "Rangmanch", genre: "Dramatics", venue: "Netaji Auditorium", blurb: "Full-scale stage play finals with live scores.", link: "https://springfest.in/events" },
  { name: "Nukkad", genre: "Dramatics", venue: "Gymkhana Arena", blurb: "Open-air street theatre on social themes.", link: "https://springfest.in/events" },
  { name: "Mary Bucknell Trophy", genre: "Quiz & Lit", venue: "Kalidas Auditorium", blurb: "Flagship quizzing championship of the festival.", link: "https://springfest.in/events" },
  { name: "Navyata", genre: "Fashion & Pro-Nites", venue: "Netaji Auditorium", blurb: "Runway showcase of crimson-and-gold couture.", link: "https://springfest.in/events" },
  { name: "Crimson Fusion", genre: "Fashion & Pro-Nites", venue: "TOAT", blurb: "Mainstage pro-nite with playback vocalists.", link: "https://springfest.in/events" }
];

const GENRES = ["All", "Music", "Dance", "Dramatics", "Quiz & Lit", "Fashion & Pro-Nites"];

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ============ PRELOADER ============ */
function startPreEmbers(canvas) {
  const ctx = canvas.getContext("2d");
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  const spawn = (fresh) => ({
    x: Math.random() * canvas.width,
    y: fresh ? Math.random() * canvas.height : canvas.height + 10,
    r: 0.6 + Math.random() * 2.2,
    vy: 0.4 + Math.random() * 1.1,
    sway: Math.random() * Math.PI * 2,
    a: 0.4 + Math.random() * 0.6
  });
  resize();
  window.addEventListener("resize", resize);
  const embers = Array.from({ length: 60 }, () => spawn(true));

  let raf;
  const frame = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.shadowColor = "#ffb347";
    ctx.shadowBlur = 10;
    for (const e of embers) {
      e.y -= e.vy;
      e.sway += 0.02;
      if (e.y < -10) Object.assign(e, spawn(false));
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,200,121,${e.a})`;
      ctx.arc(e.x + Math.sin(e.sway) * 14, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  };
}

function initPreloader() {
  const pre = $("#preloader");
  const canvas = $("#preCanvas");
  const counter = $("#preCount");
  const ring = $("#preRing");
  const msgEl = $("#preMsg");
  const skip = $("#skipIntro");

  const MESSAGES = [
    { at: 0, text: "Lighting the lanterns…" },
    { at: 35, text: "Beating the dragon drums…" },
    { at: 70, text: "Opening the festival gates…" }
  ];
  const MIN_MS = prefersReduced ? 200 : 2600;
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let finished = false, loaded = false, minDone = false;
  let shownMsg = -1, raf = null, stopEmbers = null;
  const start = performance.now();

  document.body.classList.add("is-loading");

  const setProgress = (value) => {
    const v = Math.min(100, value);
    counter.textContent = String(Math.round(v));
    ring.style.setProperty("--p", v.toFixed(1));
    ring.setAttribute("aria-valuenow", String(Math.round(v)));
    let idx = 0;
    MESSAGES.forEach((m, i) => { if (v >= m.at) idx = i; });
    if (idx !== shownMsg) {
      shownMsg = idx;
      msgEl.textContent = MESSAGES[idx].text;
    }
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    setProgress(100);
    msgEl.textContent = "Welcome to Spring Fest";
    skip.classList.add("hidden");
    pre.classList.add("open");
    document.body.classList.remove("is-loading");
    setTimeout(() => {
      if (stopEmbers) stopEmbers();
      pre.classList.add("done");
    }, 1500);
  };

  const maybeFinish = () => { if (loaded && minDone) finish(); };

  // Progress eases up to 96% while waiting, then jumps to 100% once the page has loaded.
  const tick = (now) => {
    if (finished) return;
    const t = Math.min(1, (now - start) / MIN_MS);
    setProgress(loaded ? 100 : Math.min(96, ease(t) * 100));
    raf = requestAnimationFrame(tick);
  };

  window.addEventListener("load", () => { loaded = true; maybeFinish(); });
  setTimeout(() => { minDone = true; maybeFinish(); }, MIN_MS);
  setTimeout(() => { loaded = true; maybeFinish(); }, 6000); // never leave visitors waiting forever
  skip.addEventListener("click", finish);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });

  if (!prefersReduced) stopEmbers = startPreEmbers(canvas);
  raf = requestAnimationFrame(tick);
}

/* ============ THEME ============ */
function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  $("#themeLabel").textContent = isLight ? "Dark" : "Light";
  $("#brandLogo").src = isLight ? IMAGES.logoLight : IMAGES.logoDark;
  $("#heroWordmark").src = isLight ? IMAGES.heroLight : IMAGES.heroDark;
}

function initTheme() {
  const saved = localStorage.getItem("sf-theme") || "dark";
  applyTheme(saved);
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("sf-theme", next);
  });
}

/* ============ NAVBAR ============ */
function initNav() {
  const header = $("#siteHeader");
  const toggle = $("#menuToggle");
  const links = $("#navLinks");

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // Highlight the section in view
  const sections = $$("main section[id]");
  const navMap = new Map($$("#navLinks a").map(a => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navMap.forEach(a => a.classList.remove("active"));
        const link = navMap.get(e.target.id);
        if (link) link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  // Header shadow + back-to-top + hero parallax
  const toTop = $("#toTop");
  const heroInner = $(".hero-inner");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    toTop.hidden = y < 500;
    if (!prefersReduced) heroInner.style.transform = `translateY(${y * 0.25}px)`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  onScroll();
}

/* ============ HERO CANVAS (embers & lanterns) ============ */
function initHeroCanvas() {
  const canvas = $("#heroCanvas");
  const ctx = canvas.getContext("2d");
  let w, h, dpr, particles = [];

  const COUNT = window.innerWidth < 640 ? 45 : 90;

  const makeParticle = (fresh) => ({
    x: Math.random() * w,
    y: fresh ? Math.random() * h : h + Math.random() * 40,
    r: 1 + Math.random() * 3,
    vy: 0.3 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.4,
    a: 0.4 + Math.random() * 0.6,
    hue: Math.random() < 0.7 ? 40 : 5 // gold or crimson
  });

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: COUNT }, () => makeParticle(true));
  };

  const drawLantern = (t) => {
    // Gentle glowing lanterns that drift across the hero
    const count = 4;
    for (let i = 0; i < count; i++) {
      const x = ((i + 1) / (count + 1)) * w + Math.sin(t / 1200 + i) * 30;
      const y = h * 0.18 + Math.cos(t / 1500 + i * 2) * 12;
      const grd = ctx.createRadialGradient(x, y, 2, x, y, 38);
      grd.addColorStop(0, "rgba(255,200,121,.85)");
      grd.addColorStop(1, "rgba(255,120,60,0)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(x, y, 38, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const frame = (t) => {
    ctx.clearRect(0, 0, w, h);
    drawLantern(t);
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx + Math.sin((t + p.x) / 800) * 0.2;
      if (p.y < -10) Object.assign(p, makeParticle(false));
      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue},100%,60%,${p.a})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsla(${p.hue},100%,60%,.8)`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    requestAnimationFrame(frame);
  };

  resize();
  window.addEventListener("resize", resize);
  if (prefersReduced) {
    drawLantern(0);
  } else {
    requestAnimationFrame(frame);
  }
}

/* ============ COUNTDOWN ============ */
function initCountdown() {
  const target = new Date("2027-01-22T00:00:00+05:30").getTime();
  const pad = n => String(n).padStart(2, "0");
  const update = () => {
    const diff = Math.max(0, target - Date.now());
    $("#cdDays").textContent = pad(Math.floor(diff / 86400000));
    $("#cdHours").textContent = pad(Math.floor(diff / 3600000) % 24);
    $("#cdMins").textContent = pad(Math.floor(diff / 60000) % 60);
    $("#cdSecs").textContent = pad(Math.floor(diff / 1000) % 60);
  };
  update();
  setInterval(update, 1000);
}

/* ============ SCHEDULE ============ */
function renderSchedule(day) {
  const list = $("#scheduleList");
  list.innerHTML = "";
  SCHEDULE_DATA[day].forEach((item, i) => {
    const row = document.createElement("article");
    row.className = "schedule-row";
    row.style.animationDelay = `${i * 0.08}s`;

    const left = document.createElement("div");
    const time = document.createElement("div");
    time.className = "time";
    time.textContent = item.time;
    const venue = document.createElement("div");
    venue.className = "venue";
    venue.textContent = item.venue;
    left.append(time, venue);

    const right = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    const p = document.createElement("p");
    p.textContent = item.description;
    right.append(h3, p);

    row.append(left, right);
    list.appendChild(row);
  });
}

function initSchedule() {
  renderSchedule("day1");
  $$(".day-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".day-tab").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSchedule(btn.dataset.day);
    });
  });
}

/* ============ EVENTS: FILTERS + CARDS ============ */
let activeGenre = "All";

function renderEvents() {
  const grid = $("#eventsGrid");
  grid.innerHTML = "";
  const list = EVENTS.filter(e => activeGenre === "All" || e.genre === activeGenre);

  if (!list.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No events in this genre yet.";
    grid.appendChild(p);
    return;
  }

  list.forEach(ev => {
    const card = document.createElement("article");
    card.className = "event-card";

    const tag = document.createElement("span");
    tag.className = "event-tag";
    tag.textContent = ev.genre;

    const h3 = document.createElement("h3");
    h3.textContent = ev.name;

    const p = document.createElement("p");
    p.textContent = ev.blurb;

    const meta = document.createElement("div");
    meta.className = "event-meta";
    meta.textContent = `📍 ${ev.venue}`;

    const a = document.createElement("a");
    a.className = "link";
    a.href = ev.link;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Event rules ↗";

    card.append(tag, h3, p, meta, a);
    grid.appendChild(card);
    attachTilt(card);
  });
}

function renderFilters() {
  const wrap = $("#filters");
  GENRES.forEach(g => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn" + (g === activeGenre ? " active" : "");
    b.textContent = g;
    b.setAttribute("aria-pressed", String(g === activeGenre));
    b.addEventListener("click", () => {
      activeGenre = g;
      $$(".filter-btn", wrap).forEach(x => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      renderEvents();
    });
    wrap.appendChild(b);
  });
}

/* 3D tilt + spotlight follow for cards and figures */
function attachTilt(el) {
  if (prefersReduced) return;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -8;
    const ry = ((x / r.width) - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
  });
}

function initEvents() {
  renderFilters();
  renderEvents();
  const fig = $(".tilt-card");
  if (fig) attachTilt(fig);
}

/* ============ REGISTRATION FORM ============ */
function initForm() {
  // Populate event dropdown
  const select = $("#fEvent");
  EVENTS.forEach(ev => {
    const o = document.createElement("option");
    o.value = ev.name;
    o.textContent = ev.name;
    select.appendChild(o);
  });

  const form = $("#regForm");
  const result = $("#regResult");

  const rules = {
    fName: { test: v => v.trim().length >= 2, msg: "Enter your full name (at least 2 characters)." },
    fEmail: { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: "Enter a valid email address." },
    fPhone: { test: v => /^[6-9]\d{9}$/.test(v.trim()), msg: "Enter a valid 10-digit mobile number." },
    fCollege: { test: v => v.trim().length >= 2, msg: "Enter your college or institute." },
    fEvent: { test: v => v !== "", msg: "Please choose an event." }
  };

  const validateField = (id) => {
    const el = document.getElementById(id);
    const { test, msg } = rules[id];
    const ok = test(el.value);
    el.closest(".field").classList.toggle("invalid", !ok);
    $(`.err[data-for="${id}"]`).textContent = ok ? "" : msg;
    return ok;
  };

  // Live validation after the first blur
  Object.keys(rules).forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("blur", () => validateField(id));
    el.addEventListener("input", () => {
      if (el.closest(".field").classList.contains("invalid")) validateField(id);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) {
      const first = form.querySelector(".field.invalid input, .field.invalid select");
      if (first) first.focus();
      return;
    }

    const data = new FormData(form);
    const refId = "SF27-" + Math.random().toString(36).slice(2, 6).toUpperCase();

    result.hidden = false;
    result.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = "Demo registration confirmed ✓";
    const body = document.createElement("p");
    body.textContent = `${data.get("name")} · ${data.get("event")} · ${data.get("mode")}`;
    const ref = document.createElement("p");
    ref.innerHTML = "Reference ID: ";
    const code = document.createElement("strong");
    code.textContent = refId;
    ref.appendChild(code);
    const note = document.createElement("small");
    note.className = "muted";
    note.textContent = "This is a demo. Register officially at springfest.in.";
    result.append(title, body, ref, note);
    result.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    form.reset();
    $$(".field", form).forEach(f => f.classList.remove("invalid"));
    $$(".err", form).forEach(e => (e.textContent = ""));
  });
}

/* ============ SCROLL REVEAL ============ */
function initReveal() {
  const items = $$(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach(i => i.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(i => io.observe(i));
}

/* ============ BOOT ============ */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initPreloader();
  initNav();
  initHeroCanvas();
  initCountdown();
  initSchedule();
  initEvents();
  initForm();
  initReveal();
});
