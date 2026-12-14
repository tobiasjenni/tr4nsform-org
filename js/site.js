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
      focus: ["AI Workstation Setup", "Cloud & VPS", "Security Sentinel", "Automated CRM"],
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
    li.addEventListener("mouseenter", function () { pauseStack(); setStackActive(i); });
    li.addEventListener("mouseleave", startStackCycle);
    li.addEventListener("focus", function () { pauseStack(); setStackActive(i); });
    li.addEventListener("blur", startStackCycle);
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

  // Savings calculator with tweened numbers
  var range = $("#calc-range");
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

    // Gentle 3D micro-tilt on the hero stack + plate
    [".stack", ".hero-plate"].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      el.addEventListener("pointermove", function (event) {
        var rect = el.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform =
          "perspective(1000px) rotateX(" + (-py * 2.2).toFixed(2) + "deg) rotateY(" + (px * 2.2).toFixed(2) + "deg)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  // Brief form
  var form = $("#brief-form");
  var focusGroup = $("#focus-group");
  var focusChips = $("#focus-chips");
  var errorBox = $("#form-error");
  var result = $("#brief-result");
  var briefText = $("#brief-text");
  var copyButton = $("#brief-copy");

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

    briefText.textContent = brief;
    result.hidden = false;
    copyButton.textContent = "Copy brief";

    if (CONFIG.webhookUrl) {
      fetch(CONFIG.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: subject, brief: brief, submittedAt: new Date().toISOString() }),
      }).catch(function () {});
    }

    window.location.href =
      "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(brief);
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
