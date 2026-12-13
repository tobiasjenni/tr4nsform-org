/**
 * TR4NSFORM v2 — Application Orchestrator
 * ------------------------------------------------------------------
 * Wires every surface together: theme morphing, the exploded 3D
 * machine, the living OS topology, the Swiss banking ledger, the
 * personal mechanics + configurator, the CMD+K palette and audio.
 */

import CONFIG from "./config.js?v=2.2";
import Audio from "./audio.js?v=2.2";
import { CHAPTERS, LAYERS, PATHS, MANUALS, SYSTEMS, SYSTEM_GROUPS, FLAGSHIP_SYSTEM_IDS, FAQ_ITEMS, CONFIGURATOR } from "./data.js?v=2.2";
import { initMachine } from "./machine3d.js?v=2.2";
import { initTopology } from "./topology.js?v=2.2";

const q = (sel, root) => (root || document).querySelector(sel);
const qa = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}
function isMobile() {
  return window.matchMedia("(max-width: 820px)").matches;
}
function isFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// ------------------------------------------------------------------
// Global state
// ------------------------------------------------------------------
let machine = null;
let machineFocusFn = null;
let topo = null;
let activeChapter = "0.1";

const leaderLines = [];
const cfg = { path: null, modules: [], size: null, timeline: null, step: 0 };
let ledgerFilter = "all";
let ledgerShowAll = false;
let progressTarget = 0;
let progressCurrent = 0;

// ------------------------------------------------------------------
// Smooth scroll helper
// ------------------------------------------------------------------
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ------------------------------------------------------------------
// Theme morphing + scroll rail
// ------------------------------------------------------------------
function setActiveChapter(id, theme) {
  activeChapter = id;
  const chapter = CHAPTERS.find((c) => c.id === id);
  if (theme) document.documentElement.dataset.theme = theme;
  const numEl = q("#chapter-num");
  const labelEl = q("#chapter-label");
  if (chapter && numEl) numEl.textContent = "/" + chapter.id;
  if (chapter && labelEl) labelEl.textContent = chapter.label;
  qa(".scroll-rail-ticks .rail-tick").forEach((t) => t.classList.toggle("is-active", t.dataset.chapter === id));
}

function buildScrollRail() {
  const ticks = q("#scroll-rail-ticks");
  if (!ticks) return;
  CHAPTERS.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "rail-tick";
    b.dataset.chapter = c.id;
    b.setAttribute("aria-label", "/" + c.id + " — " + c.label);
    b.innerHTML = `<span class="mono">${c.id}</span>`;
    b.addEventListener("click", () => scrollToId(c.id));
    ticks.appendChild(b);
  });
  qa(".rail-tick")[0]?.classList.add("is-active");
}

function initThemeObserver() {
  const sections = qa(".chapter");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setActiveChapter(e.target.dataset.chapter, e.target.dataset.theme);
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );
  sections.forEach((s) => io.observe(s));
}

function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
  const fill = q("#scroll-rail-fill");
  if (fill) fill.style.height = (p * 100).toFixed(2) + "%";
  progressTarget = p;

  // machine scroll lift
  if (machine) {
    const sec = document.getElementById("0.1");
    if (sec) {
      const r = sec.getBoundingClientRect();
      machine.setScroll(clamp(-r.top / Math.max(r.height, 1), 0, 1));
    }
  }
  updateLeaders();
}

// Top-bar scroll progress hairline (rAF-eased scaleX).
function updateScrollProgress() {
  progressCurrent += (progressTarget - progressCurrent) * 0.12;
  if (Math.abs(progressTarget - progressCurrent) < 0.0005) progressCurrent = progressTarget;
  const bar = q("#topbar-progress-fill");
  if (bar) bar.style.transform = "scaleX(" + progressCurrent.toFixed(4) + ")";
}

// Architectural line-mask reveals (progressive enhancement — never hides above-the-fold).
function initReveals() {
  const els = qa(".reveal-mask, [data-reveal]");
  if (!els.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveal = (el) => {
    if (!el.classList.contains("is-in")) el.classList.add("is-in");
  };
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(reveal);
    return;
  }
  const checkInView = () => {
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 1.02 && r.bottom > -40) reveal(el);
    });
  };
  // Mark already-visible elements BEFORE arming css hiding so above-the-fold never flashes black.
  checkInView();
  document.documentElement.classList.add("js-reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          reveal(e.target);
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -4% 0px", threshold: 0 }
  );
  els.forEach((el) => {
    if (!el.classList.contains("is-in")) io.observe(el);
  });
  window.addEventListener("scroll", checkInView, { passive: true });
}

