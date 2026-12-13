/**
 * TR4NSFORM — Application Logic
 * ------------------------------------------------------------------
 * ES-module entry. Handles theme, ambient canvas, scroll reveals,
 * animated counters, the DIY manual console, ecosystem tabs, FAQ,
 * the scope estimator, and the Interactive Transformation Configurator.
 */

import { CONFIG } from "./config.js";
import {
  NAV_LINKS,
  HERO_METRICS,
  PATHS,
  MANUALS,
  PROCESS_STEPS,
  SCOPE_OPTIONS,
  ECOSYSTEM_TABS,
  FAQ_ITEMS,
  CONFIGURATOR,
} from "./data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* 0. Data-driven rendering                                            */
/* ------------------------------------------------------------------ */
const ICONS = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/></svg>',
  landmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3 3 7h18z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h14"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
};

function renderMetrics() {
  const wrap = $("#hero-metrics");
  if (!wrap) return;
  wrap.innerHTML = HERO_METRICS.map((m) => `
    <div class="metric" data-reveal>
      <div class="metric-value"><span data-counter="${m.value}" data-prefix="${m.prefix || ""}" data-suffix="${m.suffix || ""}">${m.prefix || ""}0${m.suffix || ""}</span></div>
      <div class="metric-label">${escapeHtml(m.label)}</div>
    </div>`).join("");
}

function renderPaths() {
  const wrap = $("#paths-grid");
  if (!wrap) return;
  wrap.innerHTML = PATHS.map((p, i) => `
    <article class="glass-card path-card" data-reveal style="--reveal-delay:${i * 0.1}s">
      <div class="path-num">${p.number}</div>
      <div class="eyebrow path-kicker">${p.kicker}</div>
      <h3 class="display path-title">${p.title}</h3>
      <p class="path-desc">${escapeHtml(p.description)}</p>
      <ul class="path-bullets">
        ${p.bullets.map((b) => `<li>${ICONS.check}<span>${escapeHtml(b)}</span></li>`).join("")}
      </ul>
      <button type="button" class="btn ${p.number === "01" ? "btn-gold" : "btn-ghost"}" data-config data-config-path="${p.cta.preset.path}">
        ${p.cta.label} ${ICONS.arrow}
      </button>
    </article>`).join("");
}

function renderManualSelector() {
  const wrap = $("#manual-selector");
  if (!wrap) return;
  wrap.innerHTML = MANUALS.map((m) => `
    <article class="manual-card" data-manual-card="${m.id}">
      <button type="button" class="manual-select" data-manual="${m.id}">
        <div class="m-head">
          <span class="m-index">MANUAL ${m.index}</span>
          <span class="m-time">${m.setupTime}</span>
        </div>
        <h4>${m.title}</h4>
        <span class="m-tag">${m.tagline}</span>
      </button>
      <ul class="manual-deliverables">
        ${m.deliverables.map((d) => `<li>${ICONS.check}<span>${escapeHtml(d)}</span></li>`).join("")}
      </ul>
      <div class="manual-foot">
        <div class="m-agents">${m.agents.map((a) => `<span class="agent-chip">${a}</span>`).join("")}</div>
        <button type="button" class="btn btn-ghost btn-sm" data-config data-config-path="diy" data-config-module="${m.id}">Reserve</button>
      </div>
    </article>`).join("");
}

function renderProcess() {
  const wrap = $("#process-steps");
  if (!wrap) return;
  wrap.innerHTML = PROCESS_STEPS.map((s, i) => `
    <article class="glass-card process-step" data-reveal style="--reveal-delay:${i * 0.1}s">
      <div class="p-num">STEP ${s.number}</div>
      <h3>${s.title}</h3>
      <p>${escapeHtml(s.description)}</p>
    </article>`).join("");
}

function renderScope() {
  const sizes = $("#scope-sizes");
  const goals = $("#scope-goals");
  if (sizes) sizes.innerHTML = SCOPE_OPTIONS.sizes.map((s) => `<button type="button" class="scope-chip" data-scope-size="${s.id}">${s.label}</button>`).join("");
  if (goals) goals.innerHTML = SCOPE_OPTIONS.goals.map((g) => `<button type="button" class="scope-chip" data-scope-goal="${g.id}">${g.label}</button>`).join("");
}

