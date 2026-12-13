# TR4NSFORM

**Sovereign AI & Real Infrastructure** — flagship website for [tr4nsform.org](https://tr4nsform.org).

Transform your organization with sovereign AI and real infrastructure. Buy plug-and-play AI manuals you feed straight to your agents, launch live with our IT architects, or transform your entire company — from always-on private AI servers to Swiss-regulated financial rails.

---

## Stack

- **Zero build step** — semantic HTML5, modular CSS, and ES-module JavaScript. No npm, no bundler.
- **Deploy** — GitHub Pages (see `CNAME`). Push to `main` to go live instantly at `tr4nsform.org`.

```
index.html            — semantic document & section shell
css/styles.css        — design system (Obsidian / Alabaster themes)
js/config.js          — brand, entities & future integration hooks
js/data.js            — all copy, manuals, portfolio, FAQ, configurator options
js/app.js             — theme, canvas, reveals, counters, console, configurator
assets/               — bespoke media (video, imagery, favicon)
```

## Entities

| | |
|---|---|
| **Operating entity** | Tr4nsform APAC PTE. LTD. — Singapore · UEN `202604273G` |
| **Financial infrastructure partner** | Swiss Fiat AG — Lucerne, Switzerland · CHE-311.324.141 · SO-FIT SRO regulated Swiss financial intermediary |

AI transformation, software engineering and sovereign infrastructure are delivered by **Tr4nsform APAC PTE. LTD.** Regulated Swiss financial intermediary services are delivered independently by **Swiss Fiat AG**, subject to Swiss SRO onboarding and compliance.

## Local development

```bash
python -m http.server 8791
# open http://localhost:8791
```

There is no build or install step. Edit the files and refresh.

## Integration hooks

All conversion surfaces route through `js/config.js` (`window.TR4NSFORM_CONFIG`):

- `contact.email` — intake routing (currently `mail@jennitobias.com`)
- `webhookUrl` — when set, the configurator POSTs the brief as JSON (e.g. a Cloudflare Worker)
- `paymentLinks` — per-manual checkout links; populate to turn "Reserve" buttons into direct checkout
- `bookingUrl` — discovery/booking link

Adding a payment processor or webhook later requires **zero UI changes**.

---

© 2026 Tr4nsform APAC PTE. LTD. All rights reserved.
