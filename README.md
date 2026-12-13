# TR4NSFORM

**Sovereign AI & Real Infrastructure** — flagship website for [tr4nsform.org](https://tr4nsform.org).

A five-chapter hybrid flagship: an exploded 3D sovereign machine, a sunlit Swiss architectural monolith, a living sovereign OS with a blueprint installer and cost-routing calculator, a Swiss banking editorial ledger, and personal mechanics with a direct executive configurator.

---

## Stack

- **Zero build step** — semantic HTML5, modular CSS, and ES-module JavaScript. No npm, no bundler.
- **Three.js** via `<script type="importmap">` (CDN), with an automatic 2D isometric Canvas fallback if WebGL or the CDN is blocked.
- **Deploy** — GitHub Pages (see `CNAME`). Push to `main` to go live instantly at `tr4nsform.org`.

```
index.html            — semantic document & 5-chapter shell
css/styles.css        — Swiss / Spatial / Carbon token architecture
js/config.js          — brand, entities & future integration hooks
js/data.js            — layers, paths, manuals, topology, systems, FAQ
js/audio.js           — zero-KB procedural Web Audio micro-tactility
js/machine3d.js       — Three.js 5-layer machine + 2D canvas fallback
js/topology.js        — living OS topology, installer simulator, calculator
js/app.js             — theme morphing, ledger, palette, configurator
assets/               — bespoke media (imagery, favicon)
```

## Chapters

| | | |
|---|---|---|
| `/0.1` | spatial-dark | Exploded 3D Sovereign Machine (Three.js) |
| `/0.2` | swiss-daylight | Sunlit Swiss Architectural Monolith |
| `/0.3` | carbon-os | The Living Sovereign OS |
| `/0.4` | swiss-daylight | Swiss Banking & Editorial Ledger |
| `/0.5` | spatial-dark | Personal Mechanics & Configurator |

## Entities

| | |
|---|---|
| **Operating entity** | Tr4nsform APAC PTE. LTD. — Singapore · UEN `202604273G` · 12 Marina Boulevard, Marina Bay Financial Centre Tower 3, Singapore 018982 |
| **Financial infrastructure partner** | Swiss Fiat AG — Lucerne, Switzerland · `CHE-311.324.141` · SO-FIT SRO regulated Swiss financial intermediary |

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
- `webhookUrl` — when set, the configurator POSTs the brief as JSON
- `paymentLinks` — per-manual checkout links
- `bookingUrl` — discovery/booking link

---

© 2026 Tr4nsform APAC PTE. LTD. All rights reserved.