function renderEcosystem() {
  const tabsWrap = $("#ecosystem-tabs");
  const panelsWrap = $("#ecosystem-panels");
  if (!tabsWrap || !panelsWrap) return;
  tabsWrap.innerHTML = ECOSYSTEM_TABS.map((t, i) => `
    <button type="button" class="eco-tab ${i === 0 ? "is-active" : ""}" data-tab="${t.id}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">${t.label}</button>`).join("");
  panelsWrap.innerHTML = ECOSYSTEM_TABS.map((t, i) => `
    <div class="eco-panel ${i === 0 ? "is-active" : ""}" data-panel="${t.id}" role="tabpanel">
      <div class="eco-panel-head">
        <span class="mono">${t.kicker}</span>
        <h3>${t.headline}</h3>
        <p>${escapeHtml(t.description)}</p>
      </div>
      <div class="projects-grid">
        ${t.projects.map((p, j) => `
          <article class="glass-card project-card" data-reveal style="--reveal-delay:${j * 0.07}s">
            <span class="project-role">${p.role}</span>
            <h4>${p.name}</h4>
            ${p.detail ? `<p class="project-detail">${escapeHtml(p.detail)}</p>` : ""}
            <div class="project-metrics">${p.metrics.map((m) => `<span class="project-metric">${escapeHtml(m)}</span>`).join("")}</div>
          </article>`).join("")}
      </div>
    </div>`).join("");
}

function renderFaq() {
  const wrap = $("#faq-list");
  if (!wrap) return;
  wrap.innerHTML = FAQ_ITEMS.map((f, i) => `
    <div class="faq-item" data-faq-item>
      <button type="button" class="faq-question" data-faq-question aria-expanded="false">
        <span>${f.q}</span>
        <span class="faq-ico">${ICONS.check}</span>
      </button>
      <div class="faq-answer" data-faq-answer><div class="faq-answer-inner">${escapeHtml(f.a)}</div></div>
    </div>`).join("");
}

function renderAll() {
  renderMetrics();
  renderPaths();
  renderManualSelector();
  renderProcess();
  renderScope();
  renderEcosystem();
  renderFaq();
}

/* ------------------------------------------------------------------ */
/* 1. Theme toggle (persisted)                                        */
/* ------------------------------------------------------------------ */
function initTheme() {
  const root = document.documentElement;
  const toggle = $("#theme-toggle");
  const saved = (() => {
    try { return localStorage.getItem("tr4nsform-theme"); } catch { return null; }
  })();
  const theme = saved || "dark";
  root.setAttribute("data-theme", theme);
  if (!toggle) return;

  const icon = (t) =>
    t === "dark"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

  const setLabel = () => {
    const t = root.getAttribute("data-theme");
    toggle.innerHTML = icon(t);
    toggle.setAttribute("aria-label", t === "dark" ? "Switch to Alabaster light theme" : "Switch to Obsidian dark theme");
    toggle.setAttribute("aria-pressed", String(t === "light"));
    const label = $("[data-theme-label]");
    if (label) label.textContent = t === "dark" ? "Alabaster" : "Obsidian";
  };

  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("tr4nsform-theme", next); } catch {}
    setLabel();
  });
  setLabel();
}

/* ------------------------------------------------------------------ */
/* 2. Scroll progress hairline                                         */
/* ------------------------------------------------------------------ */
function initScrollProgress() {
  const bar = $("#scroll-progress");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.transform = `scaleX(${p / 100})`;
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  update();
}

