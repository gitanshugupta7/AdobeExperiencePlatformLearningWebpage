# Experience Architect — Learn by Building

An independent, use-case-driven learning studio for Adobe Experience Platform (AEP), Tags, Web SDK, Real-Time CDP, Customer Journey Analytics (CJA), and related activation workflows.

This is not an official Adobe product, certification course, or production-ready implementation toolkit.

## What's included

- 14 business scenarios, spanning event collection, XDM, identity, ingestion, audiences, destinations, governance, Query Service/Data Distiller, CJA, operations, journey design and a capstone.
- 42 no-license practice steps, 76 platform implementation steps, 14 knowledge checks, and 28 skill drills.
- Five interactive local simulations: XDM event construction, profile merge and identity graph concepts, consent/activation decisions, data reconciliation, and attribution.
- Search, category and status filtering, saved cases, personal case notes, local progress, exports, shareable deep links, and responsive light/dark themes.
- A knowledge base with the original architecture/reference material, practice dataset guidance and official Adobe documentation links.

The local simulations execute only in the browser. No Adobe credentials are accepted, no events are sent to Adobe, and no external analytics or tracking scripts are embedded. The platform implementation track requires independently authorized access to the relevant products and a development sandbox.

## Open locally

Open `index.html` in a recent browser after extracting the archive. No package installation, backend, or build step is needed. A local web server is recommended for consistent web-storage and clipboard behavior:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. The app uses hash routes, so direct case links work even on basic static hosting.

## Publish on GitHub Pages

1. Create a GitHub repository, preferably named `experience-architect`.
2. Upload the **contents** of this folder to the repository root (including `.nojekyll`). Commit to the `main` branch.
3. In repository settings, open **Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, and save.
5. When deployment finishes, open the URL listed in the Pages settings and test a direct case link, the lab pages, and mobile navigation before sharing it.

Reference: [GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Application shell, accessible navigation, metadata, footer disclosure |
| `styles.css` | Adobe-inspired red accents, independently designed interface, theme tokens, responsive layout |
| `content.js` | Editable curriculum (cases, practice steps, quiz answers, drills, references) |
| `app.js` | Hash routing, state, search, progress, notes, simulation logic |
| `favicon.svg` | Original abstract project mark (not the Adobe logo) |
| `.nojekyll` | Direct static deployment on GitHub Pages |

## Data and privacy

Learner state uses browser local storage. There is no account, database, external telemetry or synchronization across devices. The progress page allows learners to download or erase their local learning record. Private notes should not include personal, employer, client or production environment information. The simulations use fictional sample identifiers and data.

## Suggested learning method

1. Start with a business scenario and read the architecture rationale.
2. Complete the local challenge and try the related simulation.
3. If you have authorized platform access, follow the implementation checklist.
4. Validate the output, document design trade-offs, and answer the knowledge check.
5. Save evidence or a sanitized architecture decision record for your own portfolio.

Do not represent offline simulations as real customer implementations or Adobe certifications.

## Disclaimer and publication review

Created using combined practical experience and AI assistance. Use carefully: the content can contain incomplete, simplified or outdated examples. Verify technical details, licensing, guardrails, and security requirements in official Adobe documentation before applying anything in a real environment. The included simulations are conceptual teaching models, not substitutes for Adobe's actual service behavior.

Adobe and its product names belong to their respective owners. This site is independent and is not affiliated with or endorsed by Adobe. The visual design is inspired by Adobe's red accent and creative-tool aesthetic, but uses an original identity.

Before public release, confirm that you have the right to publish the underlying material, and choose a suitable reuse license. No third-party or former employer authorization is implied. No license grant has been automatically added.

## Quality assurance

The JavaScript was syntax-checked, curriculum and internal routes were validated, and application route-generation / simulation / progress logic was exercised in a lightweight mocked DOM. A full desktop and mobile browser regression test remains recommended before release.