// GPU scroll parallax on editorial photography (desktop only).
function updateParallax() {
  if (!isFinePointer() || window.innerWidth < 1024) return;
  qa("[data-parallax]").forEach((img) => {
    const frame = img.closest(".monolith, .swiss-visual");
    if (!frame) return;
    const fr = frame.getBoundingClientRect();
    const vh = window.innerHeight;
    if (fr.bottom < 0 || fr.top > vh) return;
    const p = clamp((fr.top + fr.height / 2 - vh / 2) / vh, -0.5, 0.5);
    const y = -p * 48; // -24px .. +24px
    img.style.transform = "translate3d(0," + y.toFixed(2) + "px,0) scale(1.14)";
  });
}

// Cursor-illuminated blueprint grid (chapter /0.3, carbon-os).
function initBlueprintCursor() {
  const sec = document.getElementById("0.3");
  if (!sec || !isFinePointer()) return;
  sec.classList.add("has-pointer");
  sec.addEventListener("pointermove", (e) => {
    const r = sec.getBoundingClientRect();
    sec.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
    sec.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
  });
}

// ------------------------------------------------------------------
// Topbar + drawer
// ------------------------------------------------------------------
function initDrawer() {
  const drawer = q("#mobile-drawer");
  const toggle = q("#nav-toggle");
  const links = q("#drawer-links");
  if (!drawer) return;

  if (links) {
    links.innerHTML = CHAPTERS.map(
      (c) => `<a class="drawer-link" href="#${c.id}" data-scroll="#${c.id}"><span class="mono">/${c.id}</span>${escapeHtml(c.label)}</a>`
    ).join("");
  }
  const open = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle?.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle?.setAttribute("aria-expanded", "false");
  };
  toggle?.addEventListener("click", open);
  q("#drawer-close")?.addEventListener("click", close);
}

// ------------------------------------------------------------------
// Machine (Chapter /0.1)
// ------------------------------------------------------------------
function renderCallouts() {
  const wrap = q("#machine-callouts");
  if (!wrap) return;
  wrap.innerHTML = LAYERS.map(
    (l, i) =>
      `<button type="button" class="callout" data-layer="${i}"><span class="mono callout-num">${l.index}</span><span class="callout-title">${escapeHtml(l.title)}</span><span class="callout-sub">${escapeHtml(l.subtitle)}</span></button>`
  ).join("");
  qa(".callout", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      Audio.haptic("tap");
      machineFocusFn && machineFocusFn(parseInt(b.dataset.layer, 10));
    });
    b.addEventListener("mouseenter", () => Audio.detent());
  });
}

function renderScrubber() {
  const wrap = q("#machine-scrub");
  if (!wrap) return;
  wrap.innerHTML = LAYERS.map(
    (l, i) => `<button type="button" class="scrub-item" data-layer="${i}"><span class="mono">${l.index}</span><span class="scrub-label">${escapeHtml(l.short)}</span></button>`
  ).join("");
  qa(".scrub-item", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      Audio.click();
      Audio.haptic("tap");
      machineFocusFn && machineFocusFn(parseInt(b.dataset.layer, 10));
    });
  });
}

