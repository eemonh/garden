# Gardens — Unit 6 Website Development

A static front-end website prototype for **Gardens**, paired with the Pearson BTEC International Level 3 Information Technology **Unit 6: Website Development** Pass criteria documentation (`A.P1`–`C.P6`).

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
├── Activity_1.docx         # A.P1 — Website design principles comparison
├── Activity_2.docx         # B.P2 — Website designs for client requirements
├── Activity_3.docx         # B.P3 — Design proposal review with others
├── Activity_4.docx         # C.P4 & C.P5 — Build, testing & usability evidence
├── Activity_5.docx         # C.P6 — Review against client requirements
├── Unit_6_Website_Development_Pass_Criteria.docx  # Combined reference workbook
├── Unit_6_Pass_Criteria_Audit.md                  # Read-only Pass criteria audit (31 Dec 2026)
└── README.md
```

> Local-only files excluded via `.gitignore`: `Gardens_Website.zip` (packaged copy of `Gardens_Website/`) and `WhatsApp Image *.jpeg` (source specification reference image).

## Coursework Documents

| File | Criteria | Status (per audit) |
| --- | --- | --- |
| `Activity_1.docx` | `A.P1` | Aligned — minor cover, date, and formatting items open |
| `Activity_2.docx` | `B.P2` | Aligned with minor gaps — Figure 1 omits 2 Explore activities and the 4th advice guide |
| `Activity_3.docx` | `B.P3` | Gap — reviewer table rows are blank |
| `Activity_4.docx` | `C.P4`, `C.P5` | Partial — automated tests included; usability checklist and video evidence are blank |
| `Activity_5.docx` | `C.P6` | Partial — cross-references and outdated plagiarism screenshots need updating |

See [Unit_6_Pass_Criteria_Audit.md](Unit_6_Pass_Criteria_Audit.md) for the full breakdown and remediation checklist.

## Website Features

- **Responsive navigation:** Single `<nav>` tree switching via `ResizeObserver` between inline desktop links and a native `popover="auto"` mobile menu (with CSS Anchor Positioning and offset fallback).
- **Scrollspy:** Uses `scroll-target-group: auto` and `:target-current` with hero underline suppression (`is-at-top`), synced `aria-current`, and an `IntersectionObserver` fallback.
- **Box catalogue:** Subgrid-aligned cards for **Oddbox** (weekly), **Flourish** (quarterly), and **Cottage** (monthly) with live search, delivery-frequency filter chips, empty state, and `aria-live` result counts.
- **Explore & advice:** Numbered ledger of 6 community activities plus 4 non-exclusive `<details>` gardening guides with an Expand all / Collapse all control (`commandfor`/`command` with click fallback).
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
- `Activity_1.docx`–`Activity_5.docx` isolate the Pass criteria (`A.P1`–`C.P6`) from the combined reference workbook (`Unit_6_Website_Development_Pass_Criteria.docx`). Before final submission, complete the blank learner details and authenticity declarations, genuine external peer reviews (`B.P3`), human usability testing (`C.P5`), formatting alignment, and fresh plagiarism reports.
- Automated checks were run in headless Chrome 159 and Edge 159 (`320 px`–`1440 px`, zero console errors). Manual checks in Firefox, Safari, physical phones, and screen readers (NVDA/VoiceOver) remain recommended.
