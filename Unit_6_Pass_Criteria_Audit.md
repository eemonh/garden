# Unit 6: Website Development — Pass Criteria Audit Report

**Project:** `d:\garden`  
**Requirement source:** `WhatsApp Image 2026-12-30 at 7.02.39 PM.jpeg` (Pearson BTEC International Level 3 IT, Unit 6 specification, page 90)  
**Audit date:** 31 December 2026  
**Scope:** Pass criteria only — A.P1, B.P2, B.P3, C.P4, C.P5, C.P6  
**Mode:** Read-only. No project files were changed during the audit.

---

## 1. Files inspected

| Item | Path |
|---|---|
| Requirement source | `WhatsApp Image 2026-12-30 at 7.02.39 PM.jpeg` |
| Website source | `Gardens_Website/index.html`, `styles.css`, `script.js`, `assets/*.svg` |
| Activity 1 (A.P1) | `Activity_1.docx` |
| Activity 2 (B.P2) | `Activity_2.docx` |
| Activity 3 (B.P3) | `Activity_3.docx` |
| Activity 4 (C.P4, C.P5) | `Activity_4.docx` |
| Activity 5 (C.P6) | `Activity_5.docx` |
| Base workbook (reference) | `Unit_6_Website_Development_Pass_Criteria.docx` |
| Packaging | `Gardens_Website.zip` |
| Repo metadata | `.gitignore`, `README.md`, git status |

---

## 2. How the audit was done

- Extracted every DOCX paragraph, table and cover field with `python-docx`.
- Validated all XML parts and package relationships inside every DOCX.
- Exported every DOCX to PDF with local Microsoft Word, then rendered and checked all 42 Activity pages with PyMuPDF.
- Extracted and viewed embedded images (figures, screenshots, plagiarism pages).
- Checked font sizes, fonts and line spacing on paragraphs and table cells.
- Spot-checked website claims against `index.html`, `styles.css` and `script.js`.
- Compared `Gardens_Website.zip` to the live website files with SHA-256.
- Checked reference URLs with HTTP requests.
- Checked `git status`, `.gitignore` rules and the tracked workbook diff.

---

## 3. Pass criteria wording from the JPG (page 90)

| Criterion | Exact wording on specification page 90 |
|---|---|
| A.P1 | Compare the principles of website design used in two websites, including their suitability for the intended audience and intended purpose. |
| B.P2 | Produce designs for a website that meet client requirements. |
| B.P3 | Review the website design proposals with others to identify and inform improvements. |
| C.P4 | Produce a website for an intended audience and test the website for functionality, compatibility and usability. purpose. *(the printed "purpose." is a stray word in the specification)* |
| C.P5 | Test the website for functionality, compatibility and usability. |
| C.P6 | Review the extent to which the website meets client requirements. |

**Learning aim labels on the JPG:**

- A: Understand the principles of website development
- B: Design a website to meet client requirements
- C: Develop a website to meet client requirements

Merit and Distinction criteria (A.M1, A.D1, B.M2, C.M3, BC.D2, BC.D3) are outside the requested Pass-only scope.

---

## 4. Summary verdict table