function renderSpecSheet(index) {
  const wrap = q("#machine-spec");
  if (!wrap) return;
  if (index < 0 || index > 4) {
    wrap.innerHTML = `<div class="spec-default"><span class="mono spec-kicker">LAYER SPECIFICATION</span><p>Select a layer — click a plate, a callout, or the scrubber — to inspect its exact hardware, software and metrics.</p></div>`;
    return;
  }
  const l = LAYERS[index];
  const specs = l.specs
    .map(([k, v]) => `<div class="spec-row"><span class="mono">${escapeHtml(k)}</span><span>${escapeHtml(v)}</span></div>`)
    .join("");
  wrap.innerHTML = `
    <div class="spec-head">
      <span class="mono spec-index">${l.index}</span>
      <div><h4>${escapeHtml(l.title)}</h4><span class="mono spec-sub">${escapeHtml(l.subtitle)}</span></div>
      <span class="spec-metric mono"><span class="live-dot" style="background:${l.accent}"></span>${escapeHtml(l.metric)}</span>
    </div>
    <p class="spec-callout">${escapeHtml(l.callout)}</p>
    <div class="spec-rows">${specs}</div>
    <div class="spec-actions">
      <a class="btn btn-ghost btn-sm" href="#${l.chapter}" data-scroll="#${l.chapter}">Jump to /${l.chapter}</a>
      <button type="button" class="btn btn-invert btn-sm" data-config-open data-config-path="${l.configPath}">${escapeHtml(l.cta)} <span class="arrow">-&gt;</span></button>
    </div>`;
  wrap.querySelector("[data-config-open]")?.addEventListener("click", (e) => {
    e.preventDefault();
    openConfigurator({ path: l.configPath });
  });
}

function focusMachineLayer(index) {
  if (index < 0) {
    renderSpecSheet(-1);
    updateMachineActive(-1);
    updateLeaderFocus(-1);
    return;
  }
  renderSpecSheet(index);
  updateMachineActive(index);
  updateLeaderFocus(index);
  if (machine) machine.focus(index);
}

function updateMachineActive(index) {
  qa(".callout").forEach((b) => b.classList.toggle("is-active", parseInt(b.dataset.layer, 10) === index));
  qa(".scrub-item").forEach((b) => b.classList.toggle("is-active", parseInt(b.dataset.layer, 10) === index));
}

function updateLeaderFocus(index) {
  leaderLines.forEach((line, i) => {
    const active = i === index && index >= 0;
    if (active && LAYERS[i]) {
      line.style.stroke = LAYERS[i].accent;
      line.style.strokeWidth = "2";
      line.style.strokeDasharray = "none";
      line.setAttribute("data-focus", "1");
    } else {
      line.style.stroke = "";
      line.style.strokeWidth = "";
      line.style.strokeDasharray = "";
      line.removeAttribute("data-focus");
    }
  });
}

function updateExplodeButton() {
  const btn = q("#explode-btn");
  if (!btn || !machine) return;
  const exploded = machine.isExploded();
  btn.textContent = exploded ? "[ COLLAPSE ]" : "[ EXPLODE ]";
  btn.setAttribute("aria-pressed", String(exploded));
}

function buildLeaders() {
  const svg = q("#machine-leaders");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  leaderLines.length = 0;
  for (let i = 0; i < 5; i++) {
    const line = document.createElementNS(NS, "line");
    line.setAttribute("class", "leader-line");
    svg.appendChild(line);
    leaderLines.push(line);
  }
}

function updateLeaders() {
  if (!machine || !leaderLines.length) return;
  const stage = q("#machine-stage");
  const callouts = qa(".callout");
  if (!stage) return;
  const sr = stage.getBoundingClientRect();
  const svg = q("#machine-leaders");
  if (svg) {
    svg.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
    svg.setAttribute("width", sr.width);
    svg.setAttribute("height", sr.height);
  }
  for (let i = 0; i < 5; i++) {
    const line = leaderLines[i];
    const proj = machine.projectPlate(i);
    const callout = callouts[i];
    if (!line || !proj || !callout) continue;
    const tx = proj.x - sr.left;
    const ty = proj.y - sr.top;
    const cr = callout.getBoundingClientRect();
    const ax = cr.left - sr.left - 6;
    const ay = cr.top - sr.top + cr.height / 2;
    line.setAttribute("x1", ax);
    line.setAttribute("y1", ay);
    line.setAttribute("x2", tx);
    line.setAttribute("y2", ty);
    line.setAttribute("data-front", proj.inFront ? "1" : "0");
  }
}

async function initMachineChapter() {
  const mount = q("#machine-mount");
  if (!mount) return;
  renderCallouts();
  renderScrubber();
  renderSpecSheet(-1);
  buildLeaders();

  // Yield a frame so the hero headline/CTA paints before the Three.js
  // import + renderer + texture generation runs (non-blocking boot).
  await new Promise((r) => requestAnimationFrame(r));
  machine = await initMachine(mount, {
    onFocus: (i) => {
      renderSpecSheet(i);
      updateMachineActive(i);
      updateLeaderFocus(i);
    },
  });
  window.TR4NSFORM_APP && (window.TR4NSFORM_APP.machine = machine);
  machineFocusFn = (i) => machine.focus(i);
  updateExplodeButton();

  const btn = q("#explode-btn");
  btn?.addEventListener("click", () => {
    if (!machine) return;
    machine.toggleExplode();
    updateExplodeButton();
  });
}

