# jeff-w

A detailed CV and biography page for **Jeffrey B. Widdison**, Senior Counsel at FisherBroyles, LLP and a North Carolina State Bar Board Certified Specialist in Immigration Law.

**Live site:** https://tyler-widd.github.io/jeff-w/

> **Research note:** The original request referred to Jeff as an “integration attorney.” Public records identify him as an **immigration attorney**; no source uses the phrase “integration attorney.” The project interprets the request as a biography/CV for Jeff Widdison, immigration lawyer. See [RESEARCH.md](RESEARCH.md) for the full research trail.

## What is in this project

- A polished, responsive single-page CV/bio with an editorial legal aesthetic
- Official FisherBroyles headshot, cropped and optimized for the web (WebP + JPEG fallback)
- Detailed sections: profile, practice areas, career timeline, credentials and education, publications, speaking engagements, press, and contact information
- A downloadable six-page A4 PDF CV generated from the page’s print stylesheet
- A custom 1200×630 social sharing card
- A “Sources & verification notes” disclosure on the page with research provenance and photo-use notes
- Self-hosted fonts (no third-party runtime dependencies), accessible markup, reduced-motion support, print styles, and a scroll-aware mobile menu
- JSON-LD `Person` structured data and Open Graph/Twitter metadata

## Page contents

| # | Section | Highlights |
|---|---------|------------|
| — | Hero | Name, position, headshot, certification badge, primary actions |
| — | Career at a glance | Board certification, bar admission, EOIR service, State Bar committee |
| 01 | Profile | Narrative biography and “At a glance” facts |
| 02 | Practice | Six practice cards: employment-based, consular/visas, family/naturalization, removal defense, appeals/federal litigation, employer sanctions |
| 03 | Experience | Six-role timeline from DOJ EOIR (2006) to FisherBroyles (2024–present) |
| 04 | Credentials & Education | Education, bar and court admissions, board certification, memberships, service, languages |
| 05 | Writing & Speaking | Selected writing/commentary, presentations, and press |
| 06 | Contact | Published professional contact details and firm/LinkedIn links |
| — | Sources | Ten cited sources, verification notes, headshot provenance, and disclaimers |

## Project structure

```text
jeff-w/
├── index.html                              # Semantic page markup + metadata + JSON-LD
├── styles.css                              # Design system, responsive layout, print/CV styles
├── script.js                               # Mobile nav, scrollspy, reveal animations, sources toggle
├── README.md                               # This file
├── RESEARCH.md                             # Research findings, verification, and source notes
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── docs/
    │   └── jeffrey-widdison-cv.pdf         # Downloadable 6-page A4 CV
    ├── fonts/
    │   ├── inter-normal.woff2
    │   ├── source-serif-4-normal.woff2
    │   └── source-serif-4-italic.woff2
    └── images/
        ├── favicon.svg
        ├── jeffrey-widdison-headshot.jpg       # 1240×1800 JPEG fallback
        ├── jeffrey-widdison-headshot-960.webp  # 960px WebP
        ├── jeffrey-widdison-headshot-640.webp  # 640px WebP
        └── og-card.jpg                         # 1200×630 social preview
```

## Local preview

No build step is required. Serve the folder with any static server:

```bash
cd jeff-w
python3 -m http.server 4173
# open http://127.0.0.1:4173/
```

Opening `index.html` directly from disk also works, though a local server better matches GitHub Pages.

## Updating the PDF CV

The PDF is generated from the site’s `@media print` rules at A4 size using headless Chromium. If you change the page content, regenerate the PDF with Playwright:

```js
// Example: rebuild assets/docs/jeffrey-widdison-cv.pdf
// Requires Playwright + Chromium; run while the local server is running.
const { chromium } = require('playwright');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.evaluate(async () => {
  await document.fonts.ready;
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  document.getElementById('sources-details').open = true;
});
await page.emulateMedia({ media: 'print' });
await page.pdf({
  path: 'assets/docs/jeffrey-widdison-cv.pdf',
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
});
await browser.close();
```

The print stylesheet uses explicit page breaks so the CV lays out as six clean pages: header/profile, practice, experience, credentials, writing & speaking, contact and sources.

## Deployment

The site is deployed with **GitHub Pages** from the `main` branch, repository root:

- Repository: https://github.com/Tyler-widd/jeff-w
- Site: https://tyler-widd.github.io/jeff-w/

Because all asset paths are relative, the site works from the `/jeff-w/` project subpath without a custom domain or build configuration.

## Research and content standards

- Primary sources are FisherBroyles’ official profile and biography PDF (updated April 3, 2025).
- Role dates for 2006–2024 come from Jeff’s public LinkedIn profile and are labeled as such on the page.
- AILA membership since 2009 and Spanish capability come from the AILA lawyer directory; Spanish fluency is corroborated by WilmingtonBiz (2015).
- FisherBroyles lists his current title as **Senior Counsel**; LinkedIn uses “Counsel.” The page follows the firm’s current official title.
- Personal home addresses and other non-professional details found on third-party directories were deliberately excluded. Only published professional contact channels are shown.
- The 2025 FisherBroyles alert is labeled **Firm commentary** and described as naming Jeff as a contact, not as authored by him.

## Headshot and attribution

The black-and-white portrait is FisherBroyles’ published web headshot, cropped to the portrait area and converted to WebP/JPEG for this page. Copyright remains with FisherBroyles, LLP or the original photographer. It is used for identification with visible credit and a source note; contact the rights holder for reuse beyond this profile.

The typography uses **Source Serif 4** and **Inter**, both licensed under the SIL Open Font License 1.1, self-hosted from Google Fonts.

## Disclaimer

This is an independent research and CV page. It is not an official publication of FisherBroyles, LLP, the North Carolina State Bar, or the American Immigration Lawyers Association, and it is not legal advice. Information is believed accurate as of **December 22, 2026**.
