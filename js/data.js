/**
 * TR4NSFORM v2 — Content Data Layer
 * ------------------------------------------------------------------
 * All copy, machine layers, paths, manuals, topology nodes, production
 * systems, FAQ and configurator options live here so the markup stays
 * declarative and the content stays editable in one place.
 */

// ------------------------------------------------------------------
// Chapters — the five surfaces of the hybrid flagship.
// ------------------------------------------------------------------
export const CHAPTERS = [
  {
    id: "0.1",
    label: "Sovereign Machine",
    theme: "spatial-dark",
    nav: "Machine",
    title: "The Exploded Sovereign Machine",
    summary: "Five layers of sovereign infrastructure, exploded into hardware and glass you can rotate.",
  },
  {
    id: "0.2",
    label: "Swiss Daylight",
    theme: "swiss-daylight",
    nav: "Monolith",
    title: "Swiss Architectural Monolith",
    summary: "Sovereign infrastructure, stripped to bone-white plaster and daylight.",
  },
  {
    id: "0.3",
    label: "Living OS",
    theme: "carbon-os",
    nav: "Living OS",
    title: "The Living Sovereign OS",
    summary: "A clickable system topology with live signal and a blueprint installer you feed to your AI.",
  },
  {
    id: "0.4",
    label: "Swiss Banking",
    theme: "swiss-daylight",
    nav: "Banking",
    title: "Regulated Swiss Financial Rails",
    summary: "Institutional financial infrastructure, delivered independently by Swiss Fiat AG.",
  },
  {
    id: "0.5",
    label: "Personal Mechanics",
    theme: "spatial-dark",
    nav: "Personal",
    title: "Personal Mechanics & Direct Executive Configurator",
    summary: "Precision systems for principals, and a three-step brief to start your transformation.",
  },
];

// ------------------------------------------------------------------
// 1. The 5 Exploded Machine Layers (Chapter /0.1)
// ------------------------------------------------------------------
export const LAYERS = [
  {
    id: "manuals",
    index: "01",
    short: "Manuals",
    title: "DIY AI Manuals",
    subtitle: "Feed-ready blueprint manuals",
    accent: "#7FE3FF",
    metric: "4 manuals",
    metricLabel: "PROMPT_INSTALLER.md blueprints",
    specs: [
      ["Agents", "OpenCode · Claude · Cursor · Codex · Hermes"],
      ["Time to first system", "2 – 6 hours"],
      ["Lock-in", "None — run on your own stack"],
    ],
    callout: "Drop a blueprint into your agent and watch it build a sovereign stack on hardware you own.",
    chapter: "0.3",
    configPath: "diy",
    cta: "Reserve a manual",
  },
  {
    id: "vps",
    index: "02",
    short: "VPS",
    title: "Always-On VPS",
    subtitle: "Hardened 24/7 sovereign servers",
    accent: "#00C48C",
    metric: "24 / 7",
    metricLabel: "always-on · 60s health probes",
    specs: [
      ["Containers", "Non-root Docker · read-only socket proxy"],
      ["TLS", "Caddy / Traefik automatic Let's Encrypt"],
      ["Defense", "Fail2Ban · encrypted off-server backups"],
    ],
    callout: "Your own always-on server fleet. No vendor lock-in, no shared tenancy.",
    chapter: "0.3",
    configPath: "guided",
    cta: "Provision a server",
  },
  {
    id: "platforms",
    index: "03",
    short: "Platforms",
    title: "Industry Platforms",
    subtitle: "Live digital products across industries",
    accent: "#56CCF2",
    metric: "20 +",
    metricLabel: "live production systems",
    specs: [
      ["Markets", "Prediction markets · quant research engines"],
      ["Ops", "Command CRM · mission-control dashboards"],
      ["Commerce", "Member clubs · retail · resorts"],
    ],
    callout: "From quant engines to member clubs — real products in production, not slide decks.",
    chapter: "0.4",
    configPath: "enterprise",
    cta: "Launch a platform",
  },
  {
    id: "rails",
    index: "04",
    short: "Swiss Rails",
    title: "Swiss Banking Rails",
    subtitle: "Regulated Swiss financial infrastructure",
    accent: "#F0C060",
    metric: "SO-FIT",
    metricLabel: "SRO regulated intermediary",
    specs: [
      ["Accounts", "Multi-currency corporate & private IBANs"],
      ["Treasury", "Global FX · corporate cards"],
      ["Infra", "API tenant & white-label fintech"],
    ],
    callout: "Delivered independently by Swiss Fiat AG under Swiss SRO onboarding and compliance.",
    chapter: "0.4",
    configPath: "banking",
    cta: "Request banking intro",
  },
  {
    id: "human",
    index: "05",
    short: "Personal",
    title: "Human Mechanics",
    subtitle: "Precision systems for principals",
    accent: "#C0C6D0",
    metric: "sub-arcsec",
    metricLabel: "astronomically verified engine",
    specs: [
      ["Clarity", "Human Design · executive composites"],
      ["Companion", "Encrypted private AI (Sanctuary)"],
      ["Discipline", "Personal & leadership optimization"],
    ],
    callout: "Clarity for founders and leadership teams — the foundation everything else stands on.",
    chapter: "0.5",
    configPath: "personal",
    cta: "Explore personal systems",
  },
];