/* ------------------------------------------------------------------ */
/* 3. Ambient golden constellation canvas                              */
/* ------------------------------------------------------------------ */
function initAmbientCanvas() {
  const canvas = $("#ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, dpr = 1;
  let nodes = [];
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const NODE_COUNT = 90;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  };

  const seed = () => {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      r: Math.random() * 1.4 + 0.4,
      tw: Math.random() * Math.PI * 2,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);

    // Mouse parallax light aura
    const ax = mouse.x * w;
    const ay = mouse.y * h;
    const aura = ctx.createRadialGradient(ax, ay, 0, ax, ay, Math.max(w, h) * 0.45);
    const theme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    if (theme === "dark") {
      aura.addColorStop(0, "rgba(216,179,114,0.07)");
      aura.addColorStop(1, "rgba(216,179,114,0)");
    } else {
      aura.addColorStop(0, "rgba(143,106,46,0.06)");
      aura.addColorStop(1, "rgba(143,106,46,0)");
    }
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // Links between nearby nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        const max = 110 * 110;
        if (d2 < max) {
          const alpha = (1 - d2 / max) * 0.16;
          ctx.strokeStyle = theme === "dark"
            ? `rgba(216,179,114,${alpha})`
            : `rgba(143,106,46,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Nodes with subtle twinkle
    for (const n of nodes) {
      const tw = 0.5 + 0.5 * Math.sin(n.tw);
      ctx.fillStyle = theme === "dark"
        ? `rgba(243,220,168,${0.35 + tw * 0.5})`
        : `rgba(143,106,46,${0.35 + tw * 0.5})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const step = () => {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      n.tw += 0.02;
      if (n.x < -10) n.x = w + 10;
      if (n.x > w + 10) n.x = -10;
      if (n.y < -10) n.y = h + 10;
      if (n.y > h + 10) n.y = -10;
    }
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    draw();
    raf = requestAnimationFrame(step);
  };

  let raf = 0;
  const start = () => { if (!raf) raf = requestAnimationFrame(step); };
  const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.tx = (e.clientX - rect.left) / rect.width;
    mouse.ty = (e.clientY - rect.top) / rect.height;
  }, { passive: true });

  // Pause when hero is offscreen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      entries[0].isIntersecting ? start() : stop();
    }, { threshold: 0 }).observe(canvas);
  }

  resize();
  if (prefersReducedMotion) {
    draw(); // single static frame
  } else {
    start();
  }
}

/* ------------------------------------------------------------------ */
/* 4. Scroll-triggered choreographed reveals                           */
/* ------------------------------------------------------------------ */
function initReveals() {
  const items = $$("[data-reveal]");
  if (!("IntersectionObserver" in window) || !items.length) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* 5. Animated counters                                                */
/* ------------------------------------------------------------------ */
function initCounters() {
  const counters = $$("[data-counter]");
  if (!counters.length) return;
  const animate = (el) => {
    const target = parseFloat(el.dataset.counter);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const dur = 1600;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const val = target * ease(p);
      el.textContent = prefix + val.toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
    }
  }, { threshold: 0.6 });
  counters.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* 6. Mobile drawer                                                    */
/* ------------------------------------------------------------------ */
function initMobileNav() {
  const toggle = $("#nav-toggle");
  const drawer = $("#mobile-drawer");
  const close = $("#drawer-close");
  if (!toggle || !drawer) return;

  const open = () => {
    drawer.classList.add("is-open");
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
  };
  const closeFn = () => {
    drawer.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => (drawer.classList.contains("is-open") ? closeFn() : open()));
  if (close) close.addEventListener("click", closeFn);
  $$("a", drawer).forEach((a) => a.addEventListener("click", closeFn));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) closeFn(); });
}

