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
      focus: ["Rave Mechanics (Human Design)", "Sanctuary (Private AI Companion)", "Personal AI OS Setup"],
    },
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // Header
  var header = $("#site-header");
  var nav = $("#site-nav");
  var navToggle = $("#nav-toggle");

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "Close" : "Menu";
  }

  navToggle.addEventListener("click", function () {
    setNav(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setNav(false);
  });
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

  // Building-block tabs
  var tabs = $$('#explorer [role="tab"]');

  function selectTab(tab, focus) {
    tabs.forEach(function (item) {
      var active = item === tab;
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
    });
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

  // Savings calculator
  var range = $("#calc-range");
  var money = function (value) { return "$" + Math.round(value).toLocaleString("en-US"); };

  function updateCalc() {
    var spend = Number(range.value);
    var monthly = spend * CONFIG.savingRate;
    $("#calc-spend").textContent = money(spend);
    $("#calc-monthly").textContent = money(monthly);
    $("#calc-annual").textContent = money(monthly * 12);
    $("#calc-after").textContent = money(spend - monthly);
  }
  range.addEventListener("input", updateCalc);
  updateCalc();

  // Live-systems filter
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
      systems.forEach(function (system) {
        system.hidden = group !== "all" && system.dataset.group !== group;
      });
    });
  });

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