// ------------------------------------------------------------------
// 2. The 3 Transformation Paths
// ------------------------------------------------------------------
export const PATHS = [
  {
    id: "diy",
    number: "01",
    kicker: "Do-It-Yourself",
    title: "DIY Blueprints",
    description:
      "Structured setup manuals engineered to be fed directly into your AI. Build a VPS, always-on connections, cost-routing and encrypted vaults in hours.",
    bullets: ["Feed-ready prompt installers", "No lock-in — run on your own stack", "Hours to first live system"],
    cta: { label: "Explore 4 Manuals", href: "#0.3" },
  },
  {
    id: "guided",
    number: "02",
    kicker: "Done-With-You",
    title: "Guided Expert Deployment",
    description:
      "Complete a guided onboarding flow and jump on a live 1-on-1 engineering session. Walk away with a hardened, always-on AI operating system tailored to you.",
    bullets: ["1-on-1 engineering session", "Hardened & live by handoff", "Tailored to your stack"],
    cta: { label: "Start Guided Onboarding", href: "#configurator", preset: { path: "guided" } },
  },
  {
    id: "enterprise",
    number: "03",
    kicker: "Done-For-You",
    title: "Enterprise Transformation",
    description:
      "For organizations with broader scope. We begin with executive introduction meetings, then architect, deploy and optimize custom agents, infrastructure, platforms and financial rails.",
    bullets: ["Executive discovery first", "Architect, deploy, optimize", "Agents, infra, platforms & rails"],
    cta: { label: "Schedule Intro Meetings", href: "#configurator", preset: { path: "enterprise" } },
  },
];