/* ------------------------------------------------------------------ */
/* 7. DIY manual selector + blueprint console                          */
/* ------------------------------------------------------------------ */
function initManualConsole() {
  const buttons = $$("[data-manual]");
  const promptEl = $("#blueprint-prompt");
  const checklistEl = $("#blueprint-checklist");
  const metaEl = $("#blueprint-meta");
  const titleEl = $("#blueprint-title");
  if (!buttons.length || !promptEl || !checklistEl) return;

  const render = (manual) => {
    if (titleEl) titleEl.textContent = manual.title;
    if (metaEl) {
      metaEl.innerHTML = `<span class="mono">SETUP ${manual.setupTime}</span><span class="mono">LEVEL ${manual.level.toUpperCase()}</span><span class="mono">AGENTS ${manual.agents.join(" · ")}</span>`;
    }
    // Typing effect on the prompt
    if (prefersReducedMotion) {
      promptEl.textContent = manual.prompt;
    } else {
      typePrompt(promptEl, manual.prompt);
    }
    // Rebuild checklist with staggered reveal
    checklistEl.innerHTML = "";
    manual.checklist.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "checklist-item";
      li.style.setProperty("--i", i);
      li.innerHTML = `<span class="check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><span>${escapeHtml(item.label)}</span>`;
      checklistEl.appendChild(li);
    });
    // Re-trigger animation
    void checklistEl.offsetWidth;
    checklistEl.classList.remove("animating");
    void checklistEl.offsetWidth;
    checklistEl.classList.add("animating");
  };

  let typeTimer = 0;
  const typePrompt = (el, text) => {
    clearInterval(typeTimer);
    el.textContent = "";
    let i = 0;
    typeTimer = setInterval(() => {
      i += 3;
      el.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(typeTimer);
    }, 12);
  };

  const activate = (btn) => {
    buttons.forEach((b) => b.classList.remove("is-active"));
    $$("[data-manual-card]").forEach((c) => c.classList.remove("is-active"));
    btn.classList.add("is-active");
    btn.closest("[data-manual-card]")?.classList.add("is-active");
    const manual = MANUALS.find((m) => m.id === btn.dataset.manual);
    if (manual) {
      render(manual);
      const reserve = $("#blueprint-reserve");
      if (reserve) { reserve.dataset.configPath = "diy"; reserve.dataset.configModule = manual.id; }
    }
  };

  buttons.forEach((btn) => btn.addEventListener("click", () => activate(btn)));
  activate(buttons[0]);
}

/* ------------------------------------------------------------------ */
/* 8. Ecosystem tabs                                                   */
/* ------------------------------------------------------------------ */
function initEcosystemTabs() {
  const tabs = $$("[data-tab]");
  const panels = $$("[data-panel]");
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab ? "true" : "false"); });
      panels.forEach((p) => { p.classList.toggle("is-active", p.dataset.panel === tab.dataset.tab); });
    });
  });
}

/* ------------------------------------------------------------------ */
/* 9. FAQ accordion                                                    */
/* ------------------------------------------------------------------ */
function initFaq() {
  const items = $$("[data-faq-item]");
  items.forEach((item) => {
    const btn = $("[data-faq-question]", item);
    const answer = $("[data-faq-answer]", item);
    if (!btn || !answer) return;
    btn.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      items.forEach((i) => { i.classList.remove("is-open"); $("[data-faq-question]", i)?.setAttribute("aria-expanded", "false"); });
      if (!open) { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
    });
  });
}

/* ------------------------------------------------------------------ */
/* 10. Scope estimator                                                 */
/* ------------------------------------------------------------------ */
function initScopeEstimator() {
  const sizeBtns = $$("[data-scope-size]");
  const goalBtns = $$("[data-scope-goal]");
  const result = $("#scope-result");
  const resultPath = $("#scope-result-path");
  const resultText = $("#scope-result-text");
  const resultCta = $("#scope-result-cta");
  if (!sizeBtns.length || !goalBtns.length) return;

  const state = { size: null, goal: null };

  const pathLabel = (id) => CONFIGURATOR.paths.find((p) => p.id === id)?.label || "Guided Setup";

  const recommendations = {
    diy: { label: "Start with DIY Manuals", text: "You want to move fast and own the build. Start with the blueprint that matches your goal — or reserve priority access to all four." },
    guided: { label: "Guided Expert Setup", text: "We recommend a guided 1-on-1 engineering session so you walk away with a live, hardened system in days, not weeks." },
    enterprise: { label: "Enterprise Organization Transformation", text: "This scope benefits from full enterprise transformation — executive discovery, architecture, and hands-on deployment across your organization." },
    banking: { label: "Swiss Banking & Fintech Intro", text: "Your goal points to regulated Swiss financial rails. We'll route you to a banking & fintech introduction with our partner." },
    personal: { label: "Personal Optimization", text: "This is a personal-track goal. We'll match you with precision systems for founders and principals." },
  };

  const update = () => {
    if (state.size) sizeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.scopeSize === state.size));
    if (state.goal) goalBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.scopeGoal === state.goal));
    if (!state.size || !state.goal) {
      result.classList.remove("is-ready");
      return;
    }
    const rec = recommendations[state.goal] || recommendations.guided;
    if (resultPath) resultPath.textContent = rec.label;
    if (resultText) resultText.textContent = rec.text;
    if (resultCta) resultCta.dataset.configPath = state.goal;
    result.classList.add("is-ready");
  };

  sizeBtns.forEach((b) => b.addEventListener("click", () => { state.size = b.dataset.scopeSize; update(); }));
  goalBtns.forEach((b) => b.addEventListener("click", () => { state.goal = b.dataset.scopeGoal; update(); }));
}

