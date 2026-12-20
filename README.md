# Swarnim Tech — Learn. Build. Innovate.

An original interactive landing page for Swarnim Tech, the educational vertical of Swarnim Inotecs. Four cinematic technology worlds connect learning, building, innovation and long-term future aspirations.

## Quick start

Use Node.js 18+ (no package installation, external API keys or runtime dependencies):

```bash
npm run dev
```

Open http://localhost:4173/. The static site may also be opened using index.html directly. For deployment, host index.html, styles.css, app.js and assets/ together at a static hosting provider. Use HTTPS in production.

```bash
npm run check
```

## Project map

- index.html: semantic landing page, brand navigation, program, pathway, project, vision, and enquiry structure.
- styles.css: theme tokens, responsive layout, layered visual environments, animation timelines, reduced-motion styles.
- app.js: central scene configuration, image preloading, asynchronous scene transitions, swipe/drag and keyboard navigation, parallax, program filters, grade selection, project details and local enquiry preview.
- assets/images: 30 optimized WebP images, including four original generated transparent hero visuals and eight separate floating sprite assets. Remaining images support thumbnails, program and project cards, and editorial content.
- assets/fonts: locally hosted fonts and their open font licenses.
- assets/manifest.json: image asset index.
- server.mjs: local development server (not a production backend).
- tests/static-check.mjs: lightweight static asset and interaction-code assertions.

## Customize

Update the scene configuration near the top of app.js to change text, theme, asset names and primary actions. The visual layers are independently positioned in CSS and JavaScript. Replace the provisional wordmark and logo mark with your approved brand assets. Update the course content and final business details once approved.

This page uses 2.5D raster artwork, transforms, animated lighting and separate parallax objects — no real-time WebGL model or video dependencies.

## Production boundaries

The site is a functioning frontend concept, not a complete LMS or e-commerce application. It has no account, database, payment, CRM or actual admissions backend. The enquiry modal creates only a local preview and downloadable text; it is intentionally not a real booking. Connect a verified server-side enquiry service, consent/privacy workflow, validated curriculum, availability and business contact information before public launch. Imagery is illustrative AI-generated artwork; future aerospace imagery describes aspirations rather than an existing division or service.

See TEST-NOTES.md for actual browser verification and remaining checks.