| File | Criteria | Status | Exact evidence | Missing items |
|---|---|---|---|---|
| `Activity_1.docx` | A.P1 | Aligned | p4 has the exact A.P1 heading. pp4–5 compare RHS and Gardeners' World for purpose/audience, navigation, content, calls to action, accessibility and limits. p5 gives an overall suitability judgement. p6 lists 6 web sources; all URLs returned HTTP 200 on 31 Dec 2026. | Learner details and authenticity declaration blank (pp1–2). Evidence dated 30 Nov 2026, after the cover submission date. Criteria-map wording shortened (p3). Formatting below guidance. |
| `Activity_2.docx` | B.P2 | Aligned, minor gaps | p4 maps 6 client requirements. p5 has Figure 1 sitemap plus design rationale. pp6–8 have Figures 2–6 at 1440×900 and 390×844. p8 has 3 alternative designs. pp8–9 have technical documentation. Code spot-check matches the claims. | Figure 1 omits 2 of 6 Explore activities and the 4th advice guide (p5). Table header orphaned (p8/p9). Criteria-map wording shortened (p3). Learner details blank. Formatting. |
| `Activity_3.docx` | B.P3 | **Gap** | p4 reviewer table has 3 rows, but every reviewer name, role, date, comment, decision and reason is blank (`____`). Only internal "design and build improvements" are listed. | All real reviewer feedback and learner responses. Learner details and declaration. |
| `Activity_4.docx` | C.P4 | Partial | p4 lists 5 implemented-functionality bullets. pp4–5 give automated tests T01–T10 with expected and observed results. Installed Chrome 159.0.8154.113 and Edge 159.0.4402.78 match the stated versions. Code supports the described behaviour. | Usability testing is not evidenced. Compatibility is only Chrome/Edge. Tests dated 30 Dec 2026, after the deadline. T04 cites "Figure 6" from Activity 2 (p4). Figures start at 7 with no 1–6 in this file (pp6–7). Map row quotes C.P4 only and omits C.P5 (p3). Learner details blank. |
| `Activity_4.docx` | C.P5 | Partial | p8 has automated functional tests, but the C.P5 checklist has 6 blank rows. The page only says to insert the usability video filename/link, date, tester role and timestamps. | Completed checklist with date, browser/device and outcome. Real usability video details. Firefox/Safari and physical-phone results. Learner details. |
| `Activity_5.docx` | C.P6 | Partial | p4 reviews 6 client requirements with extent met and limits. p4 has a conclusion and next steps. It honestly states contact is partial and device/audit checks are pending. | Cited evidence is not in this file: Figures 2–6 (Activity 2) and T05–T10 (Activity 4). The "25 brief terms" for T10 are listed nowhere. pp6–14 contain 9 outdated plagiarism screenshots from other drafts, not C.P6. Learner details blank. |
| All five covers / merit scope | Pass-only scope | Aligned | All five maps mark Merit and Distinction columns "Excluded (Pass-only scope)". No file claims a Merit or Distinction criterion as met. | Activity 2 map does not name B.M2. Activity 4 note names only C.M3, not BC.D2/BC.D3. Minor labelling gaps only. |
| All five + base workbook | Formatting and integrity | Partial | p1 dates are 12.07.2026 and 15.09.2026 in all five. p2 carries the Necessary Guidance page. All runs use Times New Roman. A "References" list exists in each file. All XML parts are valid. 0 broken media links. 0 clipped or overflowing pages in 42 rendered pages. | pp1–2 learner name, ID, Edexcel number, signature, date and declaration are blank in all five. Heading sizes 15 and 12.5 pt; tables and captions 10 pt; some bullets and references 10–11 pt. Line spacing is mixed (1.0, 1.15, 1.25, 1.5), not 1.5 throughout. |

**Base workbook note:** `Unit_6_Website_Development_Pass_Criteria.docx` is the combined workbook. Its cover is filled (name: MD. Zarif Khan Tafheem; signed date: 02.09.2026). It contains all criteria and the same 9 old plagiarism pages. Keep it separate from the isolated Activity files.

---

## 5. Detailed per-file findings

### 5.1 Activity_1.docx — A.P1

**Structure**

- 6 pages.
- Cover table row: `1 | A.P1` only.
- Criteria map row: Learning aim A, A.P1 only; Merit and Distinction shown as "Excluded (Pass-only scope)".
- Body contains only A.P1. No leaked Activity 2–5 sections.
- Cover dates: Handout 12.07.2026, Submission 15.09.2026 (match the base workbook).
- Media: 1 image (template logo). No broken links.

**Criterion alignment**

- p4 heading matches the A.P1 wording.
- pp4–5 compare two websites: Royal Horticultural Society and Gardeners' World.
- Comparison table covers:
  - Purpose and audience
  - Navigation and structure
  - Content presentation
  - Calls to action
  - Accessibility and usability
  - Possible limitation