// ------------------------------------------------------------------
// Ledger (Chapter /0.4)
// ------------------------------------------------------------------
function renderLedgerFilters() {
  const wrap = q("#ledger-filters");
  if (!wrap) return;
  const all = [{ id: "all", label: "All" }, ...SYSTEM_GROUPS];
  wrap.innerHTML = all
    .map((g) => `<button type="button" class="ledger-filter${g.id === "all" ? " is-active" : ""}" data-group="${g.id}">${escapeHtml(g.label)}</button>`)
    .join("");
  qa(".ledger-filter", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      ledgerFilter = b.dataset.group;
      ledgerShowAll = false;
      qa(".ledger-filter", wrap).forEach((x) => x.classList.toggle("is-active", x === b));
      renderLedger();
      Audio.click();
      Audio.haptic("tap");
    });
  });
}

function renderLedger() {
  const list = q("#ledger");
  if (!list) return;
  const mobileCompact = isMobile() && ledgerFilter === "all" && !ledgerShowAll;
  let rows = SYSTEMS.filter((s) => ledgerFilter === "all" || s.group === ledgerFilter);
  if (mobileCompact) {
    const flagship = new Set(FLAGSHIP_SYSTEM_IDS);
    rows = rows.filter((s) => flagship.has(s.id));
  }
  let html = rows
    .map((s) => {
      const group = SYSTEM_GROUPS.find((g) => g.id === s.group);
      const stack = s.stack.map((t) => `<span class="ledger-chip mono">${escapeHtml(t)}</span>`).join("");
      const metrics = s.metrics.map((m) => `<span class="ledger-metric">${escapeHtml(m)}</span>`).join("");
      return `
      <div class="ledger-item" data-id="${s.id}">
        <button type="button" class="ledger-row" aria-expanded="false">
          <span class="ledger-group mono">${group ? escapeHtml(group.label) : ""}</span>
          <span class="ledger-name">${escapeHtml(s.name)}</span>
          <span class="ledger-role">${escapeHtml(s.role)}</span>
          <span class="ledger-chev mono" aria-hidden="true">+</span>
        </button>
        <div class="ledger-detail">
          <div class="ledger-detail-inner">
            <p>${escapeHtml(s.detail)}</p>
            <div class="ledger-stack">${stack}</div>
            <div class="ledger-metrics">${metrics}</div>
            <button type="button" class="btn btn-ghost btn-sm ledger-build" data-config-open data-config-path="enterprise">BUILD SIMILAR <span class="arrow">-&gt;</span></button>
          </div>
        </div>
      </div>`;
    })
    .join("");
  if (mobileCompact) {
    const hiddenCount = SYSTEMS.length - FLAGSHIP_SYSTEM_IDS.length;
    html += `<button type="button" class="ledger-show-all" id="ledger-show-all">Show all ${SYSTEMS.length} systems (+${hiddenCount})</button>`;
  }
  list.innerHTML = html;
  qa(".ledger-row", list).forEach((row) => {
    row.addEventListener("click", () => {
      const item = row.closest(".ledger-item");
      const detail = item.querySelector(".ledger-detail");
      const open = !detail.classList.contains("is-open");
      detail.classList.toggle("is-open", open);
      row.setAttribute("aria-expanded", String(open));
      row.querySelector(".ledger-chev").textContent = open ? "−" : "+";
      Audio.click();
      Audio.haptic("tap");
    });
  });
  q("#ledger-show-all")?.addEventListener("click", () => {
    ledgerShowAll = true;
    Audio.haptic("snap");
    renderLedger();
  });
}

