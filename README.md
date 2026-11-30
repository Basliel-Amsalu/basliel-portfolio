# Basliel Amsalu — Portfolio

A dark, responsive portfolio with full-stack, AI engineering, and combined profile views. Built with semantic HTML, CSS, and browser-native JavaScript. No framework runtime, build service, analytics, paid API, or external font request is required.

## Run locally

```sh
python -m http.server 4173
```

Open http://localhost:4173. Keep the server rooted in this directory.

## Content

- `data/profile.json` holds the career record transcribed from the supplied resume.
- `data/projects.json` holds projects, evidence links, contribution scope, and honest deployment status.
- The public shortlist includes only entries with `featured: true`, ordered by `order` and capped at four. The full catalog can grow without crowding the portfolio. Select for technical depth, verified behavior, clear contribution scope, and complementary full-stack/AI evidence. Replace weaker or redundant entries as stronger work is completed.
- `app.js` renders role views, project search and category filters, and project detail dialogs.
- `catalog.html` displays every catalog entry; the home page remains limited to four selected projects. Deployment status is shown honestly, and demo links appear only after verification.
- `scripts/build_resumes.py` generates three designed one-page PDFs with role-specific project selections from the same career record. Install the free `reportlab` package to regenerate them. Segoe UI is used when available, with a built-in font fallback.

Existing project descriptions are grounded in the supplied resume and public repository documentation. A repository link does not assert a verified deployment. UI artwork is illustrative, rather than a screenshot or usage claim. New portfolio entries require working code, validation evidence, and a confirmed deployment URL when a demo is advertised.

## Free hosting

GitHub Pages publishes the root of `main`. Every push updates the site. The site uses relative asset paths so it also works under a repository subpath. Use GitHub Pages only for static portfolio/project demos consistent with its usage policies; backend projects need their own free hosting or documented local execution.

## Accessibility

Keyboard-operable profile controls and project filters, native dialogs, visible focus styles, semantic headings, descriptive links, and reduced-motion support are included. Content remains readable if animation is disabled. All animation is decorative.

## Maintenance

Keep project entries factual. Do not publish employer-confidential code, credentials, fabricated metrics, or private scheduling state. Git commits use the locally configured author identity without overrides.