- p5 closes with a direct suitability judgement for both sites and what Gardens borrows.
- p6 references match the body: 2 Pearson sources plus 6 web sources (RHS pages and Gardeners' World pages). All 6 URLs returned HTTP 200 on 31 Dec 2026.

**Gaps and issues**

- Cover p1: learner name, learner ID and Edexcel registration number are blank.
- p2: authenticity declaration name, signature and date are blank.
- p3 and p5: sources "verified on 30 November 2026"; p6: all web sources "accessed 30 November 2026". These dates are after the 15.09.2026 submission date.
- p3 criteria map: A.P1 wording is shortened, and the Learning aim A label is shortened.
- p3 scope note is 10 pt.
- p6 references are 11 pt.
- The comparison has no screenshots or dated evidence of the two sites. The criterion does not strictly demand them, but they would strengthen the evidence.

---

### 5.2 Activity_2.docx — B.P2

**Structure**

- 9 pages.
- Cover table row: `2 | B.P2` only.
- Criteria map row: Learning aim B, B.P2 only; Merit and Distinction excluded.
- Body contains only B.P2. The B.P3 review table found in the base workbook is not present here.
- Cover dates match the base workbook.
- Media: template logo plus Figures 1–6. All present and valid.

**Criterion alignment**

- p4: user requirements table maps all six brief points: modern design, products/services, help and advice, contact, desktop/mobile layout, accessibility.
- p5: Figure 1 site map; text explains the single-page structure and four header links.
- p5: visual design system (palette, fonts, five original SVG plates).
- pp6–8: Figures 2–6 show the completed desktop and mobile designs.
  - Figure 2: 1440×900 desktop hero.
  - Figure 3: 1440×900 box catalogue.
  - Figure 4: 1440×900 advice section.
  - Figure 5: 390×844 mobile hero.
  - Figure 6: 390×844 mobile popover menu open.
- p8: three alternative design options with reasons for the decision.
- pp8–9: technical documentation table for the website build.

**Gaps and issues**

- p5 Figure 1 sitemap does not fully match the website:
  - Explore shows 4 items, but `index.html` (#explore ledger) has 6. Seasonal surveys and online advice talks are missing from the diagram.
  - Advice shows 3 topics, but #advice-guides has 4. The sample monthly checklist is missing.
  - Several labels are shortened ("Checklists", "Plant diary", "Competitions").
- p8/p9: the "Technical documentation" heading and the table header row sit at the bottom of p8. The table body starts on p9.
- p3 criteria map: B.P2 wording is shortened.
- Cover p1 and declaration p2 learner fields are blank.
- Formatting: table text is 10 pt; body spacing is mixed.

---

### 5.3 Activity_3.docx — B.P3

**Structure**

- 5 pages.
- Cover table row: `3 | B.P3` only.
- Criteria map row: Learning aim B, B.P3 only; Merit and Distinction excluded. The scope note names B.M2 as excluded.
- Body contains only B.P3.
- Cover dates match the base workbook.
- Page 5 is mostly empty (References plus a note only).

**Criterion alignment**

- p4 heading matches the B.P3 wording.
- The criterion requires review of the design proposals **with others** to identify and inform improvements.
- p4 contains a 3-row reviewer table template. Every reviewer field is blank:
  - Reviewer name / role / date: blank
  - Feedback: still prompt questions, no real comment
  - Change to consider: generic prompt only
  - Learner response: "Made / not made: ____ Reason: ____"
- p4 bullet list covers internal design and build improvements from automated visual inspection. The text itself says these are "distinct from external human reviewer feedback".
- The document states the table is a blank template because external reviews cannot be fabricated. This is honest, but it does **not** meet B.P3 as it stands.

**Gaps and issues**

- All genuine reviewer feedback is missing. This is the main Pass blocker.
- Cover p1 and declaration p2 learner fields are blank.
- p3 criteria map: B.P3 wording is shortened (omits "the website design" and "identify and").
- p4 body bullets are 10 pt.
- p5 has a red note telling the learner to complete the table. The note is not evidence.

---

### 5.4 Activity_4.docx — C.P4 and C.P5

**Structure**

- 8 pages.
- Cover table row: `4 | C.P4, C.P5`.
- Criteria map row: Learning aim C. Pass column quotes **C.P4 only** and notes the stray "purpose." typo from the specification. C.P5 is not quoted in the map row.
- Body sections: C.P4 (pp4–7) and C.P5 (p8).
- Cover dates match the base workbook.
- Media: template logo plus Figures 7, 8 and 9. All present and valid.

**C.P4 alignment**

- p4: website location `d:\garden\Gardens_Website\` and packaging as `Gardens_Website.zip`. The zip exists and its 8 files match the live source by SHA-256.
- p4: five implemented functionality bullets:
  - responsive single-tree navigation and popover menu
  - live search and frequency filter chips
  - five SVGs and six Explore rows
  - expandable advice accordions
  - box pre-selection and validated email draft
- pp4–5: tests T01–T10 with areas, actions, expected results and observed results.
- p4 states tests ran in Chrome 159.0.8154.113 and Edge 159.0.4402.78. Installed browser versions match exactly.
- p5 lists extra automated checks: scrollspy, Monthly filter, Expand/Collapse all counts, Flourish pre-selection, all 6 images, contrast ratio.
- Figure 7 (p6) matches T03 empty state. Figure 8 (p6) matches T05/T06 error states. Figure 9 (p7) matches T07 draft panel.

**C.P4 gaps**

- Usability testing is not evidenced in this section or under C.P5.
- Compatibility evidence covers only two Chromium browsers (Chrome and Edge). The text itself says Firefox, Safari, a physical smartphone and screen readers are not covered.
- Tests are dated 30 December 2026 (p4 heading, p3 note), after the 15.09.2026 submission date.
- p4 table row T04 observed result cites "(Figure 6)". Figure 6 is in Activity 2 p8, not in Activity 4.
- Activity 4 figures start at Figure 7. There are no Figures 1–6 in this isolated file.
- p3 map row omits C.P5.

**C.P5 alignment and gaps**

- p8 heading matches the C.P5 wording.
- p8 has a 6-row human usability checklist. All six "Record" cells are blank (`Completed / issue: ____` and `Browser/device & result: ____`).
- p8 contains only a red instruction to insert the usability video filename/link, date, browser/device, tester role and timestamps. No video file, link, date or tester detail is present.
- The only real testing evidence is the automated functional test table under C.P4. That covers functionality only.
- Compatibility is limited to Chrome and Edge in headless mode.
- Usability evidence is absent.

**Other issues**

- Cover p1 and declaration p2 learner fields are blank.
- Implemented-functionality bullets are 11 pt. Figure captions are 10 pt.
- Page 7 has only Figure 9 and is mostly empty.
- Page 8 is C.P5 plus References on one page.

---

### 5.5 Activity_5.docx — C.P6

**Structure**

- 14 pages.
- Cover table row: `5 | C.P6` only.
- Criteria map row: Learning aim C, C.P6 only; Merit and Distinction excluded. Scope note names BC.D2 and BC.D3.
- Body: C.P6 review on pp4–5; References and a note on p5; nine full-page plagiarism images on pp6–14.
- Cover dates match the base workbook.

**Criterion alignment**

- p4 heading matches the C.P6 wording.
- p4 opening paragraph states the prototype meets core requirements.
- p4 table reviews six client requirements against extent met and remaining limits:
  - Modern and engaging design — Met in prototype
  - Explain products and services — Met
  - General help and advice — Met at introductory level
  - Allow clients to make contact — Partially met (prototype)
  - Adaptive desktop/mobile layout — Verified in Chrome & Edge 159; device pending
  - Accessibility features — Implemented; formal audit pending
- p4 continues with scope limits (no accounts, payments, database or CMS) and p4–5 gives a conclusion with next steps.
- The review is balanced and admits limits. The content itself addresses the command verb "review".

**C.P6 gaps and issues**

- p4 evidence cites material that is not in this file:
  - "Figures 2–6" — in Activity 2.
  - "T10: 25/25 items" — test is in Activity 4; the list of 25 terms is in no file.
  - "T05–T07", "T08", "T09" — in Activity 4.
- Because Activity 5 is an isolated deliverable, the reader cannot see the cited figures or test table.
- p3 criteria map wording is shortened and changes emphasis.
- Cover p1 and declaration p2 learner fields are blank.
- Conclusion text on p4–5 is 11 pt.
- p5 is mostly empty except References and a note.

**Plagiarism pages (pp6–14)**

- 9 full-page images = 3 SmallSEOTools reports × 3 pages each.
- All scanned on 7 December 2026:
  - Report 1: scanned Dec 07, 2026, 12:37 PM; 1025 words; header "Page 1 of 3".
  - Report 2: scanned Dec 07, 2026, 12:38 PM; 1020 words; header "Page 1 of 3".
  - Report 3: scanned Dec 07, 2026, 12:40 PM; 1025 words; header "Page 1 of 3".
- Each page shows the SmallSEOTools header date "12/07/2026" (US format = 7 December 2026).
- The scanned text is an old combined draft, not any current isolated Activity file. It includes:
  - obsolete wording such as "Service 1–3" and old packaging text
  - lorem ipsum filler paragraphs
- Report 1 page 3 and report 3 page 3 show a red "Result Locked" panel that says "significant plagiarism Found / Go Pro for Remaining text". The scan is truncated.
- Report 2 page 1 shows 74% unique (43 of 58 sentences) despite showing 0% plagiarism. "Unique sentences" is 43/58.
- The reports show no learner name or activity title.
- No scan exists for Activity 3 or for the current Activity 5 text.
- The p5 note admits the pages came from the earlier draft (7 December 2026) and asks for a fresh scan. The outdated pages should not stay in the submission file.

---

## 6. Requirement and scope checks

| Check | Result | Evidence |
|---|---|---|
| Each file has only its own Activity row in the cover table | Pass | A1: `1 / A.P1`; A2: `2 / B.P2`; A3: `3 / B.P3`; A4: `4 / C.P4, C.P5`; A5: `5 / C.P6`. |
| Matching criteria map row | Partial | Rows match the right learning aim, but wording is shortened in A1, A2, A3 and A5; A4 row omits C.P5. |
| Matching body content | Partial | Bodies cover the right criteria only. B.P3 table is empty; C.P5 checklist is empty. |
| Matching References | Pass | Pearson sources in all five; A1 adds the six web sources used in its comparison. No unrelated references found. |
| Zero leaked sections from other Activities | Partial | No body sections leak. But A5 pp6–14 contain old scans of other activities' drafts, and A4/A5 cite figures/tests from other files. |
| Merit/Distinction marked excluded, not claimed | Pass | All five maps show "Excluded (Pass-only scope)". No M/D criterion is claimed as met. Minor naming gaps only. |
| Header dates match the base workbook | Pass | All five: Handout 12.07.2026; Submission 15.09.2026. |
| Body/evidence dates fit the cover dates | Fail | Evidence dates are 30 Nov 2026, 7 Dec 2026 and 30 Dec 2026 — all after 15.09.2026. See section 7.1. |
| No fabricated peer reviews, usability logs or plagiarism screenshots | Pass on honesty | The blank B.P3 table and blank C.P5 checklist are flagged honestly. No invented reviewer names or test logs were found. The old plagiarism scans are real screenshots but are outdated and not for the current text. |

---

## 7. Factual mismatches and broken cross-references

### 7.1 Evidence dates conflict with the cover deadline

Covers state Handout 12.07.2026 and Submission 15.09.2026 in all five files (p1).

| File | Location | Date shown | Problem |
|---|---|---|---|
| Activity 1 | p3 note, p5 body, p6 reference "accessed" dates | 30 November 2026 | 2.5 months after the submission date |
| Activity 4 | p3 note, p4 heading, p5 body | 30 December 2026 | 3.5 months after the submission date |
| Activity 5 | p5 note | "earlier draft (7 December 2026)" | After the submission date |
| Activity 5 | pp6–14 scans | Scanned 7 December 2026, 12:37–12:40 PM; header 12/07/2026 | After the submission date |
| All five | DOCX core properties, modified date | 2026-12-07 | File produced after the submission date |

- Do not backdate or change dates to fit. The learner should confirm the real timeline with the assessor.
- The A1 note says "web source verification dates reflect actual lookup records". This is honest but confirms the date conflict.

### 7.2 Cross-document figure reference in Activity 4

- Activity 4 p4, T04 observed result: "PASS — Enter opens (true), Escape closes (false) and returns focus to Menu (Figure 6)."
- Figure 6 is "Mobile popover menu open at 390 px" in Activity 2 p8.
- Activity 4 has Figures 7–9 only (pp6–7).
- Result: the isolated Activity 4 file cites a figure the reader cannot see, and its figure numbering starts at 7.

### 7.3 Cross-document references in Activity 5

- Activity 5 p4 table cites:
  - "Figures 2–6" (Activity 2, pp6–8)
  - "T10: 25/25 items" (Activity 4; the 25-term list does not appear in any file)
  - "T05–T07", "T08", "T09" (Activity 4, pp4–5)
- Activity 5 contains no figure or test table. Pages 6–14 are only the old plagiarism scans.
- Result: the C.P6 review relies on evidence outside the isolated file.

### 7.4 Outdated and foreign plagiarism pages in Activity 5

- Location: Activity 5 pp6–14 (9 images).
- Three reports, 3 pages each, all 7 December 2026.
- Content is an old combined draft, not the current isolated files.
- The text includes "Service 1–3" placeholder wording and lorem ipsum paragraphs.
- Report 1 p3 and report 3 p3 show a red "Result Locked" panel reading "significant plagiarism Found / Go Pro for Remaining text". The scan is truncated.
- Report 2 p1 shows 74% unique (43 of 58 sentences) even though the plagiarism score shows 0%.
- No learner name or activity title appears.
- No scan covers Activity 3 or the current Activity 5 text.
- The pages leak earlier drafts of other activities into the Activity 5 file and do not evidence the current text.
- The p5 note already says the pages are old and should be replaced. They should be removed before submission.

### 7.5 Figure 1 sitemap does not match the website

- Location: Activity 2 p5, Figure 1.
- Diagram "EXPLORE" lists 4 items: Open gardens, Checklists, Plant diary, Competitions.
- Website `index.html` #explore ledger has 6 items: open gardens, monthly checklists, plant diaries, photographic competitions, seasonal surveys, online advice talks.
- Diagram "ADVICE" lists 3 topics: Greenhouse, Maintenance, Allotment.
- Website #advice-guides has 4: greenhouse tips, garden maintenance advice, allotment jobs, sample monthly checklist.
- Labels in the diagram are shortened versions of the site labels.
- Result: the design diagram is not a fully accurate information architecture of the final site.

### 7.6 Criteria map rows differ from the specification JPG

| File / page | Text in the map row | JPG page 90 wording |
|---|---|---|
| Activity 1 p3 | "Compare website design principles in two websites, including suitability for audience and purpose." | "Compare the principles of website design used in two websites, including their suitability for the intended audience and intended purpose." |
| Activity 1 p3 | Learning aim A: "Principles of website development" | "Understand the principles of website development" |
| Activity 2 p3 | "Produce designs meeting client requirements." | "Produce designs for a website that meet client requirements." |
| Activity 3 p3 | "Review proposals with others to inform improvements." | "Review the website design proposals with others to identify and inform improvements." |
| Activity 4 p3 | Map row quotes C.P4 only; the trailing "purpose." typo is noted | C.P4 wording plus separate C.P5: "Test the website for functionality, compatibility and usability." |
| Activity 5 p3 | "Review extent to which client requirements are met." | "Review the extent to which the website meets client requirements." |

- The body headings in Activity 1 (p4), Activity 2 (p4), Activity 3 (p4), Activity 4 (p4 and p8) and Activity 5 (p4) use the exact wording. The mismatch is in the criteria map rows (p3 in each file).

### 7.7 Code-to-document spot-check — no technical mismatch found

Claims checked against the current website files:

| Claim in Activity 2 / Activity 4 | Source checked | Result |
|---|---|---|
| 5 original SVGs | `assets/` | Confirmed: logo-mark, hero-greenhouse, oddbox, flourish, cottage |
| Semantic landmarks, skip link, hgroup, details/summary | `index.html` | Confirmed |
| CSS custom properties, Grid subgrid, container-type, clamp, dvh/dvw, print, forced-colors | `styles.css` | Confirmed |
| Single-resize nav with popover and anchor positioning with fallback | `index.html`, `styles.css`, `script.js` | Confirmed |
| Scrollspy with `scroll-target-group`, `:target-current`, `is-at-top` and IntersectionObserver fallback | `styles.css`, `script.js` | Confirmed |
| Live search + All/Weekly/Quarterly/Monthly chips + aria-live count + empty state + reset | `index.html`, `script.js` | Confirmed |
| 4 `<details>` advice guides + Expand/Collapse all with Invoker Commands and click fallback | `index.html`, `script.js` | Confirmed |
| `novalidate`, trimmed checks, `:user-invalid`, ARIA sync, live region, `mailto:` and copy fallback | `index.html`, `script.js`, `styles.css` | Confirmed |
| Demo email `hello@gardens.example` | `index.html`, `script.js` | Confirmed |
| 6 `<img>` elements | `index.html` | Confirmed: header mark, hero, 3 box images, footer mark |
| 6 Explore ledger rows | `index.html` | Confirmed |
| T02 search data ("seeds" 3/3, "weekly" 1/3, "flourish" 1/3) | `index.html` card text/data + `script.js` | Consistent with the code |
| T03 "orchid" gives 0/3 | `index.html` content | Consistent: no card contains "orchid" |
| Browser versions Chrome 159.0.8154.113 and Edge 159.0.4402.78 | Installed browsers | Exact match |
| `Gardens_Website.zip` matches source | SHA-256 comparison | All 8 files match |
| Figure 7–9 screenshots match their captions | Extracted images | Confirmed visually |

Claims not independently re-run (not recorded as mismatches):

- "Zero console errors or runtime exceptions".
- Contrast ratio ≥ 5.86:1.
- Automated pass/fail outcomes for T01–T10.
- The "25 required brief terms" for T10 are not listed in any file, so 25/25 cannot be checked.

### 7.8 Open reference links in Activity 1

- All six web URLs in Activity 1 references returned HTTP 200 on 31 December 2026.
- No broken link found.
- The pages' content claims were not fact-checked beyond page availability.

---

## 8. Formatting and integrity checks

### 8.1 DOCX package integrity

- All five Activity DOCX files and the base workbook have 19 XML/relationship parts each.
- 0 invalid XML parts.
- 0 broken relationships or missing media targets.
- Embedded media found and opened:
  - Activity 1: 1 image (template logo)
  - Activity 2: 7 images (logo + 6 figures)
  - Activity 3: 1 image (template logo)
  - Activity 4: 4 images (logo + Figures 7–9)
  - Activity 5: 10 images (logo + 9 plagiarism pages)
- No original document file was modified by the audit.

### 8.2 Rendered page check

Rendered with local Microsoft Word to PDF and checked with PyMuPDF (text bounds, image bounds, page word counts) plus visual review of key pages.

| File | Pages | Overflow / clipped text | Images outside page | Layout notes |
|---|---|---|---|---|
| Activity 1 | 6 | 0 | 0 | Table 5 splits across pp4–5 and repeats its header row. Pages 1–2 template cover/guidance. |
| Activity 2 | 9 | 0 | 0 | p8 ends with "Technical documentation" heading and the table header row; body on p9. pp6–7 are figure-heavy. |
| Activity 3 | 5 | 0 | 0 | p5 has only References plus a red note. |
| Activity 4 | 8 | 0 | 0 | p7 has only Figure 9. p8 holds C.P5 plus References. |
| Activity 5 | 14 | 0 | 0 | p5 has only References plus note. pp6–14 are full-page plagiarism images with no captions. |
| Base workbook | 29 | 0 | 0 | Reference only. |

- No clipped text, cut images or page overflow found in any page.
- Orphan/awkward page breaks are listed in sections 5.2, 5.3, 5.4 and 5.5.

### 8.3 Compliance with page 2 Necessary Guidance

The base workbook page 2 lists these rules:

1. Use 12 point Times New Roman
2. Use a bibliography
3. Use 1.5 spacing
4. Complete the title page and sign the statement of authenticity
5. Submit by the deadline
6. No extra day after the submission date
7. Use appropriate referencing

| Rule | Status | Evidence |
|---|---|---|
| 12 pt Times New Roman | Partial | Font is Times New Roman on all runs. But H1 is 15 pt, H2 is 12.5 pt, most table cells and captions are 10 pt, some bullets and references are 10–11 pt. |
| Bibliography | Present | Each file has a References section at the end. A1: 8 entries; A2–A5: 2 Pearson entries each. Entries are 11 pt. |
| 1.5 spacing | Fail | Body line spacing is mixed: 1.0, 1.15, 1.167, 1.25 and 1.5. Table cells use 0.875–1.25. |
| Title page and authenticity declaration | Fail in Activity 1–5 | p1 learner name, ID and Edexcel number are blank in all five. p2 declaration name, signature and date are blank in all five. The base workbook has the name and signature date filled. |
| Submit by deadline | At risk | Evidence is dated after 15.09.2026. Needs confirmation with the assessor. |
| Referencing | Pass with notes | References listed; web sources in A1 match the URLs checked. No in-text citation style is used. |

### 8.4 Document properties

- All five Activity files:
  - creator: `python-docx`
  - last modified by: `Latiful Hasan Shuvo`
  - title matches the Activity, e.g. "Unit 6: Website Development — Activity 1 (A.P1)"
- Base workbook:
  - creator: `python-docx`
  - last modified by: `Eimon Hossain`
- Visible learner name on the Activity covers is blank. This mismatch is a factual point the learner may need to explain.

---

## 9. Repository and hygiene checks

| Check | Result |
|---|---|
| Website files tracked and clean | Yes. `Gardens_Website/index.html`, `styles.css`, `script.js`, `assets/*` show no local changes. |
| `Gardens_Website.zip` | Exists (26 KB) and its 8 files match the source by SHA-256. It is ignored by `.gitignore` (`*.zip`), so it is not tracked. |
| `.gitignore` rules | Correctly ignore OS files, Office temp files, editor folders, `*.zip`, the WhatsApp reference image, logs and `.env` files. |
| `Activity_1.docx` to `Activity_5.docx` | Untracked (`??`) in git. |
| `Unit_6_Website_Development_Pass_Criteria.docx` | Tracked file is modified (`M`). Diff: binary 1,568,784 → 1,753,120 bytes. |
| README | Accurately describes the project and notes pending peer review, usability testing and fresh plagiarism screenshots. |

Hygiene note: the repo currently has no commit for the five Activity files or the updated base workbook. The old plagiarism pages are also present in the base workbook (pp21–29).

---

## 10. Ranked remediation checklist

### (a) Issues I can fix automatically after approval

1. **Remove the 9 outdated plagiarism images (Activity 5 pp6–14)** and rewrite the p5 note. Pair this with learner item (b)4: the learner must supply a genuine fresh scan.
2. **Fix criteria-map rows** in all five files to quote the JPG p90 wording exactly. Add C.P5 to the Activity 4 map row. Correct the Learning aim A label.
3. **Fix cross-references.**
   - Change T04 "(Figure 6)" in Activity 4 to "(Activity 2, Figure 6)" or embed the figure.
   - Make Activity 5 references explicit ("Activity 2, Figures 2–6"; "Activity 4, T01–T10") or embed the needed evidence.
   - Renumber Activity 4 figures, or add a clear note that numbering continues from Activity 2.
4. **Redraw Figure 1 (Activity 2 p5)** to show all 6 Explore activities, 4 advice guides and labels that match `index.html`.
5. **Formatting pass across all five files.**
   - Set body text and tables to the required size and 1.5 spacing, or confirm with the assessor which smaller sizes are allowed.
   - Keep table headings with their tables (fix the Activity 2 p8/p9 split).
   - Remove orphan or near-empty pages where possible.
   - Add page numbers if wanted.
   - Rename "References" to "Bibliography" if the centre requires that label.
6. **Align document properties** to the learner's name, only after the learner confirms the metadata is wrong.
7. **Stage or commit files** only if asked. No commit or push was done in this audit.

### (b) Items only the learner can supply genuinely

1. **Learner details and declaration:** name, learner ID, Edexcel registration number (if any), and a genuine signature/date on the p2 authenticity declaration for each Activity.
2. **B.P3 real review evidence (Activity 3 p4):** reviewer names, roles and dates; real comments; changes made or not made with reasons; learner responses. Internal build changes do not replace review with others.
3. **C.P5 real usability and compatibility evidence (Activity 4 p8):** completed 6-row checklist with date, browser/device and outcome; recorded video filename/link with date, tester role and key timestamps; test in Firefox/Safari and on a real phone.
4. **Fresh plagiarism report** after final edits, made with the learner's own text and name. The report must cover the current Activity files and must be unlocked, not a truncated free scan. I can attach it but cannot create it.
5. **True timeline and authorship confirmation:** explain the after-deadline evidence dates (30 Nov 2026, 7 Dec 2026, 30 Dec 2026) and the recorded "Latiful Hasan Shuvo" editor metadata. Do not backdate anything.
6. **Confirm the T10 term list and rerun browser tests** if the centre requires them. Confirm whether A1 needs dated screenshots of the two live websites.

---

## 11. Limitations of this audit

- I did not re-run the automated browser tests, contrast measurements, console-error checks or screen-reader tests.
- I did not verify live RHS/Gardeners' World page content beyond URL status and the statements in Activity 1.
- I did not view every rendered page individually; I auto-checked all 42 Activity pages and viewed the key cover, table, figure and attachment pages.
- Pass/fail status reflects only the Pass criteria and the evidence present in the files. Merit and Distinction criteria were not assessed.
- No project files were changed. Temporary audit files created outside the project were removed.