// ------------------------------------------------------------------
// FAQ (Chapter /0.5)
// ------------------------------------------------------------------
function renderFaq() {
  const wrap = q("#faq-list");
  if (!wrap) return;
  wrap.innerHTML = FAQ_ITEMS.map(
    (f, i) => `
    <div class="faq-item">
      <button type="button" class="faq-q" aria-expanded="false">
        <span class="mono faq-num">0${i + 1}</span>
        <span class="faq-text">${escapeHtml(f.q)}</span>
        <span class="faq-chev mono" aria-hidden="true">+</span>
      </button>
      <div class="faq-a"><div class="faq-a-inner"><p>${escapeHtml(f.a)}</p></div></div>
    </div>`
  ).join("");
  qa(".faq-q", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      const item = b.closest(".faq-item");
      const a = item.querySelector(".faq-a");
      const open = !a.classList.contains("is-open");
      a.classList.toggle("is-open", open);
      b.setAttribute("aria-expanded", String(open));
      b.querySelector(".faq-chev").textContent = open ? "−" : "+";
      Audio.click();
      Audio.haptic("tap");
    });
  });
}

// ------------------------------------------------------------------
// Configurator
// ------------------------------------------------------------------
function renderConfigPaths() {
  const wrap = q("#configurator-paths");
  if (!wrap) return;
  wrap.innerHTML = CONFIGURATOR.paths
    .map(
      (p) => `
    <button type="button" class="config-option${cfg.path === p.id ? " is-selected" : ""}" data-path="${p.id}" role="radio" aria-checked="${cfg.path === p.id}">
      <span class="config-option-label">${escapeHtml(p.label)}</span>
      <span class="config-option-desc">${escapeHtml(p.description)}</span>
    </button>`
    )
    .join("");
  qa(".config-option", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      cfg.path = b.dataset.path;
      cfg.modules = [];
      renderConfigPaths();
      renderConfigModules();
      Audio.click();
      Audio.haptic("tap");
    });
  });
}

function renderConfigModules() {
  const wrap = q("#configurator-modules");
  if (!wrap) return;
  const mods = (CONFIGURATOR.modules[cfg.path] || []).map((m) => ({ ...m, path: cfg.path }));
  wrap.innerHTML = mods
    .map(
      (m) => `<button type="button" class="config-chip${cfg.modules.includes(m.id) ? " is-selected" : ""}" data-module="${m.id}">${escapeHtml(m.label)}</button>`
    )
    .join("");
  qa(".config-chip", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.module;
      cfg.modules = cfg.modules.includes(id) ? cfg.modules.filter((x) => x !== id) : [...cfg.modules, id];
      b.classList.toggle("is-selected");
      Audio.click();
      Audio.haptic("tap");
    });
  });
}

function renderConfigSizes() {
  const wrap = q("#configurator-sizes");
  if (!wrap) return;
  wrap.innerHTML = CONFIGURATOR.sizes
    .map((s) => `<button type="button" class="config-chip${cfg.size === s.id ? " is-selected" : ""}" data-size="${s.id}">${escapeHtml(s.label)}</button>`)
    .join("");
  qa(".config-chip", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      cfg.size = b.dataset.size;
      qa(".config-chip", wrap).forEach((x) => x.classList.toggle("is-selected", x === b));
      Audio.click();
      Audio.haptic("tap");
    });
  });
}

function renderConfigTimelines() {
  const wrap = q("#configurator-timelines");
  if (!wrap) return;
  wrap.innerHTML = CONFIGURATOR.timelines
    .map((t) => `<button type="button" class="config-chip${cfg.timeline === t.id ? " is-selected" : ""}" data-timeline="${t.id}">${escapeHtml(t.label)}</button>`)
    .join("");
  qa(".config-chip", wrap).forEach((b) => {
    b.addEventListener("click", () => {
      cfg.timeline = b.dataset.timeline;
      qa(".config-chip", wrap).forEach((x) => x.classList.toggle("is-selected", x === b));
      Audio.click();
      Audio.haptic("tap");
    });
  });
}

function setConfigStep(n) {
  cfg.step = clamp(n, 0, 2);
  qa(".config-step").forEach((s, i) => s.classList.toggle("is-active", i === cfg.step));
  const fill = q("#configurator-progress");
  if (fill) fill.style.width = ((cfg.step + 1) / 3) * 100 + "%";
  const back = q("[data-config-back]");
  const next = q("[data-config-next]");
  const submit = q("#configurator-submit");
  if (back) back.style.visibility = cfg.step === 0 ? "hidden" : "visible";
  if (next) next.style.display = cfg.step === 2 ? "none" : "";
  if (submit) submit.style.display = cfg.step === 2 ? "" : "none";
  const brief = q("#configurator-brief");
  if (brief) brief.style.display = cfg.step === 2 ? "" : "none";
}

