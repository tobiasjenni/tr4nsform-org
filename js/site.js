(function () {
  "use strict";

  // Integration hooks: set these when a webhook or booking link exists.
  var CONFIG = {
    email: "tobias@tr4nsform.me",
    webhookUrl: "",
    savingRate: 0.72,
  };
  window.TR4NSFORM_CONFIG = CONFIG;

  var PATHS = {
    diy: {
      label: "DIY Blueprint",
      focus: ["Sovereign AI Workstation", "Always-On Cloud & VPS", "Private Brain & Sentinel", "AI Growth & CRM"],
    },
    guided: {
      label: "Guided Setup",
      focus: ["Sovereign AI Workstation", "Always-On Cloud & VPS", "Private Brain & Sentinel", "AI Growth & CRM"],
    },
    enterprise: {
      label: "Enterprise Transformation",
      focus: ["Custom AI Agents", "Cloud Infrastructure", "Digital Platforms", "Financial Rails"],
    },
    banking: {
      label: "Swiss Banking & Fintech",
      focus: ["Multi-Currency IBANs", "Global FX & Treasury", "Corporate Cards", "API Tenant & White-Label", "AML/CFT Governance"],
    },
    personal: {
      label: "Personal Systems",
      focus: ["Executive Decision & Team Systems", "Zero-Knowledge Personal AI", "Personal Sovereign AI Workstation"],
    },
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;
  if (!reduceMotion && hasIO) {
    document.documentElement.classList.add("has-motion");
  }
  var motionOn = document.documentElement.classList.contains("has-motion");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Header
  var header = $("#site-header");
  var nav = $("#site-nav");
  var navToggle = $("#nav-toggle");
  var navScrim = $("#nav-scrim");
  var progress = $("#scroll-progress");

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "Close" : "Menu";
    if (navScrim) navScrim.classList.toggle("is-open", open);
  }

  navToggle.addEventListener("click", function () {
    setNav(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setNav(false);
  });
  if (navScrim) {
    navScrim.addEventListener("click", function () { setNav(false); });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setNav(false);
      navToggle.focus();
    }
  });

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll progress rail + subtle plate parallax (single rAF loop, GPU-composited)
  var parallaxEls = $$("[data-parallax]");
  var fxTicking = false;
  function updateScrollFx() {
    var doc = document.documentElement;
    var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    var y = Math.max(0, window.scrollY);
    if (progress) {
      progress.style.transform = "scaleX(" + Math.min(1, y / maxScroll) + ")";
    }
    if (finePointer && motionOn && parallaxEls.length) {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.05;
        var img = el.querySelector("img");
        if (!img) return;
        var rect = el.getBoundingClientRect();
        var center = rect.top + rect.height / 2 - vh / 2;
        var shift = -center * speed;
        shift = Math.max(-18, Math.min(18, shift));
        img.style.setProperty("--parallax-y", shift.toFixed(2) + "px");
      });
    }
    fxTicking = false;
  }
  function requestScrollFx() {
    if (!fxTicking) {
      fxTicking = true;
      window.requestAnimationFrame(updateScrollFx);
    }
  }
  window.addEventListener("scroll", requestScrollFx, { passive: true });
  window.addEventListener("resize", requestScrollFx, { passive: true });
  requestScrollFx();

  // Mark the section currently in view in the navigation
  var navLinks = $$('a[href^="#"]:not(.nav-cta)', nav);
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    $$("main section[id]").forEach(function (section) { spy.observe(section); });
  }

  // Reveal-on-scroll
  var revealEls = $$("[data-reveal]");
  function showReveal(el) { el.classList.add("is-visible"); }
  if (motionOn) {
    $$("[data-stagger]").forEach(function (group) {
      $$("[data-reveal]", group).forEach(function (item, i) {
        item.style.setProperty("--reveal-i", i);
      });
    });
    var revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            showReveal(entry.target);
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );
    revealEls.forEach(function (el) { revealIO.observe(el); });
    // Safety net: anything already in/above the viewport is revealed immediately,
    // and nothing can ever remain invisible.
    function safetyCheck() {
      revealEls.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) showReveal(el);
      });
    }
    window.addEventListener("scroll", safetyCheck, { passive: true });
    window.addEventListener("resize", safetyCheck, { passive: true });
    safetyCheck();
  } else {
    revealEls.forEach(showReveal);
  }

  // Kinetic proof counters (easeOutExpo, tabular numerals, exact final string)
  var counters = $$(".stats dt, .highlights dt");
  function animateCounter(el) {
    var original = el.textContent;
    var re = /(\d[\d,]*(?:\.\d+)?)/g;
    var matches = [];
    var m;
    while ((m = re.exec(original)) !== null) {
      matches.push({ value: parseFloat(m[1].replace(/,/g, "")), index: m.index, length: m[1].length });
    }
    if (!matches.length) return;
    var start = null;
    var duration = 1050;
    function frame(ts) {
      if (start === null) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      if (t < 1) {
        var eased = 1 - Math.pow(2, -10 * t);
        var text = original;
        for (var i = matches.length - 1; i >= 0; i--) {
          var mm = matches[i];
          var formatted = Math.round(mm.value * eased).toLocaleString("en-US");
          text = text.slice(0, mm.index) + formatted + text.slice(mm.index + mm.length);
        }
        el.textContent = text;
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = original;
      }
    }
    window.requestAnimationFrame(frame);
  }
  if (motionOn && counters.length) {
    var counterIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (c) { counterIO.observe(c); });
  }

  // Live 5-layer stack signal
  var stackItems = $$(".stack-list li");
  var stackActive = 0;
  var stackTimer = null;
  function setStackActive(i) {
    stackItems.forEach(function (li, idx) { li.classList.toggle("is-active", idx === i); });
  }
  function startStackCycle() {
    if (stackTimer) clearInterval(stackTimer);
    stackTimer = null;
    if (!motionOn || stackItems.length < 2) return;
    stackTimer = window.setInterval(function () {
      stackActive = (stackActive + 1) % stackItems.length;
      setStackActive(stackActive);
    }, 2600);
  }
  function pauseStack() {
    if (stackTimer) { clearInterval(stackTimer); stackTimer = null; }
  }
  stackItems.forEach(function (li, i) {
    var target = $(".stack-link", li) || li;
    target.addEventListener("mouseenter", function () { pauseStack(); setStackActive(i); });
    target.addEventListener("mouseleave", startStackCycle);
    target.addEventListener("focus", function () { pauseStack(); setStackActive(i); });
    target.addEventListener("blur", startStackCycle);
  });
  if (stackItems.length) setStackActive(0);
  startStackCycle();

  // Routing conduit tier hover
  function highlightTier(tier, on) {
    $$(".routing li").forEach(function (li) {
      if (li.getAttribute("data-tier") === tier) li.classList.toggle("is-lit", on);
    });
    $$(".rd-tier").forEach(function (g) {
      if (g.getAttribute("data-tier") === tier) g.classList.toggle("is-lit", on);
    });
  }
  $$(".routing li").forEach(function (li) {
    var tier = li.getAttribute("data-tier");
    li.addEventListener("mouseenter", function () { highlightTier(tier, true); });
    li.addEventListener("mouseleave", function () { highlightTier(tier, false); });
    li.addEventListener("focus", function () { highlightTier(tier, true); });
    li.addEventListener("blur", function () { highlightTier(tier, false); });
  });

  // Building-block tabs (with entering animation)
  var tabs = $$('#explorer [role="tab"]');
  var panels = $$(".panel");
  function selectTab(tab, focus) {
    tabs.forEach(function (item) {
      var active = item === tab;
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
    });
    var panel = document.getElementById(tab.getAttribute("aria-controls"));
    if (panel && motionOn) {
      panels.forEach(function (p) { p.classList.remove("is-entering"); });
      void panel.offsetWidth;
      panel.classList.add("is-entering");
    }
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === "Home") next = tabs[0];
      if (event.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        selectTab(next, true);
      }
    });
  });
  if (tabs.length) selectTab(tabs[0], false);

  // v6 — stack links jump to a specific building-block tab
  $$("[data-select-tab]").forEach(function (link) {
    link.addEventListener("click", function () {
      var tab = document.getElementById(link.dataset.selectTab);
      if (tab && tabs.indexOf(tab) !== -1) selectTab(tab, false);
    });
  });

  // v6 — copy blueprint preview from each panel
  $$(".bp-copy").forEach(function (button) {
    var panel = button.closest(".panel");
    var body = panel ? $(".blueprint-body", panel) : null;
    var resetTimer = null;
    function markCopied() {
      button.textContent = "Copied";
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () { button.textContent = "Copy preview"; }, 2000);
    }
    button.addEventListener("click", function () {
      if (!body) return;
      var text = body.innerText.replace(/\n{3,}/g, "\n\n").trim();
      var fallback = function () {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { if (document.execCommand("copy")) markCopied(); } catch (e) {}
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied, fallback);
      } else {
        fallback();
      }
    });
  });

  // Savings calculator with tweened numbers
  var range = $("#calc-range");
  var calcCta = $("#calc-cta");
  var money = function (value) { return "$" + Math.round(value).toLocaleString("en-US"); };
  var calcEls = {
    spend: $("#calc-spend"),
    monthly: $("#calc-monthly"),
    annual: $("#calc-annual"),
    after: $("#calc-after"),
  };
  var calcKeys = ["spend", "monthly", "annual", "after"];
  var calcState = { spend: 5000, monthly: 3600, annual: 43200, after: 1400 };
  var calcTarget = { spend: 5000, monthly: 3600, annual: 43200, after: 1400 };
  var calcAnim = null;
  var calcStart = null;

  function setCalcTargets() {
    var spend = Number(range.value);
    var monthly = spend * CONFIG.savingRate;
    calcTarget.spend = spend;
    calcTarget.monthly = monthly;
    calcTarget.annual = monthly * 12;
    calcTarget.after = spend - monthly;
    if (calcCta) calcCta.textContent = "Capture this " + money(calcTarget.annual) + "/yr saving →";
    var min = Number(range.min) || 0;
    var max = Number(range.max) || 100;
    var pct = max > min ? ((spend - min) / (max - min)) * 100 : 0;
    range.style.setProperty("--pct", pct.toFixed(2) + "%");
  }

  function applyCalc(final) {
    calcKeys.forEach(function (k) {
      calcEls[k].textContent = money(final ? calcTarget[k] : calcState[k]);
    });
  }

  function tweenFrame(ts) {
    if (calcStart === null) calcStart = ts;
    var t = Math.min(1, (ts - calcStart) / 380);
    var eased = 1 - Math.pow(1 - t, 3);
    calcKeys.forEach(function (k) {
      calcEls[k].textContent = money(calcState[k] + (calcTarget[k] - calcState[k]) * eased);
    });
    if (t < 1) {
      calcAnim = window.requestAnimationFrame(tweenFrame);
    } else {
      calcKeys.forEach(function (k) { calcState[k] = calcTarget[k]; });
      applyCalc(true);
      calcAnim = null;
    }
  }

  function startCalcTween() {
    if (calcAnim) window.cancelAnimationFrame(calcAnim);
    calcStart = null;
    calcAnim = window.requestAnimationFrame(tweenFrame);
  }

  range.addEventListener("input", function () {
    setCalcTargets();
    if (motionOn) startCalcTween();
    else {
      calcKeys.forEach(function (k) { calcState[k] = calcTarget[k]; });
      applyCalc(true);
    }
  });
  setCalcTargets();
  calcKeys.forEach(function (k) { calcState[k] = calcTarget[k]; });
  applyCalc(true);

  if (calcCta) {
    calcCta.addEventListener("click", function () {
      var path = calcTarget.spend >= 10000 ? "enterprise" : "guided";
      var input = $('input[name="path"][value="' + path + '"]', form);
      if (input) {
        input.checked = true;
        renderFocus(path === "enterprise" ? "Custom AI Agents" : "Sovereign AI Workstation");
      }
      setAutoContext(
        "Estimated current AI spend: " + money(calcTarget.spend) + "/mo (~" + money(calcTarget.annual) + "/yr projected routing saving)."
      );
    });
  }

  // v6 — "Start where you are" quick-finder in How to start
  var finderPills = $$(".finder-pill");
  var pathCards = $$("[data-path-card]");
  finderPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var rec = pill.dataset.recommend;
      finderPills.forEach(function (item) {
        var active = item === pill;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      if (rec === "banking") {
        var banking = $("#banking");
        if (banking) banking.scrollIntoView({ behavior: motionOn ? "smooth" : "auto", block: "start" });
        return;
      }
      pathCards.forEach(function (card) {
        card.classList.toggle("is-recommended", card.dataset.pathCard === rec);
      });
    });
  });

  // Live-industries filter (with staggered entrance)
  var filters = $$("#work-filters .filter");
  var systems = $$("#systems .sys");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var group = button.dataset.filter;
      filters.forEach(function (item) {
        var active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      var visibleIndex = 0;
      systems.forEach(function (system) {
        var show = group === "all" || system.dataset.group === group;
        system.hidden = !show;
        system.classList.remove("is-filtered-in");
        if (show && motionOn) {
          system.style.setProperty("--filter-i", visibleIndex);
          void system.offsetWidth;
          system.classList.add("is-filtered-in");
          visibleIndex++;
        }
      });
    });
  });

  // Animated accordions (details in #industries and #faq)
  function smoothDetails(details) {
    var summary = details.querySelector("summary");
    if (!summary) return;
    summary.addEventListener("click", function (event) {
      event.preventDefault();
      if (!motionOn) { details.open = !details.open; return; }
      details.style.overflow = "hidden";
      if (details._anim) details._anim.cancel();
      var collapsed = summary.offsetHeight;
      if (details.open) {
        var startH = details.offsetHeight;
        details.style.height = startH + "px";
        var anim = details.animate(
          [{ height: startH + "px" }, { height: collapsed + "px" }],
          { duration: 320, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
        );
        details._anim = anim;
        anim.onfinish = function () {
          details.open = false;
          details.style.height = "";
          details.style.overflow = "";
          details._anim = null;
        };
        anim.oncancel = function () {
          details.style.height = "";
          details.style.overflow = "";
          details._anim = null;
        };
      } else {
        details.open = true;
        var targetH = details.offsetHeight;
        details.style.height = collapsed + "px";
        void details.offsetHeight;
        var anim2 = details.animate(
          [{ height: collapsed + "px" }, { height: targetH + "px" }],
          { duration: 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
        details._anim = anim2;
        anim2.onfinish = function () {
          details.style.height = "";
          details.style.overflow = "";
          details._anim = null;
        };
        anim2.oncancel = function () {
          details.style.height = "";
          details.style.overflow = "";
          details._anim = null;
        };
      }
    });
  }
  $$("#systems .sys, .faq-list details").forEach(smoothDetails);

  // Cursor-tracking sheen (fine pointer only, throttled, one element per frame)
  if (finePointer && motionOn) {
    var sheenTicking = false;
    document.addEventListener("pointermove", function (event) {
      if (sheenTicking) return;
      sheenTicking = true;
      var target = event.target && event.target.closest
        ? event.target.closest(".stack, .panel, .path, .partner, .duo article, .guards li, .savings")
        : null;
      window.requestAnimationFrame(function () {
        sheenTicking = false;
        if (!target) return;
        var rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        target.style.setProperty("--my", (event.clientY - rect.top) + "px");
      });
    }, { passive: true });

    // Magnetic pull on primary CTAs
    $$(".btn-primary, .btn-light").forEach(function (btn) {
      btn.addEventListener("pointermove", function (event) {
        var rect = btn.getBoundingClientRect();
        var dx = event.clientX - (rect.left + rect.width / 2);
        var dy = event.clientY - (rect.top + rect.height / 2);
        var tx = Math.max(-4, Math.min(4, dx * 0.12));
        var ty = Math.max(-4, Math.min(4, dy * 0.12));
        btn.style.transform = "translate(" + tx.toFixed(2) + "px, " + ty.toFixed(2) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });

    // Gentle 3D micro-tilt on the hero stack card
    [".stack"].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      el.addEventListener("pointermove", function (event) {
        var rect = el.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform =
          "perspective(1000px) rotateX(" + (-py * 2.0).toFixed(2) + "deg) rotateY(" + (px * 2.0).toFixed(2) + "deg)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  // Multi-layer depth parallax & real-time WebGL living water (v5)
  (function initLivingPlates() {
    var plates = $$(".plate-depth");
    if (!motionOn || !plates.length) return;

    function createWaterRenderer(canvas, bgImg, maskImg, opts) {
      var gl = null;
      try {
        gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false })
          || canvas.getContext("experimental-webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
      } catch (e) { gl = null; }

      if (gl) {
        var vsSrc = [
          "attribute vec2 a_pos;",
          "varying vec2 v_uv;",
          "void main() {",
          "  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);",
          "  gl_Position = vec4(a_pos, 0.0, 1.0);",
          "}"
        ].join("\n");

        var fsSrc = [
          "precision mediump float;",
          "uniform sampler2D u_bg;",
          "uniform sampler2D u_mask;",
          "uniform float u_time;",
          "uniform float u_amp;",
          "uniform float u_glint;",
          "varying vec2 v_uv;",
          "void main() {",
          "  float m = texture2D(u_mask, v_uv).r;",
          "  if (m < 0.02) { gl_FragColor = vec4(0.0); return; }",
          "  float depth = smoothstep(0.36, 0.98, v_uv.y);",
          "  float py = pow(max(0.002, (v_uv.y - 0.34) / 0.66), 0.62);",
          "  float t = u_time;",
          "  float p1 = v_uv.x * 24.0 + py * 48.0 - t * 1.40;",
          "  float p2 = v_uv.x * -17.0 + py * 78.0 - t * 1.85 + 1.6;",
          "  float p3 = v_uv.x * 38.0 + py * 116.0 + t * 1.10 + 3.1;",
          "  float wave = sin(p1) * 0.50 + sin(p2) * 0.32 + cos(p3) * 0.18;",
          "  float slope = cos(p1) * 0.55 + cos(p2) * 0.45;",
          "  vec2 offset = vec2(",
          "    wave * u_amp * (0.45 + 0.90 * depth),",
          "    slope * u_amp * 0.44 * (0.35 + 0.80 * depth)",
          "  ) * m;",
          "  vec2 suv = clamp(v_uv + offset, vec2(0.002), vec2(0.998));",
          "  float sm = texture2D(u_mask, suv).r;",
          "  vec2 fuv = clamp(v_uv + offset * sm, vec2(0.002), vec2(0.998));",
          "  vec3 col = texture2D(u_bg, fuv).rgb;",
          "  float luma = dot(col, vec3(0.299, 0.587, 0.114));",
          "  float glint = pow(max(0.0, slope), 3.0) * smoothstep(0.30, 0.82, luma) * u_glint * (0.45 + 0.55 * depth);",
          "  col += vec3(1.0, 0.96, 0.86) * glint * m;",
          "  gl_FragColor = vec4(col, smoothstep(0.03, 0.25, m));",
          "}"
        ].join("\n");

        function compile(type, src) {
          var s = gl.createShader(type);
          gl.shaderSource(s, src);
          gl.compileShader(s);
          return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
        }
        var vs = compile(gl.VERTEX_SHADER, vsSrc);
        var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
        if (vs && fs) {
          var prog = gl.createProgram();
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.useProgram(prog);
            var buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            var loc = gl.getAttribLocation(prog, "a_pos");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

            function makeTex(unit, img) {
              var tex = gl.createTexture();
              gl.activeTexture(gl.TEXTURE0 + unit);
              gl.bindTexture(gl.TEXTURE_2D, tex);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
              return tex;
            }
            makeTex(0, bgImg);
            makeTex(1, maskImg);
            gl.uniform1i(gl.getUniformLocation(prog, "u_bg"), 0);
            gl.uniform1i(gl.getUniformLocation(prog, "u_mask"), 1);
            gl.uniform1f(gl.getUniformLocation(prog, "u_amp"), opts.amp);
            gl.uniform1f(gl.getUniformLocation(prog, "u_glint"), opts.glint);
            var uTime = gl.getUniformLocation(prog, "u_time");
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);

            return function renderGL(t) {
              gl.clear(gl.COLOR_BUFFER_BIT);
              gl.uniform1f(uTime, t * opts.speed);
              gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            };
          }
        }
      }

      // Lightweight 2D Canvas ripple fallback if WebGL is unavailable
      var ctx = canvas.getContext("2d");
      if (!ctx) return null;
      var w = canvas.width;
      var h = canvas.height;
      var off = document.createElement("canvas");
      off.width = w; off.height = h;
      var octx = off.getContext("2d");
      octx.drawImage(maskImg, 0, 0, w, h);
      var mData = octx.getImageData(0, 0, w, h);
      var md = mData.data;
      var minY = h, maxY = 0;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var idx = (y * w + x) * 4;
          var lum = md[idx];
          md[idx] = 255; md[idx + 1] = 255; md[idx + 2] = 255; md[idx + 3] = lum;
          if (lum > 18) { if (y < minY) minY = y; if (y > maxY) maxY = y; }
        }
      }
      octx.putImageData(mData, 0, 0);
      var buf2d = document.createElement("canvas");
      buf2d.width = w; buf2d.height = h;
      var bctx = buf2d.getContext("2d");
      var scaleX = bgImg.naturalWidth / w;
      var scaleY = bgImg.naturalHeight / h;
      return function render2D(t) {
        var tt = t * opts.speed;
        bctx.clearRect(0, 0, w, h);
        for (var row = minY; row <= maxY; row += 2) {
          var d = (row - minY) / Math.max(1, maxY - minY);
          var dx = (Math.sin(row * 0.14 - tt * 1.9) * 0.65 + Math.sin(row * 0.27 + tt * 1.3) * 0.35) * (1.2 + 3.2 * d);
          bctx.drawImage(bgImg, 0, row * scaleY, bgImg.naturalWidth, 2.5 * scaleY, dx, row, w, 2.5);
        }
        bctx.globalCompositeOperation = "destination-in";
        bctx.drawImage(off, 0, 0);
        bctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(buf2d, 0, 0);
      };
    }

    var scenes = plates.map(function (el, idx) {
      var bgPlane = $(".depth-bg-plane", el);
      var fgPlane = $(".depth-fg-plane", el);
      var waterCanvas = $(".depth-water", el);
      var scene = {
        el: el,
        bgPlane: bgPlane,
        fgPlane: fgPlane,
        scrollAmp: parseFloat(el.getAttribute("data-depth-scroll")) || 14,
        tiltAmp: parseFloat(el.getAttribute("data-depth-tilt")) || 12,
        phase: idx * 1.9,
        visible: false,
        tx: 0, ty: 0,
        cx: 0, cy: 0,
        waterCanvas: waterCanvas,
        waterLoaded: false,
        renderWater: null,
        waterBgUrl: el.getAttribute("data-water-bg"),
        waterMaskUrl: el.getAttribute("data-water-mask"),
        waterOpts: {
          amp: parseFloat(el.getAttribute("data-water-amp")) || 0.0038,
          speed: parseFloat(el.getAttribute("data-water-speed")) || 0.78,
          glint: parseFloat(el.getAttribute("data-water-glint")) || 0.06,
        },
      };

      if (finePointer) {
        el.addEventListener("pointermove", function (event) {
          var rect = el.getBoundingClientRect();
          scene.tx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          scene.ty = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        }, { passive: true });
        el.addEventListener("pointerleave", function () {
          scene.tx = 0;
          scene.ty = 0;
        });
      }
      return scene;
    });

    function loadWater(scene) {
      if (!scene.waterCanvas || !scene.waterBgUrl || !scene.waterMaskUrl || scene.waterLoaded) return;
      scene.waterLoaded = true;
      var bgImg = new Image();
      var maskImg = new Image();
      var loaded = 0;
      function ready() {
        loaded++;
        if (loaded < 2) return;
        scene.renderWater = createWaterRenderer(scene.waterCanvas, bgImg, maskImg, scene.waterOpts);
        if (scene.renderWater) {
          scene.renderWater(0);
          scene.waterCanvas.classList.add("is-live");
        }
      }
      bgImg.decoding = "async";
      maskImg.decoding = "async";
      bgImg.onload = ready;
      maskImg.onload = ready;
      bgImg.src = scene.waterBgUrl;
      maskImg.src = scene.waterMaskUrl;
    }

    var activeCount = 0;
    var rafId = null;

    function tick(ts) {
      rafId = null;
      if (document.hidden || activeCount === 0) return;
      var t = ts * 0.001;
      var vh = window.innerHeight || 800;

      for (var i = 0; i < scenes.length; i++) {
        var s = scenes[i];
        if (!s.visible) continue;

        // Smooth inertial pointer tracking
        s.cx += (s.tx - s.cx) * 0.085;
        s.cy += (s.ty - s.cy) * 0.085;

        var rect = s.el.getBoundingClientRect();
        var progress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.65)));
        var maxX = Math.min(20, rect.width * 0.022);
        var maxY = Math.min(20, rect.height * 0.022);

        // Gentle continuous Swiss breath so foreground/background depth lives even at rest
        var breathX = Math.sin(t * 0.42 + s.phase) * 2.4;
        var breathY = Math.cos(t * 0.34 + s.phase) * 1.4;

        var bgX = Math.max(-maxX, Math.min(maxX, -s.cx * s.tiltAmp * 0.48 - breathX * 0.45));
        var bgY = Math.max(-maxY, Math.min(maxY, -progress * s.scrollAmp * 0.42 - s.cy * s.tiltAmp * 0.38 - breathY * 0.4));
        var fgX = Math.max(-maxX, Math.min(maxX, s.cx * s.tiltAmp * 0.62 + breathX * 0.55));
        var fgY = Math.max(-maxY, Math.min(maxY, progress * s.scrollAmp * 0.58 + s.cy * s.tiltAmp * 0.48 + breathY * 0.55));

        if (s.bgPlane) {
          s.bgPlane.style.setProperty("--bg-x", bgX.toFixed(2) + "px");
          s.bgPlane.style.setProperty("--bg-y", bgY.toFixed(2) + "px");
        }
        if (s.fgPlane) {
          s.fgPlane.style.setProperty("--fg-x", fgX.toFixed(2) + "px");
          s.fgPlane.style.setProperty("--fg-y", fgY.toFixed(2) + "px");
        }
        if (s.renderWater) {
          s.renderWater(t);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }

    function ensureLoop() {
      if (!rafId && activeCount > 0 && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    var depthIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var s = scenes.find(function (item) { return item.el === entry.target; });
          if (!s) return;
          if (entry.isIntersecting && !s.visible) {
            s.visible = true;
            activeCount++;
            loadWater(s);
          } else if (!entry.isIntersecting && s.visible) {
            s.visible = false;
            activeCount = Math.max(0, activeCount - 1);
          }
        });
        ensureLoop();
      },
      { rootMargin: "220px 0px 220px 0px", threshold: 0.01 }
    );

    scenes.forEach(function (s) { depthIO.observe(s.el); });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) ensureLoop();
    });
  })();

  // Brief form
  var form = $("#brief-form");
  var focusGroup = $("#focus-group");
  var focusChips = $("#focus-chips");
  var errorBox = $("#form-error");
  var result = $("#brief-result");
  var briefText = $("#brief-text");
  var copyButton = $("#brief-copy");
  var gmailLink = $("#brief-gmail");
  var mailtoLink = $("#brief-mailto");
  var notesField = $("#f-notes");
  var autoContext = "";

  // v6 — auto-context line in Notes (replaces only the previous auto line, keeps manual text)
  function setAutoContext(line) {
    if (!notesField) return;
    var current = notesField.value;
    if (autoContext && current.indexOf(autoContext) !== -1) {
      var idx = current.indexOf(autoContext);
      var start = idx;
      var end = idx + autoContext.length;
      if (current.charAt(end) === "\n") end++;
      else if (start > 0 && current.charAt(start - 1) === "\n") start--;
      current = current.slice(0, start) + current.slice(end);
    }
    autoContext = line || "";
    if (line) notesField.value = line + (current ? "\n" + current : "");
    else notesField.value = current;
  }

  function currentPath() {
    var checked = $('input[name="path"]:checked', form);
    return checked ? checked.value : "guided";
  }

  function renderFocus(preselect) {
    var options = PATHS[currentPath()].focus;
    focusChips.textContent = "";
    options.forEach(function (option) {
      var label = document.createElement("label");
      label.className = "chip";
      var input = document.createElement("input");
      input.type = "checkbox";
      input.name = "focus";
      input.value = option;
      input.checked = option === preselect;
      var text = document.createElement("span");
      text.textContent = option;
      label.appendChild(input);
      label.appendChild(text);
      focusChips.appendChild(label);
    });
    focusGroup.hidden = options.length === 0;
  }

  $$('input[name="path"]', form).forEach(function (input) {
    input.addEventListener("change", function () { renderFocus(); });
  });
  renderFocus();

  // Any link carrying data-path preselects the matching option in the form.
  $$("a[data-path]").forEach(function (link) {
    link.addEventListener("click", function () {
      var input = $('input[name="path"][value="' + link.dataset.path + '"]', form);
      if (!input) return;
      input.checked = true;
      renderFocus(link.dataset.module);
    });
  });

  // v6 — industry accordion conversion links preselect path + auto-context note
  $$("a[data-system]").forEach(function (link) {
    link.addEventListener("click", function () {
      var input = $('input[name="path"][value="' + link.dataset.path + '"]', form);
      if (input) {
        input.checked = true;
        renderFocus(link.dataset.module);
      }
      setAutoContext("Interested in a system similar to: " + link.dataset.system + ".");
    });
  });

  function value(id) {
    return $("#" + id).value.trim();
  }

  function buildBrief() {
    var focus = $$('input[name="focus"]:checked', form).map(function (input) { return input.value; });
    var rows = [
      ["Path", PATHS[currentPath()].label],
      ["Focus", focus.join(", ")],
      ["Organization size", value("f-size")],
      ["Timeline", value("f-timeline")],
      ["Name", value("f-name")],
      ["Email", value("f-email")],
      ["Company", value("f-company")],
      ["Role", value("f-role")],
    ];
    var lines = ["TR4NSFORM BRIEF", ""];
    rows.forEach(function (row) {
      if (row[1]) lines.push(row[0] + ": " + row[1]);
    });
    if (value("f-notes")) lines.push("", "Notes:", value("f-notes"));
    return lines.join("\n");
  }

  function validate() {
    var name = $("#f-name");
    var email = $("#f-email");
    var nameOk = name.value.trim().length > 0;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    name.setAttribute("aria-invalid", String(!nameOk));
    email.setAttribute("aria-invalid", String(!emailOk));
    if (nameOk && emailOk) {
      errorBox.hidden = true;
      return true;
    }
    errorBox.textContent = !nameOk
      ? "Please add your name so we know who to reply to."
      : "Please add a valid email address so we can reply.";
    errorBox.hidden = false;
    (nameOk ? email : name).focus();
    return false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validate()) return;

    var brief = buildBrief();
    var company = value("f-company");
    var subject = "Tr4nsform brief: " + PATHS[currentPath()].label + (company ? " (" + company + ")" : "");
    var encodedSubject = encodeURIComponent(subject);
    var encodedBody = encodeURIComponent(brief);

    if (gmailLink) {
      gmailLink.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email) +
        "&su=" + encodedSubject + "&body=" + encodedBody;
    }
    if (mailtoLink) {
      mailtoLink.href = "mailto:" + CONFIG.email + "?subject=" + encodedSubject + "&body=" + encodedBody;
    }

    briefText.textContent = brief;
    result.hidden = false;
    if (copyButton) copyButton.textContent = "Copy brief";

    if (CONFIG.webhookUrl) {
      fetch(CONFIG.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: subject, brief: brief, submittedAt: new Date().toISOString() }),
      }).catch(function () {});
    }

    result.scrollIntoView({ behavior: motionOn ? "smooth" : "auto", block: "nearest" });
  });

  copyButton.addEventListener("click", function () {
    var text = briefText.textContent;
    var done = function () { copyButton.textContent = "Copied"; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      var selection = window.getSelection();
      var selectionRange = document.createRange();
      selectionRange.selectNodeContents(briefText);
      selection.removeAllRanges();
      selection.addRange(selectionRange);
      try {
        if (document.execCommand("copy")) done();
      } catch (error) {
        copyButton.textContent = "Select the text and copy it";
      }
    }
  });
})();
