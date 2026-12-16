# Tr4nsform

Website for [tr4nsform.org](https://tr4nsform.org): organisation transformation through private AI systems, software engineering and infrastructure. (`tr4nsform.me` is the separate longevity and body-optimisation site.)

A single-page pitch on one calm, light surface. No animations, no framework, no build step.

## Stack

- Plain HTML, CSS and a small vanilla JavaScript file. No npm, no bundler.
- No cookies. Fonts (Geist, SIL OFL) are self-hosted in `assets/fonts`. The only third-party request is the cookieless Cloudflare Web Analytics beacon that Cloudflare adds at the edge.
- A Content-Security-Policy meta tag in `index.html` only allows same-origin resources plus that beacon. If you set `webhookUrl`, add its origin to `connect-src`.
- All content lives in `index.html` and is readable without JavaScript.
- Deployed on GitHub Pages (see `CNAME`). A push to `main` goes live at `tr4nsform.org`.

```
index.html        page content and structure
css/site.css      design tokens, layout, responsive rules
js/site.js        menu, tabs, calculator, systems filter, brief form
404.html          not-found page
assets/           favicon, touch icon, social preview image, self-hosted fonts
```

## Page structure

| Section | Purpose |
|---|---|
| Hero | The offer in one sentence, the four layers a client ends up owning, four proof numbers |
| Why Tr4nsform | The usual approach compared with ours |
| What we build | Four building blocks, each with scope, setup time and a blueprint preview |
| Security | Six safeguards that are part of every build |
| How to start | DIY Blueprints, Guided Setup, Enterprise Transformation |
| Model routing | Savings calculator |
| Live systems | 15 production systems, filterable by field |
| Swiss banking | Swiss Fiat AG as independent financial partner |
| For founders and principals | Rave Mechanics and Sanctuary |
| FAQ | Six questions |
| Start your brief | Form that composes an email to the intake address |

## Entities

| | |
|---|---|
| **Operating entity** | Tr4nsform APAC PTE. LTD., Singapore · UEN `202604273G` · 12 Marina Boulevard, Marina Bay Financial Centre Tower 3, Singapore 018982 |
| **Financial partner** | Swiss Fiat AG, Lucerne, Switzerland · `CHE-311.324.141` · SO-FIT SRO regulated Swiss financial intermediary |

AI transformation, software engineering and infrastructure are delivered by **Tr4nsform APAC PTE. LTD.** Regulated financial services are delivered independently by **Swiss Fiat AG**, subject to Swiss SRO onboarding and compliance.

## Local development

```bash
python -m http.server 8791
# open http://localhost:8791
```

## Integration hooks

`CONFIG` at the top of `js/site.js` (also exposed as `window.TR4NSFORM_CONFIG`):

- `email`: intake address the brief form writes to
- `webhookUrl`: when set, the brief is also sent there as JSON
- `savingRate`: share of AI spend the calculator treats as saved

---

© 2026 Tr4nsform APAC PTE. LTD. All rights reserved.