/* ------------------------------------------------------------------ */
/* 11. Interactive Transformation Configurator modal                   */
/* ------------------------------------------------------------------ */
function initConfigurator() {
  const modal = $("#configurator");
  if (!modal) return;
  const overlay = $(".configurator-overlay", modal);
  const closeBtn = $("#configurator-close");
  const backBtns = $$("[data-config-back]");
  const nextBtns = $$("[data-config-next]");
  const stepEls = $$("[data-config-step]");
  const progressFill = $("#configurator-progress");
  const progressLabel = $("#configurator-progress-label");
  const briefEl = $("#configurator-brief");
  const briefBody = $("#configurator-brief-body");
  const form = $("#configurator-form");

  const pathList = $("#configurator-paths");
  const moduleList = $("#configurator-modules");
  const sizeList = $("#configurator-sizes");
  const timelineList = $("#configurator-timelines");

  const state = {
    step: 0,
    path: null,
    modules: [],
    size: null,
    timeline: null,
    name: "",
    email: "",
    company: "",
    notes: "",
  };

  let lastFocus = null;

  /* Build option lists */
  const buildOptions = () => {
    pathList.innerHTML = CONFIGURATOR.paths.map((p) => `
      <button type="button" class="config-option" data-config-path="${p.id}" role="radio" aria-checked="false">
        <span class="config-option-title">${p.label}</span>
        <span class="config-option-desc">${p.description}</span>
      </button>`).join("");

    moduleList.innerHTML = "";
    sizeList.innerHTML = CONFIGURATOR.sizes.map((s) => `
      <button type="button" class="config-chip" data-config-size="${s.id}" role="checkbox" aria-checked="false">${s.label}</button>`).join("");
    timelineList.innerHTML = CONFIGURATOR.timelines.map((t) => `
      <button type="button" class="config-chip" data-config-timeline="${t.id}" role="checkbox" aria-checked="false">${t.label}</button>`).join("");

    $$("[data-config-path]", pathList).forEach((btn) => btn.addEventListener("click", () => {
      state.path = btn.dataset.configPath;
      $$("[data-config-path]", pathList).forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-checked", b === btn ? "true" : "false"); });
      renderModules();
      setNextEnabled(!!state.path);
    }));

    $$("[data-config-size]", sizeList).forEach((btn) => btn.addEventListener("click", () => {
      state.size = btn.dataset.configSize;
      $$("[data-config-size]", sizeList).forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-checked", b === btn ? "true" : "false"); });
    }));

    $$("[data-config-timeline]", timelineList).forEach((btn) => btn.addEventListener("click", () => {
      state.timeline = btn.dataset.configTimeline;
      $$("[data-config-timeline]", timelineList).forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-checked", b === btn ? "true" : "false"); });
    }));
  };

  const renderModules = () => {
    const mods = CONFIGURATOR.modules[state.path] || [];
    moduleList.innerHTML = mods.map((m) => `
      <button type="button" class="config-chip" data-config-module="${m.id}" role="checkbox" aria-checked="false">${m.label}</button>`).join("");
    state.modules = [];
    $$("[data-config-module]", moduleList).forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.dataset.configModule;
      const active = btn.classList.toggle("is-active");
      btn.setAttribute("aria-checked", active ? "true" : "false");
      state.modules = active ? [...state.modules, id] : state.modules.filter((m) => m !== id);
    }));
  };

  const setStep = (step) => {
    state.step = step;
    stepEls.forEach((el) => el.classList.toggle("is-active", parseInt(el.dataset.configStep, 10) === step));
    if (progressFill) progressFill.style.width = `${((step + 1) / 3) * 100}%`;
    if (progressLabel) progressLabel.textContent = `Step ${step + 1} of 3`;
    $$("[data-config-back]").forEach((b) => (b.style.visibility = step === 0 ? "hidden" : "visible"));
    $$("[data-config-next]").forEach((b) => { b.style.display = step === 2 ? "none" : ""; });
    const submit = $("#configurator-submit");
    if (submit) submit.style.display = step === 2 ? "" : "none";
    const next = $$("[data-config-next]")[0];
    if (next) next.disabled = step === 0 ? !state.path : false;
    briefEl?.classList.toggle("is-ready", false);
  };

  const setNextEnabled = (enabled) => {
    const next = $$("[data-config-next]")[0];
    if (next) next.disabled = !enabled;
  };

  const open = (preset = {}) => {
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    modal.setAttribute("aria-hidden", "false");

    // Presets
    if (preset.path) {
      state.path = preset.path;
      state.step = 0;
      renderModules();
      const target = $(`[data-config-path="${preset.path}"]`, pathList);
      if (target) target.click();
      if (preset.module) {
        const mt = $(`[data-config-module="${preset.module}"]`, moduleList);
        if (mt) mt.click();
      }
    }
    setStep(state.step);
    // Focus first focusable after transition
    setTimeout(() => {
      const f = $("button, input, textarea, a", modal);
      f?.focus();
    }, 80);
  };

  const close = () => {
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus();
  };

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  /* Brief generation */
  const buildBrief = () => {
    const path = CONFIGURATOR.paths.find((p) => p.id === state.path) || {};
    const sizeLabel = CONFIGURATOR.sizes.find((s) => s.id === state.size)?.label || "—";
    const timelineLabel = CONFIGURATOR.timelines.find((t) => t.id === state.timeline)?.label || "—";
    const moduleLabels = state.modules.map((id) => {
      const mods = CONFIGURATOR.modules[state.path] || [];
      return mods.find((m) => m.id === id)?.label || id;
    });
    const lines = [
      "TR4NSFORM — EXECUTIVE TRANSFORMATION BRIEF",
      "=============================================",
      "",
      `Engagement Path:   ${path.label || "—"}`,
      `Focus Modules:     ${moduleLabels.length ? moduleLabels.join(" | ") : "—"}`,
      `Organization Size: ${sizeLabel}`,
      `Timeline:          ${timelineLabel}`,
      "",
      "--- CONTACT ---",
      `Name:    ${state.name || "—"}`,
      `Email:   ${state.email || "—"}`,
      `Company: ${state.company || "—"}`,
      `Role:    ${$("#configurator-role")?.value || "—"}`,
      `Notes:   ${state.notes || "—"}`,
      "",
      "--- ROUTING ---",
      `Operating Entity:        ${CONFIG.entity.name} (${CONFIG.entity.country}, UEN ${CONFIG.entity.uen})`,
      `Financial Rails Partner:  ${CONFIG.banking.name} (${CONFIG.banking.country}, ${CONFIG.banking.che}, ${CONFIG.banking.regulator})`,
      "",
      "Submitted via tr4nsform.org configurator.",
    ];
    return lines.join("\n");
  };

  const showBrief = () => {
    const text = buildBrief();
    if (briefBody) briefBody.textContent = text;
    briefEl?.classList.add("is-ready");
    briefEl?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    // Wire the action buttons
    const mailBtn = $("#brief-mail");
    const copyBtn = $("#brief-copy");
    const dlBtn = $("#brief-download");
    if (mailBtn) {
      const subject = encodeURIComponent("TR4NSFORM — Transformation Brief");
      const body = encodeURIComponent(text);
      mailBtn.href = `mailto:${CONFIG.contact.email}?subject=${subject}&body=${body}`;
    }
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.dataset.copied = "true";
          const span = $("span", copyBtn);
          if (span) span.textContent = "Copied";
          setTimeout(() => { copyBtn.dataset.copied = "false"; if (span) span.textContent = "Copy Brief"; }, 2000);
        } catch { /* clipboard unavailable */ }
      };
    }
    if (dlBtn) {
      dlBtn.onclick = () => {
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "tr4nsform-brief.txt";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      };
    }
  };

  const submit = async () => {
    const name = $("#configurator-name");
    const email = $("#configurator-email");
    const company = $("#configurator-company");
    const role = $("#configurator-role");
    const notes = $("#configurator-notes");
    if (!validateEmail(email.value)) {
      email.focus();
      email.setAttribute("aria-invalid", "true");
      email.closest(".field")?.classList.add("has-error");
      return;
    }
    email.removeAttribute("aria-invalid");
    email.closest(".field")?.classList.remove("has-error");
    state.name = name.value.trim();
    state.email = email.value.trim();
    state.company = company.value.trim();
    state.role = role.value.trim();
    state.notes = notes.value.trim();
    showBrief();

    // Optional webhook (Cloudflare Worker) — zero UI impact when unset
    const webhook = (window.TR4NSFORM_CONFIG && window.TR4NSFORM_CONFIG.webhookUrl) || CONFIG.webhookUrl;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...state, brief: buildBrief(), submittedAt: new Date().toISOString() }),
        });
      } catch { /* non-fatal */ }
    }
  };

  /* Event wiring */
  const wireNav = () => {
    if (overlay) overlay.addEventListener("click", close);
    if (closeBtn) closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) close();
    });
    backBtns.forEach((b) => b.addEventListener("click", () => setStep(Math.max(0, state.step - 1))));
    nextBtns.forEach((b) => b.addEventListener("click", () => {
      if (b.id === "configurator-submit") { submit(); return; }
      setStep(Math.min(2, state.step + 1));
    }));
    const submitBtn = $("#configurator-submit");
    if (submitBtn) submitBtn.addEventListener("click", submit);
    if (form) form.addEventListener("submit", (e) => { e.preventDefault(); submit(); });
  };

  const wireFocusTrap = () => {
    modal.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const focusables = $$('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])', modal).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  };

  /* Open triggers anywhere on the page */
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-config]");
    if (!trigger) return;
    e.preventDefault();
    open({
      path: trigger.dataset.configPath || trigger.dataset.config || null,
      module: trigger.dataset.configModule || null,
    });
  });

  buildOptions();
  wireNav();
  wireFocusTrap();
  setStep(0);
}

