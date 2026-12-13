/**
 * TR4NSFORM v2 — Chapter /0.3 Living Sovereign OS
 * ------------------------------------------------------------------
 * Interactive 6-node system topology with live animated signal beams
 * and data packets, a Node Inspector + "FEED TO YOUR AI" blueprint
 * installer simulation, and a multi-model cost-routing calculator.
 */

import Audio from "./audio.js?v=2.2";
import { TOPOLOGY_NODES, TOPOLOGY_CONNECTIONS, MANUALS } from "./data.js?v=2.2";

const VB_W = 1020;
const VB_H = 640;
const NODE_W = 190;
const NODE_H = 88;

function configure(path) {
  if (window.TR4NSFORM_APP && window.TR4NSFORM_APP.openConfigurator) {
    window.TR4NSFORM_APP.openConfigurator(path ? { path } : undefined);
  }
}

// ------------------------------------------------------------------
export function initTopology(root) {
  if (!root) return null;

  const svgEl = root.querySelector("#topology-svg");
  const nodeListEl = root.querySelector("#topology-node-list");
  const inspector = root.querySelector("#topology-inspector");
  const nodePanel = root.querySelector("#insp-panel-node");
  const consoleEl = root.querySelector("#sim-console");
  const manualListEl = root.querySelector("#sim-manual-list");
  const runBtn = root.querySelector("#sim-run");
  const reserveBtn = root.querySelector("#sim-reserve");
  const simModeBtn = root.querySelector("#mode-sim");
  const inspectModeBtn = root.querySelector("#mode-inspect");
  const calcSlider = root.querySelector("#cost-slider");
  const calcSpend = root.querySelector("#cost-spend");
  const calcMonthly = root.querySelector("#cost-monthly");
  const calcAnnual = root.querySelector("#cost-annual");

  const nodesById = {};
  const nodeEls = {};
  const connectionEls = {};
  const packets = [];
  let selectedNode = null;
  let simRunning = false;
  let simCancel = false;
  let currentManual = MANUALS[0];
  let mode = "inspect"; // inspect | sim

  // --- Build SVG ---------------------------------------------------
  function buildSvg() {
    const NS = "http://www.w3.org/2000/svg";
    svgEl.setAttribute("viewBox", `0 0 ${VB_W} ${VB_H}`);
    svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");

    // defs: dot grid pattern + glow
    const defs = el(NS, "defs");
    const pattern = el(NS, "pattern");
    pattern.setAttribute("id", "topo-grid");
    pattern.setAttribute("width", "34");
    pattern.setAttribute("height", "34");
    pattern.setAttribute("patternUnits", "userSpaceOnUse");
    const dot = el(NS, "circle");
    dot.setAttribute("cx", "1.5");
    dot.setAttribute("cy", "1.5");
    dot.setAttribute("r", "1");
    dot.setAttribute("fill", "rgba(120,140,170,0.18)");
    pattern.appendChild(dot);
    defs.appendChild(pattern);

    const glow = el(NS, "filter");
    glow.setAttribute("id", "topo-glow");
    glow.setAttribute("x", "-60%");
    glow.setAttribute("y", "-60%");
    glow.setAttribute("width", "220%");
    glow.setAttribute("height", "220%");
    const blur = el(NS, "feGaussianBlur");
    blur.setAttribute("stdDeviation", "2.4");
    blur.setAttribute("result", "b");
    glow.appendChild(blur);
    const merge = el(NS, "feMerge");
    const m1 = el(NS, "feMergeNode");
    m1.setAttribute("in", "b");
    const m2 = el(NS, "feMergeNode");
    m2.setAttribute("in", "SourceGraphic");
    merge.appendChild(m1);
    merge.appendChild(m2);
    glow.appendChild(merge);
    defs.appendChild(glow);
    svgEl.appendChild(defs);

    // background grid rect
    const bg = el(NS, "rect");
    bg.setAttribute("x", "0");
    bg.setAttribute("y", "0");
    bg.setAttribute("width", VB_W);
    bg.setAttribute("height", VB_H);
    bg.setAttribute("fill", "url(#topo-grid)");
    bg.setAttribute("class", "topo-bg");
    svgEl.appendChild(bg);

    // connections (two layers: static hairline + beam)
    TOPOLOGY_CONNECTIONS.forEach((conn) => {
      const g = el(NS, "g");
      g.setAttribute("class", "tconn");
      g.setAttribute("data-conn", conn.id);

      const pts = conn.points.map((p) => p.join(",")).join(" ");
      const hair = el(NS, "polyline");
      hair.setAttribute("points", pts);
      hair.setAttribute("class", "tconn-hair");
      g.appendChild(hair);

      const beam = el(NS, "polyline");
      beam.setAttribute("points", pts);
      beam.setAttribute("class", "tconn-beam");
      g.appendChild(beam);

      const pathLen = polylineLength(conn.points);

      // packets
      for (let k = 0; k < 3; k++) {
        const c = el(NS, "circle");
        c.setAttribute("r", "3");
        c.setAttribute("class", "tpacket");
        c.setAttribute("filter", "url(#topo-glow)");
        g.appendChild(c);
        packets.push({
          el: c,
          points: conn.points,
          len: pathLen,
          offset: (k / 3) * pathLen,
          speed: 26 + (k * 13),
          dir: k % 2 === 0 ? 1 : -1,
        });
      }

      svgEl.appendChild(g);
      connectionEls[conn.id] = g;
    });

    // nodes
    TOPOLOGY_NODES.forEach((n) => {
      nodesById[n.id] = n;
      const g = el(NS, "g");
      g.setAttribute("class", "tnode");
      g.setAttribute("data-node", n.id);
      g.setAttribute("transform", `translate(${n.x},${n.y})`);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", n.label);

      const box = el(NS, "rect");
      box.setAttribute("class", "tnode-box");
      box.setAttribute("width", NODE_W);
      box.setAttribute("height", NODE_H);
      box.setAttribute("rx", "2");
      g.appendChild(box);

      const accent = el(NS, "rect");
      accent.setAttribute("class", "tnode-accent");
      accent.setAttribute("width", "3");
      accent.setAttribute("height", NODE_H);
      accent.setAttribute("fill", n.accent);
      g.appendChild(accent);

      const label = el(NS, "text");
      label.setAttribute("class", "tnode-label");
      label.setAttribute("x", "16");
      label.setAttribute("y", "27");
      label.textContent = n.label;
      g.appendChild(label);

      const sub = el(NS, "text");
      sub.setAttribute("class", "tnode-sub");
      sub.setAttribute("x", "16");
      sub.setAttribute("y", "48");
      sub.textContent = n.sublabel;
      g.appendChild(sub);

      const dot = el(NS, "circle");
      dot.setAttribute("class", "tnode-dot");
      dot.setAttribute("cx", "16");
      dot.setAttribute("cy", "68");
      dot.setAttribute("r", "2.5");
      dot.setAttribute("fill", n.accent);
      g.appendChild(dot);

      const metric = el(NS, "text");
      metric.setAttribute("class", "tnode-metric");
      metric.setAttribute("x", "26");
      metric.setAttribute("y", "72");
      metric.textContent = `${n.metric.name} · ${n.metric.value}${n.metric.unit ? " " + n.metric.unit : ""}`;
      g.appendChild(metric);

      g.addEventListener("click", () => selectNode(n.id));
      g.addEventListener("mouseenter", () => Audio.detent());
      svgEl.appendChild(g);
      nodeEls[n.id] = g;
    });

    // node list (left, for the mobile/fallback keyboard nav)
    TOPOLOGY_NODES.forEach((n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tnode-chip";
      b.setAttribute("data-node", n.id);
      b.innerHTML = `<span class="tnode-chip-dot" style="background:${n.accent}"></span>${n.label}`;
      b.addEventListener("click", () => selectNode(n.id));
      nodeListEl.appendChild(b);
    });
  }

  function el(ns, tag) {
    return document.createElementNS(ns, tag);
  }

  function polylineLength(points) {
    let len = 0;
    for (let i = 1; i < points.length; i++) {
      len += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    }
    return len;
  }

  function pointAt(points, dist) {
    let remaining = dist;
    for (let i = 1; i < points.length; i++) {
      const seg = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
      if (remaining <= seg || i === points.length - 1) {
        const t = seg === 0 ? 0 : remaining / seg;
        return {
          x: points[i - 1][0] + (points[i][0] - points[i - 1][0]) * t,
          y: points[i - 1][1] + (points[i][1] - points[i - 1][1]) * t,
        };
      }
      remaining -= seg;
    }
    return { x: points[0][0], y: points[0][1] };
  }

  // --- Node selection & inspector ---------------------------------
  function selectNode(id) {
    selectedNode = id;
    Audio.click();
    Audio.haptic("tap");
    // highlight classes
    Object.keys(nodeEls).forEach((k) => {
      nodeEls[k].classList.toggle("is-selected", k === id);
      nodeEls[k].classList.toggle("is-connected", isConnectedTo(id, k));
    });
    Object.keys(connectionEls).forEach((cid) => {
      const conn = TOPOLOGY_CONNECTIONS.find((c) => c.id === cid);
      const active = conn && (conn.from === id || conn.to === id);
      connectionEls[cid].classList.toggle("is-active", active);
    });
    const chip = nodeListEl.querySelector(`[data-node="${id}"]`);
    if (chip) {
      nodeListEl.querySelectorAll(".tnode-chip").forEach((c) => c.classList.remove("is-selected"));
      chip.classList.add("is-selected");
    }
    renderInspector(id);
  }

  function isConnectedTo(a, b) {
    if (a === b) return true;
    return TOPOLOGY_CONNECTIONS.some((c) => (c.from === a && c.to === b) || (c.from === b && c.to === a));
  }

  function renderInspector(id) {
    const n = nodesById[id];
    if (!n) return;
    const stack = n.stack.map((s) => `<span class="insp-chip">${escapeHtml(s)}</span>`).join("");
    const security = n.security.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
    const specs = n.specs
      .map(([k, v]) => `<div class="insp-row"><span>${escapeHtml(k)}</span><span class="mono">${escapeHtml(v)}</span></div>`)
      .join("");

    nodePanel.innerHTML = `
      <div class="insp-head">
        <span class="insp-kicker mono">NODE INSPECTOR</span>
        <span class="insp-metric mono"><span class="live-dot" style="background:${n.accent}"></span>${escapeHtml(n.metric.name)} · ${escapeHtml(n.metric.value)}${escapeHtml(n.metric.unit ? " " + n.metric.unit : "")}</span>
      </div>
      <h3 class="insp-title">${escapeHtml(n.label)}</h3>
      <p class="insp-sub">${escapeHtml(n.sublabel)}</p>
      <div class="insp-label mono">ARCHITECTURAL STACK</div>
      <div class="insp-stack">${stack}</div>
      <div class="insp-label mono">SECURITY GUARANTEES</div>
      <ul class="insp-sec">${security}</ul>
      <div class="insp-label mono">SPECIFICATIONS</div>
      <div class="insp-specs">${specs}</div>
      <button type="button" class="btn btn-invert insp-cta" data-configure>CONFIGURE THIS LAYER <span class="arrow">-></span></button>
    `;
    const cta = nodePanel.querySelector("[data-configure]");
    cta.addEventListener("click", () => configure(configPathForNode(id)));
  }

  function configPathForNode(id) {
    const map = { workstation: "diy", router: "diy", vps: "guided", sentinel: "guided", swissfiat: "banking", platforms: "enterprise" };
    return map[id] || "enterprise";
  }

  // --- Blueprint simulator (Mode B) -------------------------------
  function buildManualList() {
    manualListEl.innerHTML = "";
    MANUALS.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sim-manual";
      b.setAttribute("data-manual", m.id);
      b.innerHTML = `<span class="mono">${m.index}</span><span class="sim-manual-title">${escapeHtml(m.title)}</span>`;
      b.addEventListener("click", () => {
        currentManual = m;
        manualListEl.querySelectorAll(".sim-manual").forEach((x) => x.classList.remove("is-selected"));
        b.classList.add("is-selected");
        Audio.click();
        resetConsole();
      });
      manualListEl.appendChild(b);
    });
    manualListEl.querySelector(".sim-manual").classList.add("is-selected");
    resetConsole();
  }

  function resetConsole() {
    consoleEl.innerHTML = `<div class="sim-line sim-dim mono">${escapeHtml(currentManual.agents.join(" / "))} — ready</div>`;
  }

  function selectManual(id) {
    const m = MANUALS.find((x) => x.id === id);
    if (!m) return;
    currentManual = m;
    manualListEl.querySelectorAll(".sim-manual").forEach((b) => {
      b.classList.toggle("is-selected", b.getAttribute("data-manual") === id);
    });
    resetConsole();
    setMode("sim");
    Audio.click();
  }

  function setNodeActive(id, on) {
    const g = nodeEls[id];
    if (g) g.classList.toggle("is-live", on);
  }

  function clearLights() {
    Object.keys(nodeEls).forEach((k) => {
      nodeEls[k].classList.remove("is-live");
      nodeEls[k].classList.remove("is-selected");
      nodeEls[k].classList.remove("is-connected");
    });
    Object.keys(connectionEls).forEach((k) => connectionEls[k].classList.remove("is-active"));
  }

  function appendConsole(text, cls) {
    const div = document.createElement("div");
    div.className = "sim-line " + (cls || "");
    div.textContent = text;
    consoleEl.appendChild(div);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  function appendPromptLine(text) {
    const div = document.createElement("div");
    div.className = "sim-line sim-prompt mono";
    div.textContent = text || " ";
    consoleEl.appendChild(div);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function runSimulation() {
    if (simRunning) return;
    simRunning = true;
    simCancel = false;
    runBtn.disabled = true;
    reserveBtn.classList.remove("is-ready");
    clearLights();
    consoleEl.innerHTML = "";
    setMode("sim");

    const m = currentManual;
    const seq = m.nodeSequence;
    appendConsole(`>> FEED TO YOUR AI — ${m.title}`, "sim-head");

    // stream prompt lines + light nodes
    const promptLines = m.prompt.split("\n");
    const nodeStep = promptLines.length / seq.length;
    for (let i = 0; i < promptLines.length; i++) {
      if (simCancel) break;
      const line = promptLines[i];
      const nodeIdx = Math.min(Math.floor(i / Math.max(nodeStep, 1)), seq.length - 1);
      if (i === 0 || nodeIdx !== Math.min(Math.floor((i - 1) / Math.max(nodeStep, 1)), seq.length - 1)) {
        setNodeActive(seq[nodeIdx], true);
        const node = nodesById[seq[nodeIdx]];
        appendConsole(`>> ${node.label} ONLINE`, "sim-milestone");
        Audio.tick();
      }
      if (line.trim()) appendPromptLine(line);
      await wait(42);
    }

    if (!simCancel) {
      appendConsole("VERIFICATION COMPLETE — system live", "sim-success");
      reserveBtn.classList.add("is-ready");
      Audio.success();
      Audio.haptic("success");
    }
    simRunning = false;
    runBtn.disabled = false;
  }

  function setMode(m) {
    mode = m;
    const panel = inspector;
    panel.setAttribute("data-mode", m);
    simModeBtn.classList.toggle("is-active", m === "sim");
    inspectModeBtn.classList.toggle("is-active", m === "inspect");
  }

  // --- Cost calculator --------------------------------------------
  function initCalculator() {
    const SAVINGS = 0.72;
    let cur = { spend: 0, monthly: 0, annual: 0 };
    let target = { spend: 0, monthly: 0, annual: 0 };
    let raf = null;
    let hasAnimated = false;
    let lastHapticValue = parseInt(calcSlider.value, 10);

    function fmt(n) {
      return "$" + Math.round(n).toLocaleString("en-US");
    }

    function tickTween() {
      cur.spend += (target.spend - cur.spend) * 0.16;
      cur.monthly += (target.monthly - cur.monthly) * 0.16;
      cur.annual += (target.annual - cur.annual) * 0.16;
      const done =
        Math.abs(target.spend - cur.spend) < 1 &&
        Math.abs(target.monthly - cur.monthly) < 1 &&
        Math.abs(target.annual - cur.annual) < 1;
      if (done) {
        cur = { ...target };
      }
      calcSpend.textContent = fmt(cur.spend) + "/mo";
      calcMonthly.textContent = fmt(cur.monthly);
      calcAnnual.textContent = fmt(cur.annual);
      if (!done) {
        raf = requestAnimationFrame(tickTween);
      } else {
        raf = null;
      }
    }

    function setTarget(v) {
      target.spend = v;
      target.monthly = Math.round(v * SAVINGS);
      target.annual = target.monthly * 12;
      if (!raf) raf = requestAnimationFrame(tickTween);
    }

    calcSlider.addEventListener("input", () => {
      const v = parseInt(calcSlider.value, 10);
      setTarget(v);
      Audio.detent();
      if (Math.abs(v - lastHapticValue) >= 500) {
        lastHapticValue = v;
        Audio.haptic("tick");
      }
    });

    // Count up from $0 the first time the strip scrolls into view.
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && !hasAnimated) {
              hasAnimated = true;
              setTarget(parseInt(calcSlider.value, 10));
            }
          });
        },
        { threshold: 0.25 }
      );
      io.observe(calcSlider.closest(".calc-strip") || calcSlider);
    } else {
      setTarget(parseInt(calcSlider.value, 10));
    }
  }

  // --- Animation loop ---------------------------------------------
  let lastT = performance.now();
  let running = true;
  function setRunning(v) {
    if (v === running) return;
    running = v;
    if (running) {
      lastT = performance.now();
      requestAnimationFrame(animate);
    }
    if (root) root.classList.toggle("is-paused", !running);
  }
  function animate(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    packets.forEach((p) => {
      let d = p.offset + now / 1000 * p.speed * p.dir;
      d = ((d % p.len) + p.len) % p.len;
      const pt = pointAt(p.points, d);
      p.el.setAttribute("cx", pt.x);
      p.el.setAttribute("cy", pt.y);
    });
    if (running) requestAnimationFrame(animate);
  }

  // Pause the packet loop + beam CSS animation when /0.3 is off-screen.
  let inView = true;
  let tabVisible = !document.hidden;
  function updateRunState() {
    setRunning(inView && tabVisible);
  }
  if ("IntersectionObserver" in window && root) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (inView = e.isIntersecting));
        updateRunState();
      },
      { threshold: 0 }
    );
    io.observe(root);
  }
  function onVisibility() {
    tabVisible = !document.hidden;
    updateRunState();
  }
  document.addEventListener("visibilitychange", onVisibility);

  // --- Wire events ------------------------------------------------
  inspectModeBtn.addEventListener("click", () => {
    setMode("inspect");
    Audio.click();
    Audio.haptic("tap");
  });
  simModeBtn.addEventListener("click", () => {
    setMode("sim");
    Audio.click();
    Audio.haptic("tap");
  });
  runBtn.addEventListener("click", () => {
    if (simRunning) {
      simCancel = true;
    } else {
      Audio.haptic("snap");
      runSimulation();
    }
  });
  reserveBtn.addEventListener("click", () => configure("diy"));

  // --- Init -------------------------------------------------------
  buildSvg();
  buildManualList();
  initCalculator();
  selectNode("workstation");
  setMode("inspect");
  requestAnimationFrame(animate);

  return {
    selectNode,
    runSimulation,
    setMode,
    selectManual,
    isPaused: () => !running,
  };
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

export default initTopology;