// ------------------------------------------------------------------
// 3. The 4 DIY AI Blueprint Manuals (Chapter /0.3 simulator)
// ------------------------------------------------------------------
export const MANUALS = [
  {
    id: "sovereign-ai-workstation",
    index: "01",
    title: "Sovereign AI Workstation",
    tagline: "Your own persistent, cost-routed AI operating system.",
    description:
      "Two-tier persistent memory (USER / MEMORY / PROJECTS plus a Knowledge Vault), multi-model Boss + Specialists routing that cuts API spend 65–80%, zero-secret discipline, and live Email, GitHub, Cloudflare and Browser MCP integrations.",
    deliverables: [
      "Two-tier Hermes memory architecture",
      "Boss + Specialists multi-model routing",
      "Zero-secret discipline & vault rules",
      "Live Email / GitHub / Cloudflare / Browser MCPs",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "2 – 4 hours",
    level: "Foundational",
    nodeSequence: ["workstation", "router", "vps", "platforms"],
    milestones: [
      "Scaffold bounded core memory (USER / MEMORY / PROJECTS)",
      "Create Tier-2 knowledge vault + INDEX.md",
      "Configure Boss + Specialists cost routing",
      "Wire Email / GitHub / Cloudflare / Browser MCPs",
      "Enforce zero-secret discipline",
      "Verification checklist complete",
    ],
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
  },
  {
    id: "always-on-cloud-vps",
    index: "02",
    title: "Always-On Cloud & VPS Box",
    tagline: "A hardened, self-healing 24/7 server you actually own.",
    description:
      "Hardened Ubuntu VPS, Docker Compose, non-root containers, Caddy/Traefik automatic TLS, Fail2Ban, encrypted off-server backups, a Telegram command bot and 24/7 health telemetry.",
    deliverables: [
      "Hardened Ubuntu VPS baseline",
      "Docker Compose + non-root containers",
      "Caddy / Traefik automatic TLS",
      "Fail2Ban + encrypted off-server backups",
      "Telegram command bot & health telemetry",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "3 – 6 hours",
    level: "Infrastructure",
    nodeSequence: ["vps", "sentinel", "router", "platforms"],
    milestones: [
      "Baseline Ubuntu VPS (SSH key-only, UFW)",
      "Install Docker + non-root containers",
      "Automatic TLS via Traefik / Caddy",
      "Fail2Ban jails active",
      "Encrypted off-server backups + restore test",
      "Telegram bot + 24/7 telemetry",
    ],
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
  },
  {
    id: "private-brain-sentinel",
    index: "03",
    title: "Private Brain & Security Sentinel",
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
    setupTime: "2 – 3 hours",
    level: "Security",
    nodeSequence: ["workstation", "sentinel", "vps"],
    milestones: [
      "Deploy always-on sentinel daemon",
      "USB / process / autostart watch active",
      "Auto-block detections >= 0.90 confidence",
      "Bi-directional encrypted vault sync",
      "Secret scanner on every sync",
      "KeePassXC + BitLocker enabled",
    ],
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
  },
  {
    id: "ai-growth-crm",
    index: "04",
    title: "AI Growth & Automated CRM",
    tagline: "A self-qualifying B2B pipeline that runs while you sleep.",
    description:
      "Compliance-gated B2B prospect intelligence, automated multi-model lead triage and qualification, Cloudflare Worker intake webhooks, and a live command CRM.",
    deliverables: [
      "Compliance-gated prospect intelligence",
      "Multi-model lead triage & qualification",
      "Cloudflare Worker intake webhooks",
      "Live command CRM dashboard",
    ],
    agents: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    setupTime: "3 – 5 hours",
    level: "Growth",
    nodeSequence: ["workstation", "router", "platforms"],
    milestones: [
      "Build compliance-gated prospect database",
      "Add multi-model triage + qualification",
      "Deploy Cloudflare Worker intake webhook",
      "Build command CRM + CSV export",
      "Human-approval gate on outbound",
      "End-to-end loop verified",
    ],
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
  },
];

// ------------------------------------------------------------------
// 4. The 6-Node Interactive OS Topology (Chapter /0.3)
//    Coordinates are viewBox units (0 0 1020 640). Boxes ~190 x 88.
// ------------------------------------------------------------------
export const TOPOLOGY_NODES = [
  {
    id: "workstation",
    label: "AI WORKSTATION",
    sublabel: "2-tier memory + live MCPs",
    x: 100,
    y: 96,
    accent: "#00C48C",
    metric: { name: "Memory", value: "2-tier", unit: "active" },
    stack: ["OpenCode", "Claude", "Cursor", "Codex", "Hermes"],
    security: ["Approval-gated send/reply", "Zero-secret discipline"],
    specs: [
      ["Core memory", "USER / MEMORY / PROJECTS"],
      ["Vault", "INDEX.md + 6 folders"],
      ["Routing", "Boss + Specialists"],
    ],
  },
  {
    id: "router",
    label: "MODEL ROUTER",
    sublabel: "Boss + Specialists routing",
    x: 410,
    y: 96,
    accent: "#D97736",
    metric: { name: "API spend", value: "-76", unit: "%" },
    stack: ["Gemini", "DeepSeek Pro", "DeepSeek Flash", "Vision Flash"],
    security: ["Sensitive work stays on paid endpoints"],
    specs: [
      ["Tiers", "5 cost tiers"],
      ["Avg saving", "65 – 80%"],
      ["Policy", "Fresh session > stale cache"],
    ],
  },
  {
    id: "vps",
    label: "24/7 VPS FLEET",
    sublabel: "Hardened 24/7 cloud nodes",
    x: 720,
    y: 96,
    accent: "#8A93A6",
    metric: { name: "Probes", value: "60", unit: "s" },
    stack: ["Ubuntu", "Docker", "Traefik", "Caddy", "Fail2Ban"],
    security: ["Non-root containers", "Automatic TLS"],
    specs: [
      ["Uptime", "24 / 7 always-on"],
      ["Backups", "Encrypted off-server"],
      ["Telemetry", "TLS-expiry watchdog"],
    ],
  },
  {
    id: "sentinel",
    label: "SENTINEL & VAULT",
    sublabel: "Encrypted vault + USB guard",
    x: 720,
    y: 300,
    accent: "#00C48C",
    metric: { name: "Watch", value: "USB", unit: "+process" },
    stack: ["Sentinel daemon", "KeePassXC", "BitLocker", "Cryptomator"],
    security: ["Auto-block >= 0.90", "Secret scanner on sync"],
    specs: [
      ["Sync", "Bi-directional encrypted"],
      ["Vault", "KeePassXC + BitLocker"],
      ["Logs", "Rotated out of cloud"],
    ],
  },
  {
    id: "swissfiat",
    label: "SWISS FIAT RAILS",
    sublabel: "SO-FIT SRO banking rails",
    x: 720,
    y: 504,
    accent: "#F0C060",
    metric: { name: "Regulator", value: "SO-FIT", unit: "SRO" },
    stack: ["IBANs", "FX", "Cards", "Digital assets", "White-label"],
    security: ["AML/CFT governance", "Swiss SRO compliance"],
    specs: [
      ["Entity", "Swiss Fiat AG · Lucerne"],
      ["Registry", "CHE-311.324.141"],
      ["Delivery", "Independent · subject to onboarding"],
    ],
  },
  {
    id: "platforms",
    label: "INDUSTRY APPS",
    sublabel: "Live vertical platforms",
    x: 410,
    y: 504,
    accent: "#D97736",
    metric: { name: "Systems", value: "20", unit: "+ live" },
    stack: ["Next.js", "React 19", "Cloudflare", "SQLite", "Python"],
    security: ["Zero-lock-in", "0 AI tokens on mirrors"],
    specs: [
      ["Markets", "CLOB · prediction · quant"],
      ["Ops", "CRM · dashboards · agents"],
      ["Commerce", "Clubs · retail · resorts"],
    ],
  },
];

// Orthogonal bus traces (explicit polyline points, viewBox units).
// Packets travel along these paths.
export const TOPOLOGY_CONNECTIONS = [
  { id: "ws-router", from: "workstation", to: "router", points: [[290, 140], [410, 140]] },
  { id: "router-vps", from: "router", to: "vps", points: [[600, 140], [720, 140]] },
  { id: "vps-sentinel", from: "vps", to: "sentinel", points: [[815, 184], [815, 300]] },
  { id: "sentinel-swiss", from: "sentinel", to: "swissfiat", points: [[815, 388], [815, 504]] },
  { id: "swiss-platforms", from: "swissfiat", to: "platforms", points: [[720, 548], [600, 548]] },
  { id: "platforms-workstation", from: "platforms", to: "workstation", points: [[410, 548], [195, 548], [195, 184]] },
];

// ------------------------------------------------------------------
// 5. The 15 Live Production Systems (Chapter /0.4 ledger)
// ------------------------------------------------------------------
export const SYSTEM_GROUPS = [
  { id: "ai-cloud", label: "AI & Cloud" },
  { id: "banking-fintech", label: "Banking & Fintech" },
  { id: "data-quant", label: "Data, Quant & Markets" },
  { id: "luxury-clubs", label: "Luxury & Clubs" },
  { id: "personal-leadership", label: "Personal & Leadership" },
];

// One flagship system per discipline — shown on mobile when the ledger is
// filtered to "All", before the visitor taps "Show all 15 systems".
export const FLAGSHIP_SYSTEM_IDS = ["friend-os", "swiss-fiat", "xauusd", "syndicate", "rave-mechanics"];

export const SYSTEMS = [
  {
    id: "friend-os",
    group: "ai-cloud",
    name: "Friend OS & Avenori Mission Control",
    role: "Real-time multi-VPS command observatory",
    stack: ["Python", "FastAPI", "Traefik", "SQLite", "Playwright"],
    detail:
      "A live command center that watches every server, site and agent from one obsidian console — 100/100 Lighthouse, 60-second HTTP probes and a TLS-expiry watchdog across the fleet.",
    metrics: ["100/100 Lighthouse", "60s health probes", "TLS-expiry watchdog"],
  },
  {
    id: "avenori-sentinel",
    group: "ai-cloud",
    name: "Avenori Sentinel",
    role: "Always-on endpoint defense & encrypted brain sync",
    stack: ["Python", "Windows services", "KeePassXC", "BitLocker"],
    detail:
      "An endpoint security agent that never sleeps — USB/BadUSB, process and autostart detection with auto-block above 0.90, plus bi-directional secret-scanned vault sync.",
    metrics: ["USB / process / autostart watch", "Auto-block >= 0.90", "Bi-directional sync"],
  },
  {
    id: "hermes-agents",
    group: "ai-cloud",
    name: "Hermes Autonomous Agents",
    role: "Cost-tiered multi-model agent fleets",
    stack: ["OpenCode", "DeepSeek", "Gemini", "MCP"],
    detail:
      "Autonomous agents that delegate heavy work to the cheapest capable model — Boss + Specialists routing, approval-gated actions and 65–80% lower API spend.",
    metrics: ["Boss + Specialists routing", "65 – 80% lower spend", "Approval-gated actions"],
  },
  {
    id: "swiss-fiat",
    group: "banking-fintech",
    name: "Swiss Fiat AG",
    role: "Lucerne · SO-FIT SRO regulated financial intermediary",
    stack: ["IBANs", "FX", "Cards", "Digital assets", "White-label"],
    detail:
      "Corporate and private IBANs, treasury settlement, cards, and API tenant and white-label fintech infrastructure — delivered independently under Swiss SRO onboarding and compliance.",
    metrics: ["Multi-currency IBANs", "Global FX & cards", "AML/CFT governance"],
  },
  {
    id: "swisstech",
    group: "banking-fintech",
    name: "Swisstech",
    role: "Modular banking, exchange & KYC/KYB fintech software",
    stack: ["HTML", "CSS", "JS", "Modular core"],
    detail:
      "A composable fintech stack for institutions that want to launch financial products on rails they control — core banking, crypto exchange and KYC/KYB onboarding.",
    metrics: ["Modular core banking", "Crypto exchange", "KYC / KYB onboarding"],
  },
  {
    id: "castellan",
    group: "data-quant",
    name: "Castellan Partners",
    role: "Institutional AI data-licensing brokerage",
    stack: ["Cloudflare Workers", "D1", "DeepSeek", "React"],
    detail:
      "A referral venture for AI data licensing with a self-qualifying, live-verified prospect intelligence engine — 600 companies across US, CA and UK.",
    metrics: ["600-company live-verified CRM", "US / CA / UK coverage", "Compliance gating"],
  },
  {
    id: "xauusd",
    group: "data-quant",
    name: "XAUUSD AI Observatory",
    role: "Autonomous multi-bot quantitative Gold research & risk engine",
    stack: ["Python", "MQL5", "ONNX", "SQLite"],
    detail:
      "An always-evolving quantitative research desk with sealed holdout validation, a tamper-evident forward-audit ledger and a live multi-bot risk engine.",
    metrics: ["Multi-bot portfolios", "Forward-audit ledger", "Live risk engine"],
  },
  {
    id: "polyex",
    group: "data-quant",
    name: "PolyEx",
    role: "Unified CLOB real-time prediction-market matching engine",
    stack: ["Next.js", "React 19", "SQLite", "ethers"],
    detail:
      "A prediction-market engine with a unified central limit order book, atomic $1.00 / VOID resolution and real three-chain treasury deposit rails.",
    metrics: ["Unified YES/NO CLOB", "Atomic settlement", "Real-time matching"],
  },
  {
    id: "syndicate",
    group: "luxury-clubs",
    name: "Syndicate",
    role: "Invitation-only private members club platform",
    stack: ["Next.js", "Drizzle", "Cloudflare Workers"],
    detail:
      "An invitation-only private club platform with PIN-entrance gating and a member area, built on a serverless Cloudflare stack.",
    metrics: ["PIN-entrance gating", "Member area", "Invitation flow"],
  },
  {
    id: "furlong",
    group: "luxury-clubs",
    name: "Furlong Club",
    role: "Next-gen racing syndicate & investor club",
    stack: ["Next.js", "Prisma", "Postgres", "OpenNext"],
    detail:
      "A racing syndicate and investor club platform with syndicate management, investor dashboards and a racing platform.",
    metrics: ["Syndicate management", "Investor dashboards", "Racing platform"],
  },
  {
    id: "kora-cashmere",
    group: "luxury-clubs",
    name: "Kora Cashmere",
    role: "Luxury retail storefront & AI product visuals",
    stack: ["HTML", "CSS", "Python", "AI imaging"],
    detail:
      "A luxury cashmere storefront with AI product photo and color-generation pipelines for commerce.",
    metrics: ["Storefront", "AI photo pipelines", "Commerce"],
  },
  {
    id: "koh-phangan",
    group: "luxury-clubs",
    name: "Koh Phangan Villas",
    role: "Luxury rental platform",
    stack: ["HTML", "CSS", "JS"],
    detail:
      "A luxury villa rental platform with property showcase, booking flow and a refined brand system.",
    metrics: ["Property showcase", "Booking flow", "Brand system"],
  },
  {
    id: "emaho",
    group: "luxury-clubs",
    name: "Emaho Wellness",
    role: "Editorial wellness destination — Bhutan",
    stack: ["HTML", "CSS", "JS"],
    detail:
      "A zero-framework editorial wellness destination in Gelephu, Bhutan — 100/100 performance and a calm, refined design.",
    metrics: ["Zero-framework site", "Editorial design", "100/100 perf"],
  },
  {
    id: "rave-mechanics",
    group: "personal-leadership",
    name: "Rave Mechanics",
    role: "Astronomically verified Human Design & executive composites",
    stack: ["Next.js", "React 19", "astronomy-engine", "SQLite"],
    detail:
      "Astronomically verified mechanics for personal decision-making and co-founder / executive team dynamics — a sub-arcsecond engine with 1,118-planet parity.",
    metrics: ["Sub-arcsecond engine", "Team composites", "Leadership dynamics"],
  },
  {
    id: "sanctuary",
    group: "personal-leadership",
    name: "Sanctuary",
    role: "Zero-knowledge encrypted personal AI companion",
    stack: ["Python", "FastAPI", "SQLite", "Whisper"],
    detail:
      "A calm, encrypted personal AI with a private knowledge library and local voice — away from Big Tech data harvesting.",
    metrics: ["Encrypted memory", "Private library", "Local voice"],
  },
];

// ------------------------------------------------------------------
// 6. Executive FAQ (Chapter /0.5)
// ------------------------------------------------------------------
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
    a: "They are an independent, regulated Swiss financial intermediary (SO-FIT SRO). AI transformation, software engineering and sovereign infrastructure are delivered by Tr4nsform APAC PTE. LTD.; regulated financial services — IBANs, FX, cards, institutional digital assets, API tenant and white-label fintech — are delivered independently by Swiss Fiat AG under Swiss SRO onboarding and compliance.",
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

// ------------------------------------------------------------------
// 7. Configurator options
// ------------------------------------------------------------------
export const CONFIGURATOR = {
  paths: [
    { id: "diy", label: "DIY Blueprint Manual", description: "Buy a feed-ready manual and build it yourself." },
    { id: "guided", label: "Guided Expert Setup", description: "Done-with-you onboarding with a live engineering session." },
    { id: "enterprise", label: "Enterprise Transformation", description: "Done-for-you organization-wide architecture and deployment." },
    { id: "banking", label: "Swiss Banking & Fintech", description: "Plug into regulated Swiss financial infrastructure." },
    { id: "personal", label: "Personal Optimization", description: "Precision systems for founders and principals." },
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
    { id: "2-10", label: "2 – 10 people" },
    { id: "11-50", label: "11 – 50 people" },
    { id: "51-200", label: "51 – 200 people" },
    { id: "200+", label: "200+ people" },
  ],
  timelines: [
    { id: "asap", label: "ASAP — under 2 weeks" },
    { id: "1-3m", label: "1 – 3 months" },
    { id: "3-6m", label: "3 – 6 months" },
    { id: "6m+", label: "6+ months" },
  ],
};