/* ------------------------------------------------------------------ */
/* 12. Hero video graceful fallback                                    */
/* ------------------------------------------------------------------ */
function initHeroVideo() {
  const video = $("#hero-video");
  if (!video) return;
  if (prefersReducedMotion) { video.removeAttribute("autoplay"); video.pause?.(); video.style.display = "none"; }
  const hide = () => { video.style.display = "none"; };
  video.addEventListener("error", hide, true);
  video.addEventListener("stalled", () => { /* keep poster visible */ });
  // If it can't play after load, keep the poster layer visible
  const src = $("source", video);
  if (src) src.addEventListener("error", hide);
}

/* ------------------------------------------------------------------ */
/* 13. Navbar shrink on scroll                                         */
/* ------------------------------------------------------------------ */
function initNavbarScroll() {
  const nav = $("#navbar");
  if (!nav) return;
  let ticking = false;
  const update = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ------------------------------------------------------------------ */
/* 14. Smooth anchor scroll offset (sticky nav)                        */
/* ------------------------------------------------------------------ */
function initSmoothAnchors() {
  const nav = $("#navbar");
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = (nav?.offsetHeight || 0) + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */
function boot() {
  renderAll();
  initTheme();
  initScrollProgress();
  initAmbientCanvas();
  initReveals();
  initCounters();
  initMobileNav();
  initManualConsole();
  initEcosystemTabs();
  initFaq();
  initScopeEstimator();
  initConfigurator();
  initHeroVideo();
  initNavbarScroll();
  initSmoothAnchors();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