function openConfigurator(preset) {
  const modal = q("#configurator");
  if (!modal) return;
  if (preset && preset.path) {
    cfg.path = preset.path;
    cfg.modules = [];
    if (preset.module) cfg.modules = [preset.module];
  }
  if (!cfg.path) cfg.path = "diy";
  renderConfigPaths();
  renderConfigModules();
  renderConfigSizes();
  renderConfigTimelines();
  setConfigStep(0);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  Audio.haptic("snap");
}

function closeConfigurator() {
  const modal = q("#configurator");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function buildBrief() {
  const path = CONFIGURATOR.paths.find((p) => p.id === cfg.path);
  const mods = (CONFIGURATOR.modules[cfg.path] || []).filter((m) => cfg.modules.includes(m.id)).map((m) => m.label);
  const size = CONFIGURATOR.sizes.find((s) => s.id === cfg.size);
  const timeline = CONFIGURATOR.timelines.find((t) => t.id === cfg.timeline);
  const name = q("#configurator-name")?.value.trim() || "";
  const email = q("#configurator-email")?.value.trim() || "";
  const company = q("#configurator-company")?.value.trim() || "";
  const role = q("#configurator-role")?.value.trim() || "";
  const notes = q("#configurator-notes")?.value.trim() || "";

  const lines = [
    "TR4NSFORM — EXECUTIVE TRANSFORMATION BRIEF",
    "==========================================",
    "PATH: " + (path ? path.label : "—"),
    "MODULES: " + (mods.length ? mods.join(", ") : "—"),
    "ORGANIZATION SIZE: " + (size ? size.label : "—"),
    "TIMELINE: " + (timeline ? timeline.label : "—"),
    "",
    "CONTACT",
    "Name: " + (name || "—"),
    "Email: " + (email || "—"),
    "Company: " + (company || "—"),
    "Role: " + (role || "—"),
    "Notes: " + (notes || "—"),
    "",
    "OPERATING ENTITY: " + CONFIG.entity.name + " (" + CONFIG.entity.country + " · UEN " + CONFIG.entity.uen + ")",
    "FINANCIAL PARTNER: " + CONFIG.banking.name + " (" + CONFIG.banking.country + " · " + CONFIG.banking.che + " · " + CONFIG.banking.regulator + ")",
    "",
    "Generated via " + CONFIG.domain + " — " + CONFIG.contact.email,
  ];
  const body = lines.join("\n");
  const bodyEl = q("#configurator-brief-body");
  if (bodyEl) bodyEl.textContent = body;

  const mail = q("#brief-mail");
  if (mail) {
    const subject = encodeURIComponent("Executive Transformation Brief — " + (path ? path.label : "TR4NSFORM"));
    mail.href = `mailto:${CONFIG.contact.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  // optional webhook
  if (CONFIG.webhookUrl) {
    fetch(CONFIG.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: cfg.path, modules: cfg.modules, size: cfg.size, timeline: cfg.timeline, name, email, company, role, notes }),
    }).catch(() => {});
  }
  return body;
}

function copyBrief() {
  const body = q("#configurator-brief-body")?.textContent || "";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(body).then(() => {
      const b = q("#brief-copy");
      if (b) b.querySelector("span").textContent = "Copied";
      setTimeout(() => b && (b.querySelector("span").textContent = "Copy Brief"), 1500);
      Audio.haptic("success");
    });
  }
}

function downloadBrief() {
  const body = q("#configurator-brief-body")?.textContent || "";
  const blob = new Blob([body], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "tr4nsform-executive-brief.txt";
  a.click();
  URL.revokeObjectURL(a.href);
  Audio.haptic("success");
}

// ------------------------------------------------------------------
// CMD+K palette
// ------------------------------------------------------------------
let paletteCommands = [];
let paletteIndex = 0;

function buildPaletteCommands() {
  const cmds = [];
  CHAPTERS.forEach((c) =>
    cmds.push({ group: "Chapter", label: `Go to /${c.id} — ${c.title}`, hint: "/" + c.id, run: () => scrollToId(c.id) })
  );
  LAYERS.forEach((l, i) =>
    cmds.push({
      group: "Machine Layer",
      label: `Inspect Layer ${l.index} — ${l.title}`,
      hint: "/0.1",
      run: () => {
        scrollToId("0.1");
        setTimeout(() => machineFocusFn && machineFocusFn(i), 450);
      },
    })
  );
  MANUALS.forEach((m) =>
    cmds.push({
      group: "Blueprint Simulation",
      label: `Simulate: ${m.title}`,
      hint: "/0.3",
      run: () => {
        scrollToId("0.3");
        setTimeout(() => topo && topo.selectManual(m.id), 450);
      },
    })
  );
  cmds.push({
    group: "Machine",
    label: machine && machine.isExploded() ? "Collapse the machine" : "Explode the machine",
    hint: "/0.1",
    run: () => {
      scrollToId("0.1");
      setTimeout(() => {
        machine && machine.toggleExplode();
        updateExplodeButton();
      }, 450);
    },
  });
  cmds.push({
    group: "System",
    label: (Audio.isEnabled() ? "Mute" : "Enable") + " tactile audio",
    hint: "audio",
    run: () => updateAudioButton(Audio.toggle()),
  });
  cmds.push({ group: "System", label: "Open Executive Configurator", hint: "config", run: () => openConfigurator() });
  return cmds;
}

function openPalette() {
  const p = q("#palette");
  if (!p) return;
  paletteCommands = buildPaletteCommands();
  paletteIndex = 0;
  p.classList.add("is-open");
  p.setAttribute("aria-hidden", "false");
  const input = q("#palette-input");
  input.value = "";
  renderPalette("");
  setTimeout(() => input.focus(), 30);
}

function closePalette() {
  const p = q("#palette");
  if (!p) return;
  p.classList.remove("is-open");
  p.setAttribute("aria-hidden", "true");
}

function renderPalette(query) {
  const list = q("#palette-results");
  const count = q("#palette-count");
  if (!list) return;
  const ql = query.trim().toLowerCase();
  const filtered = ql
    ? paletteCommands.filter((c) => (c.label + " " + c.group + " " + c.hint).toLowerCase().includes(ql))
    : paletteCommands;
  paletteIndex = clamp(paletteIndex, 0, Math.max(0, filtered.length - 1));
  list.innerHTML = filtered
    .map(
      (c, i) => `
    <button type="button" class="palette-item${i === paletteIndex ? " is-active" : ""}" data-index="${i}">
      <span class="palette-group mono">${escapeHtml(c.group)}</span>
      <span class="palette-label">${escapeHtml(c.label)}</span>
      <span class="palette-hint mono">${escapeHtml(c.hint)}</span>
    </button>`
    )
    .join("");
  if (count) count.textContent = filtered.length + (filtered.length === 1 ? " result" : " results");
  list.dataset.len = String(filtered.length);
  qa(".palette-item", list).forEach((b) => {
    b.addEventListener("mouseenter", () => {
      paletteIndex = parseInt(b.dataset.index, 10);
      qa(".palette-item", list).forEach((x) => x.classList.toggle("is-active", x === b));
    });
    b.addEventListener("click", () => {
      const cmd = filtered[parseInt(b.dataset.index, 10)];
      closePalette();
      cmd && cmd.run();
    });
  });
}

function runPaletteActive() {
  const list = q("#palette-results");
  const ql = (q("#palette-input")?.value || "").trim().toLowerCase();
  const filtered = ql ? paletteCommands.filter((c) => (c.label + " " + c.group + " " + c.hint).toLowerCase().includes(ql)) : paletteCommands;
  const cmd = filtered[paletteIndex];
  if (cmd) {
    closePalette();
    cmd.run();
  }
}

// ------------------------------------------------------------------
// Audio
// ------------------------------------------------------------------
function updateAudioButton(state) {
  const b = q("#audio-toggle");
  const s = q("#audio-state");
  if (s) s.textContent = state ? "AUDIO ON" : "AUDIO OFF";
  if (b) b.setAttribute("aria-pressed", String(state));
  if (b) b.classList.toggle("is-on", state);
  const ds = q("#drawer-audio-state");
  if (ds) ds.textContent = state ? "ON" : "OFF";
  const db = q("#drawer-audio");
  if (db) {
    db.setAttribute("aria-pressed", String(state));
    db.classList.toggle("is-on", state);
  }
  return state;
}

// ------------------------------------------------------------------
// Global API + event delegation
// ------------------------------------------------------------------
function initGlobalEvents() {
  document.addEventListener("click", (e) => {
    const scrollTarget = e.target.closest("[data-scroll]");
    const configOpen = e.target.closest("[data-config-open]");
    const configClose = e.target.closest("[data-config-close]");
    const configNext = e.target.closest("[data-config-next]");
    const configBack = e.target.closest("[data-config-back]");
    const drawerClose = e.target.closest("[data-drawer-close]");
    const paletteClose = e.target.closest("[data-palette-close]");

    if (scrollTarget) {
      e.preventDefault();
      scrollToId(scrollTarget.getAttribute("data-scroll").slice(1));
      closeDrawer();
      return;
    }
    if (configOpen) {
      const path = configOpen.getAttribute("data-config-path");
      openConfigurator(path ? { path } : undefined);
      return;
    }
    if (configClose) return closeConfigurator();
    if (configNext) {
      if (cfg.step < 2) {
        setConfigStep(cfg.step + 1);
        Audio.haptic("tap");
      }
      return;
    }
    if (configBack) {
      if (cfg.step > 0) {
        setConfigStep(cfg.step - 1);
        Audio.haptic("tap");
      }
      return;
    }
    if (drawerClose) return closeDrawer();
    if (paletteClose) return closePalette();
  });

  q("#configurator-submit")?.addEventListener("click", () => {
    const email = q("#configurator-email");
    if (email && !email.value.trim()) {
      email.focus();
      return;
    }
    buildBrief();
    Audio.success();
    Audio.haptic("success");
  });
  q("#brief-copy")?.addEventListener("click", copyBrief);
  q("#brief-download")?.addEventListener("click", downloadBrief);
  q("#configurator-close")?.addEventListener("click", closeConfigurator);
  q("#cmd-k-btn")?.addEventListener("click", openPalette);
  q("#open-palette-2")?.addEventListener("click", openPalette);
  q("#dock-enter")?.addEventListener("click", openPalette);
  q("#audio-toggle")?.addEventListener("click", () => updateAudioButton(Audio.toggle()));
  q("#drawer-audio")?.addEventListener("click", () => updateAudioButton(Audio.toggle()));
  q("#palette-input")?.addEventListener("input", (e) => renderPalette(e.target.value));
  q("#palette-input")?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      paletteIndex++;
      renderPalette(q("#palette-input").value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      paletteIndex--;
      renderPalette(q("#palette-input").value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      runPaletteActive();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      q("#palette").classList.contains("is-open") ? closePalette() : openPalette();
    } else if (e.key === "Escape") {
      closePalette();
      closeConfigurator();
      closeDrawer();
    }
  });

  window.addEventListener("scroll", onScroll, { passive: true });
}

function closeDrawer() {
  const d = q("#mobile-drawer");
  if (d) {
    d.classList.remove("is-open");
    d.setAttribute("aria-hidden", "true");
    q("#nav-toggle")?.setAttribute("aria-expanded", "false");
  }
}

// ------------------------------------------------------------------
// Init
// ------------------------------------------------------------------
async function init() {
  buildScrollRail();
  initThemeObserver();
  initDrawer();
  renderLedgerFilters();
  renderLedger();
  renderFaq();
  renderConfigPaths();
  renderConfigModules();
  renderConfigSizes();
  renderConfigTimelines();
  setConfigStep(0);
  updateAudioButton(false);
  setActiveChapter("0.1", "spatial-dark");
  initGlobalEvents();

  topo = initTopology(document.getElementById("0.3"));
  window.TR4NSFORM_APP && (window.TR4NSFORM_APP.topo = topo);

  initReveals();
  initBlueprintCursor();

  // start leaders loop (idle when no machine)
  (function leadersLoop() {
    updateLeaders();
    updateScrollProgress();
    updateParallax();
    requestAnimationFrame(leadersLoop);
  })();

  await initMachineChapter();
  onScroll();
}

// Expose global API for topology / machine callbacks.
window.TR4NSFORM_APP = {
  openConfigurator,
  openPalette,
  toggleAudio: () => updateAudioButton(Audio.toggle()),
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
