/**
 * TR4NSFORM — Content Data Layer
 * ------------------------------------------------------------------
 * All copy, manuals, portfolio tabs, FAQ, and configurator options live
 * here so the markup stays declarative and the content stays editable
 * in one place.
 */

export const NAV_LINKS = [
  { label: "Paths", href: "#paths" },
  { label: "DIY Manuals", href: "#manuals" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Swiss Banking", href: "#banking" },
  { label: "Personal", href: "#personal" },
];

export const HERO_METRICS = [
  { value: 70, suffix: "%", prefix: "", label: "AI cost reduction via multi-model routing", note: "65–80% typical" },
  { value: 24, suffix: "/7", prefix: "", label: "Always-on sovereign VPS fleet" },
  { value: 20, suffix: "+", prefix: "", label: "Live production systems" },
  { value: 2, suffix: "", prefix: "", label: "Financial hubs — Singapore & Lucerne" },
];

export const PATHS = [
  {
    number: "01",
    kicker: "Do-It-Yourself",
    title: "DIY AI Blueprints",
    description:
      "Buy structured setup manuals engineered to be fed directly into your AI. Upgrade your own setup with VPS servers, always-on connections, cost-routing, and encrypted vaults in hours.",
    bullets: ["Feed-ready prompt installers", "No lock-in, run on your own stack", "Hours to first live system"],
    cta: { label: "Explore 4 Manuals", preset: { path: "diy", href: "#manuals" } },
  },
  {
    number: "02",
    kicker: "Done-With-You",
    title: "Guided Setup & Expert Onboarding",
    description:
      "Complete our guided onboarding flow and jump on a live 1-on-1 engineering session with our IT specialists. Walk away with a live, hardened, always-on AI operating system tailored to you.",
    bullets: ["1-on-1 engineering session", "Hardened & live by handoff", "Tailored to your stack"],
    cta: { label: "Start Guided Onboarding", preset: { path: "guided" } },
  },
  {
    number: "03",
    kicker: "Done-For-You",
    title: "Enterprise Organization Transformation",
    description:
      "For companies with broader scope. We begin with executive introduction meetings to understand your organization, flows, and bottlenecks — then architect, deploy, and optimize custom AI agents, cloud infrastructure, digital platforms, and financial rails.",
    bullets: ["Executive discovery first", "Architect, deploy, optimize", "Agents, infra, platforms & rails"],
    cta: { label: "Schedule Intro Meetings", preset: { path: "enterprise" } },
  },
];

export const MANUALS = [
  {
    id: "sovereign-ai-workstation",
    index: "01",
    title: "Sovereign AI Workstation Blueprint",
    tagline: "Your own persistent, cost-routed AI operating system.",
    description:
      "Two-tier persistent memory (USER / MEMORY / PROJECTS + a Knowledge Vault), multi-model “Boss + Specialists” routing that cuts API spend 65–80%, zero-secret discipline, and live Email, GitHub, Cloudflare and Browser MCP integrations.",
    deliverables: [
      "Two-tier Hermes memory architecture",
      "Boss + Specialists multi-model routing",
      "Zero-secret discipline & vault rules",
      "Live Email / GitHub / Cloudflare / Browser MCPs",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "2–4 hours",
    level: "Foundational",
    prompt: `# Sovereign AI Workstation — Installer
You are building a personal sovereign AI operating system. Do the following:

1. Create a bounded core memory at ~/.config/<agent>/memory/
   with exactly three files: USER.md, MEMORY.md, PROJECTS.md.
2. Create a Tier-2 knowledge vault (OneDrive/GitHub-synced) with
   an INDEX.md master index and folders: projects/, people/,
   playbooks/, research/, decisions/, inbox/.
3. Implement a "Boss + Specialists" routing model: a planning
   agent that delegates to explore / general / bulk / vision /
   curator subagents on cost-tiered models.
4. Wire live MCP integrations: Email, GitHub, Cloudflare, Browser.
   Configure every send/reply action to require explicit approval.
5. Enforce zero-secret discipline: no tokens or keys in memory;
   secrets live only in a password manager or OS env vars.
6. Return a verification checklist proving each layer works.`,
    checklist: [
      { label: "Core memory scaffold (USER / MEMORY / PROJECTS)", done: true },
      { label: "Knowledge vault + INDEX.md", done: true },
      { label: "Boss + Specialists routing config", done: true },
      { label: "Live MCP integrations (Email, GitHub, Cloudflare, Browser)", done: true },
      { label: "Approval-gated send/reply rules", done: true },
      { label: "Zero-secret discipline audit", done: true },
    ],
  },
  {
    id: "always-on-cloud-vps",
    index: "02",
    title: "Always-On Cloud & VPS Box Blueprint",
    tagline: "A hardened, self-healing 24/7 server you actually own.",
    description:
      "Hardened Ubuntu VPS, Docker Compose, non-root containers, Caddy/Traefik automatic TLS, Fail2Ban, encrypted off-server backups, a Telegram command bot, and 24/7 health telemetry.",
    deliverables: [
      "Hardened Ubuntu VPS baseline",
      "Docker Compose + non-root containers",
      "Caddy / Traefik automatic TLS",
      "Fail2Ban + encrypted off-server backups",
      "Telegram command bot & health telemetry",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "3–6 hours",
    level: "Infrastructure",
    prompt: `# Always-On Cloud & VPS Box — Installer
You are provisioning a hardened sovereign server. Do the following:

1. Baseline an Ubuntu VPS: non-root sudo user, SSH key-only auth,
   UFW firewall, unattended security upgrades.
2. Install Docker + Docker Compose and run every service as a
   non-root container with read-only docker-socket-proxy.
3. Put Traefik (or Caddy) in front with automatic Let's Encrypt TLS.
4. Add Fail2Ban for SSH and auth endpoints with sensible jails.
5. Add encrypted off-server nightly backups (restic/borg to an
   external bucket) and verify a restore works.
6. Add a Telegram command bot for status, restart and logs.
7. Add 24/7 health telemetry: uptime, disk, TLS expiry, per-site
   HTTP probes with alerting.
8. Return the verification results for each step.`,
    checklist: [
      { label: "SSH key-only + UFW + unattended upgrades", done: true },
      { label: "Docker + non-root containers", done: true },
      { label: "Automatic TLS via Traefik/Caddy", done: true },
      { label: "Fail2Ban jails active", done: true },
      { label: "Encrypted off-server backups + restore test", done: true },
      { label: "Telegram command bot", done: true },
      { label: "24/7 health telemetry + alerting", done: true },
    ],
  },
  {
    id: "private-brain-sentinel",
    index: "03",
    title: "Private Brain & Security Sentinel Blueprint",
    tagline: "Always-on endpoint defense + encrypted cross-device memory.",
    description:
      "An always-on laptop/endpoint security sentinel, USB/process/autostart watch, bi-directional cross-device encrypted vault sync, and a KeePassXC & BitLocker architecture.",
    deliverables: [
      "Always-on endpoint security sentinel",
      "USB / process / autostart watch",
      "Bi-directional encrypted vault sync",
      "KeePassXC + BitLocker architecture",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "2–3 hours",
    level: "Security",
    prompt: `# Private Brain & Security Sentinel — Installer
You are hardening a personal endpoint + private memory. Do the following:

1. Deploy an always-on sentinel daemon that watches for USB/BadUSB
   insertion, suspicious processes and autostart changes.
2. Auto-block detections above a 0.90 confidence threshold.
3. Set up bi-directional encrypted cross-device vault sync
   (OneDrive <-> server <-> GitHub) with a secret scanner.
4. Rotate sentinel logs out of the synced cloud into local app data.
5. Architect secrets in KeePassXC and enable BitLocker full-disk
   encryption on the primary machine.
6. Verify with a simulated USB-insert test and a sync round-trip.
7. Return the verification results.`,
    checklist: [
      { label: "Sentinel daemon + USB / process / autostart watch", done: true },
      { label: "Auto-block ≥ 0.90 confidence", done: true },
      { label: "Bi-directional encrypted vault sync", done: true },
      { label: "Secret scanner on every sync", done: true },
      { label: "KeePassXC + BitLocker enabled", done: true },
      { label: "USB-insert + sync round-trip verified", done: true },
    ],
  },
  {
    id: "ai-growth-crm",
    index: "04",
    title: "AI Growth & Automated CRM Blueprint",
    tagline: "A self-qualifying B2B pipeline that runs while you sleep.",
    description:
      "Compliance-gated B2B prospect intelligence, automated multi-model lead triage & qualification, Cloudflare Worker intake webhooks, and a live command CRM.",
    deliverables: [
      "Compliance-gated prospect intelligence",
      "Multi-model lead triage & qualification",
      "Cloudflare Worker intake webhooks",
      "Live command CRM dashboard",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "3–5 hours",
    level: "Growth",
    prompt: `# AI Growth & Automated CRM — Installer
You are building an automated B2B growth engine. Do the following:

1. Build a compliance-gated prospect database (e.g. live-verified
   companies with published contacts + source URLs).
2. Add a multi-model lead pipeline: a high-tier qualifier model
   scoring fit, plus a fast triage model for volume.
3. Deploy a Cloudflare Worker intake webhook that accepts a
   referral code and writes to a D1 database.
4. Build a command CRM dashboard with CSV export and gating.
5. Ensure every outbound action is human-approved before sending.
6. Return a verification checklist proving the full loop works.`,
    checklist: [
      { label: "Compliance-gated prospect database", done: true },
      { label: "Multi-model triage + qualification", done: true },
      { label: "Cloudflare Worker intake webhook", done: true },
      { label: "Live command CRM + CSV export", done: true },
      { label: "Human-approval gate on outbound", done: true },
      { label: "End-to-end loop verified", done: true },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Introduction Meetings",
    description:
      "Deep executive discovery to understand your company, teams, existing software, compliance boundaries, and goals.",
  },
  {
    number: "02",
    title: "Flow & Systems Architecture",
    description:
      "We map every operational bottleneck and design a concrete sovereign AI + infrastructure blueprint with measurable ROI.",
  },
  {
    number: "03",
    title: "Build, Integrate & Harden",
    description:
      "Rapid engineering of private servers, Mission Control dashboards, custom AI workflows, industry platforms, or banking integrations.",
  },
  {
    number: "04",
    title: "Team Enablement & Evolution",
    description:
      "Hands-on onboarding, IT handoff, security monitoring, and ongoing system upgrades.",
  },
];

export const SCOPE_OPTIONS = {
  sizes: [
    { id: "solo", label: "Solo / Founder" },
    { id: "2-10", label: "2–10 people" },
    { id: "11-50", label: "11–50 people" },
    { id: "51-200", label: "51–200 people" },
    { id: "200+", label: "200+ people" },
  ],
  goals: [
    { id: "sovereign-ai", label: "Build my own sovereign AI stack", path: "guided" },
    { id: "automate", label: "Automate operations & workflows", path: "enterprise" },
    { id: "platform", label: "Launch a digital platform / product", path: "enterprise" },
    { id: "banking", label: "Add Swiss financial rails", path: "banking" },
    { id: "personal", label: "Personal & leadership optimization", path: "personal" },
    { id: "diy", label: "Do it myself with manuals", path: "diy" },
  ],
};

export const ECOSYSTEM_TABS = [
  {
    id: "ai-infra",
    label: "Sovereign AI & Cloud",
    kicker: "Infrastructure that runs itself",
    headline: "Private servers, command observatories & autonomous agents.",
    description:
      "From a single laptop to a multi-VPS fleet, we build always-on sovereign infrastructure that never depends on a single vendor.",
    projects: [
      {
        name: "Friend OS & Avenori Mission Control",
        role: "Real-time multi-VPS command observatory",
        metrics: ["100/100 Lighthouse", "60s health probes", "TLS-expiry watchdog"],
        detail:
          "A live command center that watches every server, site and agent from one obsidian console.",
      },
      {
        name: "Avenori Sentinel",
        role: "Always-on endpoint defense & encrypted brain sync",
        metrics: ["USB / process / autostart watch", "Auto-block ≥ 0.90", "Bi-directional sync"],
        detail:
          "An endpoint security agent that never sleeps — and keeps your memory vault synced and secret-scanned.",
      },
      {
        name: "Hermes Autonomous Agents",
        role: "Cost-tiered multi-model agent fleets",
        metrics: ["Boss + Specialists routing", "65–80% lower API spend", "Approval-gated actions"],
        detail:
          "Autonomous agents that delegate heavy work to the cheapest capable model — safely.",
      },
    ],
  },
  {
    id: "banking-fintech",
    label: "Swiss Banking & Fintech",
    kicker: "Institutional financial infrastructure",
    headline: "Regulated Swiss rails, delivered independently.",
    description:
      "Through our regulated Swiss partner, organizations gain access to institutional-grade financial infrastructure under full SRO onboarding and compliance.",
    projects: [
      {
        name: "Swiss Fiat AG",
        role: "Lucerne · SO-FIT SRO regulated financial intermediary",
        metrics: ["Multi-currency IBANs", "Global FX & cards", "Institutional crypto rails", "AML/CFT governance"],
        detail:
          "Corporate & private IBANs, treasury settlement, cards, and API tenant & white-label fintech infrastructure.",
      },
      {
        name: "Swisstech",
        role: "Modular banking, exchange & KYC/KYB fintech software",
        metrics: ["Modular core banking", "Crypto exchange", "KYC / KYB onboarding"],
        detail:
          "A composable fintech stack for institutions that want to launch financial products on rails they control.",
      },
    ],
  },
  {
    id: "data-quant",
    label: "Data, Quant & Markets",
    kicker: "Institutional data & quantitative systems",
    headline: "Live market engines, not backtest fantasies.",
    description:
      "Prediction markets, quantitative research engines, and data-licensing brokerages — running in production.",
    projects: [
      {
        name: "Castellan Partners",
        role: "Institutional AI data-licensing brokerage",
        metrics: ["600-company live-verified CRM", "US / CA / UK coverage", "Compliance gating"],
        detail:
          "A referral venture for AI data licensing with a self-qualifying, live-verified prospect intelligence engine.",
      },
      {
        name: "XAUUSD AI Observatory",
        role: "Autonomous multi-bot quantitative Gold research & risk engine",
        metrics: ["Multi-bot portfolios", "Forward-audit ledger", "Live risk engine"],
        detail:
          "An always-evolving quantitative research desk with sealed holdout validation and a tamper-evident audit chain.",
      },
      {
        name: "PolyEx",
        role: "Unified CLOB real-time prediction-market matching engine",
        metrics: ["Unified YES/NO CLOB", "Atomic settlement", "Real-time matching"],
        detail:
          "A prediction-market engine with a unified central limit order book and atomic $1.00 / VOID resolution.",
      },
    ],
  },
  {
    id: "clubs-luxury",
    label: "Clubs & Luxury",
    kicker: "End-to-end digital brand execution",
    headline: "Wealth, hospitality & commerce platforms.",
    description:
      "From invitation-only clubs to luxury retail and resorts — full digital brand and platform execution across industries.",
    projects: [
      {
        name: "Syndicate",
        role: "Invitation-only private members club platform",
        metrics: ["PIN-entrance gating", "Member area", "Invitation flow"],
      },
      {
        name: "Furlong Club",
        role: "Next-gen racing syndicate & investor club",
        metrics: ["Syndicate management", "Investor dashboards", "Racing platform"],
      },
      {
        name: "Kora Cashmere",
        role: "Luxury retail storefront & AI product visuals",
        metrics: ["Storefront", "AI photo pipelines", "Commerce"],
      },
      {
        name: "Koh Phangan Villas",
        role: "Luxury rental platform",
        metrics: ["Property showcase", "Booking flow", "Brand system"],
      },
      {
        name: "Emaho Wellness",
        role: "Editorial wellness destination — Bhutan",
        metrics: ["Zero-framework site", "Editorial design", "100/100 perf"],
      },
    ],
  },
  {
    id: "personal",
    label: "Personal & Leadership",
    kicker: "Precision systems for principals",
    headline: "Clarity for founders & leadership teams.",
    description:
      "Organizational transformation starts with the clarity of its leaders. Precision personal intelligence systems.",
    projects: [
      {
        name: "Rave Mechanics",
        role: "Astronomically verified Human Design & executive composites",
        metrics: ["Sub-arcsecond engine", "Team composites", "Leadership dynamics"],
        detail:
          "Astronomically verified mechanics for personal decision-making and co-founder / executive team dynamics.",
      },
      {
        name: "Sanctuary",
        role: "Zero-knowledge encrypted personal AI companion",
        metrics: ["Encrypted memory", "Private library", "Zero-knowledge"],
        detail:
          "A calm, encrypted personal AI with a private knowledge library — away from Big Tech data harvesting.",
      },
      {
        name: "Tr4nsform Longevity",
        role: "Executive human performance & regenerative protocols",
        metrics: ["Peptide protocols", "Performance", "Regenerative medicine"],
        detail:
          "Executive human performance and regenerative medicine protocols under the Tr4nsform umbrella.",
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "What exactly are the DIY manuals, and how do they work?",
    a: "Each manual is a structured, feed-ready blueprint — a PROMPT_INSTALLER.md architecture prompt plus a step-by-step checklist — engineered to be dropped directly into OpenCode, Claude, Cursor, Codex or Hermes. Your AI reads the blueprint and builds the system for you, on infrastructure you own. No lock-in, no recurring dependency.",
  },
  {
    q: "How private and sovereign is this really?",
    a: "Sovereignty is the design principle. Systems run on VPS servers and endpoints you control, memory and vaults are encrypted and stay on your own storage, secrets never touch third-party code, and multi-model routing lets you keep sensitive work on private endpoints. You own the stack end-to-end.",
  },
  {
    q: "What is the relationship with Swiss Fiat AG?",
    a: "They are an independent, regulated Swiss financial intermediary (SO-FIT SRO). AI transformation, software engineering and sovereign infrastructure are delivered by Tr4nsform APAC PTE. LTD.; regulated financial services — IBANs, FX, cards, institutional crypto, API tenant & white-label fintech — are delivered independently by Swiss Fiat AG under Swiss SRO onboarding and compliance.",
  },
  {
    q: "How long does each path take?",
    a: "DIY manuals typically produce a first live system in 2–6 hours. Guided onboarding lands a hardened, always-on setup within days. Enterprise transformation is scoped after introduction meetings, but a concrete blueprint with measurable ROI is typically delivered within the first two weeks.",
  },
  {
    q: "Can I upgrade from DIY to Guided or Enterprise later?",
    a: "Yes — the paths are designed as a ladder, not a fork. Buy a manual to start, then layer on a guided 1-on-1 session, or graduate to full enterprise transformation. Your DIY setup remains 100% yours and fully compatible with everything we build next.",
  },
  {
    q: "How will payments work once checkout launches?",
    a: "Direct checkout is launching soon. For now, reserve priority access through the configurator and we will confirm availability and payment details with you directly. Every integration is pre-wired so checkout slots in with zero friction.",
  },
];

// Configurator wizard options
export const CONFIGURATOR = {
  paths: [
    {
      id: "diy",
      label: "DIY Blueprint Manual",
      description: "Buy a feed-ready manual and build it yourself.",
    },
    {
      id: "guided",
      label: "Guided Expert Setup",
      description: "Done-with-you onboarding with a live engineering session.",
    },
    {
      id: "enterprise",
      label: "Enterprise Transformation",
      description: "Done-for-you organization-wide architecture & deployment.",
    },
    {
      id: "banking",
      label: "Swiss Banking & Fintech",
      description: "Plug into regulated Swiss financial infrastructure.",
    },
    {
      id: "personal",
      label: "Personal Optimization",
      description: "Precision systems for founders & principals.",
    },
  ],
  modules: {
    diy: [
      { id: "sovereign-ai-workstation", label: "Sovereign AI Workstation" },
      { id: "always-on-cloud-vps", label: "Always-On Cloud & VPS Box" },
      { id: "private-brain-sentinel", label: "Private Brain & Sentinel" },
      { id: "ai-growth-crm", label: "AI Growth & CRM" },
    ],
    guided: [
      { id: "workstation", label: "AI Workstation Setup" },
      { id: "vps", label: "Cloud & VPS Box" },
      { id: "sentinel", label: "Security Sentinel" },
      { id: "crm", label: "Automated CRM" },
    ],
    enterprise: [
      { id: "agents", label: "Custom AI Agents" },
      { id: "infra", label: "Cloud Infrastructure" },
      { id: "platforms", label: "Digital Platforms" },
      { id: "rails", label: "Financial Rails" },
    ],
    banking: [
      { id: "ibans", label: "Multi-Currency IBANs" },
      { id: "fx", label: "Global FX & Treasury" },
      { id: "cards", label: "Corporate Cards" },
      { id: "api", label: "API Tenant & White-Label" },
      { id: "compliance", label: "AML/CFT Governance" },
    ],
    personal: [
      { id: "rave", label: "Rave Mechanics (Human Design)" },
      { id: "sanctuary", label: "Sanctuary (Private AI Companion)" },
      { id: "ai-os", label: "Personal AI OS Setup" },
    ],
  },
  sizes: [
    { id: "solo", label: "Solo / Founder" },
    { id: "2-10", label: "2–10 people" },
    { id: "11-50", label: "11–50 people" },
    { id: "51-200", label: "51–200 people" },
    { id: "200+", label: "200+ people" },
  ],
  timelines: [
    { id: "asap", label: "ASAP — under 2 weeks" },
    { id: "1-3m", label: "1–3 months" },
    { id: "3-6m", label: "3–6 months" },
    { id: "6m+", label: "6+ months" },
  ],
};
