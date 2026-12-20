# Implementation status

## Implemented locally

- Static Astro portfolio, enhanced on 2026-10-07: a curated home page (hero, now row, six work cards, recent news, selected publications), About (story, path, colleague quotes, problem-solving charts, teaching, skills, honors and certificates, photos), Publications (filters and BibTeX), six case studies (NetBench, guarded orchestration, the Agentic Data Transfer Optimizer, Kona Token Trade, Card Personalization, LoadLens), the CV, and a 404. Retired addresses redirect through `public/_redirects`.
- Menu: Work · Publications · About · CV, visible at every width. One light theme with self-hosted Source Serif 4 and Source Sans 3.
- Interactive pieces, each with a complete static fallback: the NetBench question explorer (HPN-QA served from `/data/hpn-qa-v5.json`), the guarded-orchestration replay, the WORKS26 talk slides (a sideways scroller of 18 WebP slides from the owner's PowerPoint PDF export, which is also downloadable at `/slides/works26-guarded-orchestration.pdf`), the Kafka before-and-after animation, the concurrency-tuning toy on the optimizer page (a labelled illustration with made-up numbers, model in `src/lib/tuning.ts`), publication filters and copy-to-clipboard citations, Codeforces and LeetCode rating charts, and a reading-progress bar with an "On this page" rail.
- The optimizer case study opens with the owner's one-slide summary as an image (`public/img/optimizer-summary-*.webp`, rendered from the owner's PowerPoint export), with full alt text and a caption that explains its baseline.
- Static charts added on 2026-11-10: a four-figure strip on the home page, mini-charts on the optimizer and Kona cards, the optimizer's result range, NetBench question types and its model-by-variant score grid (`src/data/netbench-scores.json`, the paper's Fig. 3, since 2026-11-18), and citations per year on Publications (`src/data/scholar.json`; moved from About on 2026-11-13).
- Scripts are bundled modules under `/_astro/`; the content security policy in `public/_headers` allows scripts and data requests from the site's own origin only, and forbids inline scripts and styles. The validator caps compressed script at 30 KB per page.
- Every figure shown on a page must appear in an approved claim; the static validator fails the build otherwise. Dataset samples, illustrations, SVG drawings, and citation blocks are exempt.
- Typed public content for identity, news, three research records, three projects, five publications with author lists, the NetBench software release, experience, education, five skill groups, honors, certificates, service, and two testimonials, plus snapshots of Codeforces and LeetCode history in `apps/site/src/data/`.
- Research-track identity published from the ledger: Kummer Innovation and Entrepreneurship Doctoral Fellow, the Computer Systems & Networking Lab and advisor, an anticipated August 2029 graduation, and the WORKS26 and IEEE eScience 2026 papers, both presented (eScience in Naples on 2 October 2026, WORKS26 in Chicago on 15 November 2026) and published in IEEE proceedings (WORKS26 in SC26-W, pp. 513–520; eScience pp. 473–479).
- Claims-ledger validation that fails closed when a published record references an unapproved or non-public-safe claim.
- Web CV that prints to one page, and the owner's research résumé as the downloadable PDF (`/Nieb_Hasan_Neom_Resume.pdf`, the owner's 2026-12-07 build with the phone number removed; `/resume.pdf` redirects to it).
- CI for formatting, type/content checks, tests, build validation, browser checks, Lighthouse, dependency review, and weekly report-only audits.
- Pages-only Cloudflare deployment and rollback documentation plus sanitized Slack notification support.

## Deployment

- Source: `github.com/NiebHasan077/my-portfolio`, `main` unprotected by design, secret scanning and push protection enabled.
- Hosting: Cloudflare Pages project `niebhasanneom`, live at `https://niebhasanneom.pages.dev` since 2026-10-05. `siteOrigin` in `apps/site/site.config.mjs` matches it.

## Owner-gated setup remaining

- Enable Dependabot alerts and private vulnerability reporting on the repository; both are off.
- Configure the private Slack webhook and local Codex notifier if desired.
- Review two report-only weekly audits before enabling low-risk draft-fix proposals.

## Held claims

One entry sits in the ledger with `approved: false`, so no published record may reference it and content validation still passes.

- `project-kona-cache-exclusion` records that no Kona Token Trade performance metric is published. It is an exclusion record and stays unapproved permanently.

The two WORKS26 result entries were held from 2026-09-20 until the proceedings were public. The owner approved them on 2026-12-07, citing the published paper:

- `research-guarded-orchestration-measurements` is the orchestration layer's own result: 98.5% feature extraction over 300 cases, and 300 of 300 reliability evaluations.
- `research-guarded-orchestration-backend` is the backend's 87.13% AUC-ROC over 178 classifiers. The page marks it as the prediction models' figure, not the orchestration layer's.

The application domain is covered by the approved `research-guarded-orchestration-domain` entry.

## Claims intentionally withheld

- Kona Token Trade performance metrics and GPA on website pages. The owner chose to keep the caching figure and GPA in the downloadable résumé PDF only; citation counts appear on Publications since 2026-11-13 (on About from 2026-11-10).
- Agentic Data Transfer Optimizer results beyond the headline figures the owner approved on 2026-10-29 (94–98% of the best fixed setting, up to 84.5 Gbps, on CloudLab and an InfiniBand cluster).
- NetBench findings beyond the mean scores. Since 2026-11-18 the site shows the paper's mean-score table (paper under review); paired differences, significance tests, and the rest of the analysis wait until the paper is published.
- Private addresses, phone numbers, test scores, and any unapproved extracurricular detail.

## Local QA baseline

Formatting, TypeScript/content validation, browser tests, production build, internal-link/metadata/sitemap/redirect checks, the visible-wording check, résumé privacy scans, one-page PDF rendering, responsive browser inspection from 320 to 1440 px, and keyboard navigation must pass before review.
