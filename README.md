# Gardens — Unit 6 Website Development

A static front-end website prototype for **Gardens**, paired with the updated Pearson BTEC International Level 3 Information Technology **Unit 6: Website Development** Pass criteria workbook (`A.P1`–`C.P6`).

## Project Structure

```text
garden/
├── Gardens_Website/
│   ├── index.html          # Semantic single-page markup
│   ├── styles.css          # Editorial botanical stylesheet (no frameworks)
│   ├── script.js           # Progressive-enhanced interactivity & validation
│   └── assets/             # 5 custom SVG illustrations
│       ├── logo-mark.svg
│       ├── hero-greenhouse.svg
│       ├── oddbox.svg
│       ├── flourish.svg
│       └── cottage.svg
└── Unit_6_Website_Development_Pass_Criteria.docx
```

## Website Features

- **Responsive navigation:** Single `<nav>` tree switching via `ResizeObserver` between inline desktop links and a native `popover="auto"` mobile menu (with CSS Anchor Positioning and offset fallback).
- **Scrollspy:** Uses `scroll-target-group: auto` and `:target-current` with hero underline suppression (`is-at-top`), synced `aria-current`, and an `IntersectionObserver` fallback.
- **Box catalogue:** Subgrid-aligned cards for **Oddbox** (weekly), **Flourish** (quarterly), and **Cottage** (monthly) with live search, delivery-frequency filter chips, empty state, and `aria-live` result counts.
- **Explore & advice:** Numbered activity ledger plus non-exclusive `<details>` gardening guides with an Expand all / Collapse all control (`commandfor`/`command` with click fallback).
- **Enquiry form:** Custom `novalidate` validation with trimmed-value checks, `:user-invalid`/`:user-valid` styling, ARIA live-region announcements, `mailto:` draft generation, and a selectable text fallback when clipboard access is blocked.
- **Accessibility & preferences:** Skip link, semantic landmarks, descriptive alt text, visible focus rings, `prefers-reduced-motion`, `forced-colors`, and print styles.

## Running Locally

No build step, packages, or external CDNs are required.

- **Direct open:** Open `Gardens_Website/index.html` in a modern browser.
- **Local static server (optional):**
  ```bash
  npx serve Gardens_Website
  ```
  or with Python:
  ```bash
  python -m http.server --directory Gardens_Website 4173
  ```

## Notes & Limitations

- The contact form is a front-end prototype targeting the placeholder address `hello@gardens.example` via `mailto:`. Replace it with a real mailbox or server-side handler before production use.
- `Unit_6_Website_Development_Pass_Criteria.docx` documents the Pass criteria (`A.P1`–`C.P6`). External peer reviews (`B.P3`), human usability testing (`C.P5`), and updated plagiarism screenshots should be completed genuinely before final submission.
- Automated checks were run in headless Chrome 159 and Edge 159 (`320 px`–`1440 px`, zero console errors). Manual checks in Firefox, Safari, physical phones, and screen readers (NVDA/VoiceOver) remain recommended.
