[README.md](https://github.com/user-attachments/files/36873977/README.md)
# Atharva Kulkarni — Product Management & Enterprise AI Portfolio

A lightweight, mobile-first personal portfolio built with semantic HTML5, CSS3, and vanilla JavaScript, hosted on GitHub Pages at **`https://kulkarniatharva218-cmd.github.io/`**.

## Project Structure

- `index.html` — Main single-scroll portfolio (Hero + Impact Metrics, About, Skills, Experience, Filterable Projects & Case Studies, Awards, Education & Certifications, Contact, Footer)
- `css/style.css` — Mobile-first Editorial FinTech design system, responsive breakpoints, and print/accessibility rules
- `js/script.js` — Mobile drawer menu, smooth scrolling, active nav/TOC tracking, domain filtering, copy-to-clipboard email toast, back-to-top button, and subtle reveal animations
- `projects/` — Detailed anonymized case study pages with inline SVG diagrams:
  - `lap-digital-journey.html`
  - `enterprise-ai-suite.html`
  - `executive-reporting-rbi.html`
  - `batch-reconciliation-fix.html`
  - `hrms-greenfield-rollout.html`
  - `project-template.html` *(reusable starter template for adding future case studies)*
- `assets/documents/resume.pdf` — Downloadable résumé PDF
- `assets/images/og-image.png` — 1200×630 Open Graph preview image for LinkedIn/WhatsApp/X link previews
- `.nojekyll` — Ensures GitHub Pages serves static files directly without Jekyll processing

## Adding a New Case Study Later

1. Copy `projects/project-template.html` to a new file such as `projects/my-new-case-study.html`.
2. Replace the bracketed `[PLACEHOLDER]` sections with your anonymized content and update the SVG diagram labels if desired.
3. In `index.html`, duplicate one `<article class="project-card">` block inside `#projects`, update its `data-category`, title, summary, outcome, SVG visual, and `href="projects/my-new-case-study.html"`.
4. Commit and push to GitHub — GitHub Pages updates automatically within ~1–2 minutes.

## Privacy & Confidentiality Note

- No analytics scripts, tracking cookies, or third-party contact forms are used (typography loads via Google Fonts with system fallbacks).
- Employer names, internal subsidiaries, vendor platforms, and commercial figures are generalized on the public site.
- Your phone number is kept **only** inside `assets/documents/resume.pdf` (not printed on the web pages).
