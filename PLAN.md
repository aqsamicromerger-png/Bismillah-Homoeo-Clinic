# Bismillah Homeopathic — Website Plan (v2, final roadmap for approval)

Prepared 13 Dec 2026. Updated the same day with Aqsa's confirmed details. No site code has been written yet; only the npm dependencies are installed and `CLAUDE.md` is created.

## Confirmed details (v2)

| Item | Status |
|---|---|
| Practitioner | Syed Aamir Hassan Sami |
| Qualification | DHMS (Diploma in Homoeopathic Medical System) |
| Experience | 10+ years |
| Clinic | Bismillah Homeopathic, online consultations only |
| WhatsApp | 0300 2795168 |
| Palette | Forest green, sage green, ivory, subtle gold (approved) |
| Architecture | 4 main pages: Home, About Us, Services, Contact / Book Online Consultation (redesign, 13 Dec 2026; replaces the earlier 11-page plan) |
| Consultation hours | 10:00 AM – 1:00 PM (PKT), consultation by call |
| Consultation fees | **To be confirmed**, not shown on site |
| Health concerns list | **To be finalised** |
| Language | English first, Urdu-ready architecture |

**How the pending items are handled:**
- **Hours:** shown on Consultation, Contact, footer and FAQ as "10:00 AM – 1:00 PM (PKT), consultation by call".
- **Fees:** not shown. Where a visitor would expect them, the copy says "Please message us on WhatsApp for current consultation fees." Config fields exist but stay empty, and the components hide them when empty, so adding them later is a one-line change.
- **Health concerns:** the `/health-concerns` index and `[slug]` detail templates are built and tested with sample entries marked `draft: true`. Drafts are never rendered in production, so until the list is finalised the index shows a short invitation to describe any concern on WhatsApp. The home "concerns" section is hidden while the list is empty.
- **Urdu:** see section 5. Copy lives in `src/content/en`, layout uses RTL-safe logical utilities, and `lang`/`dir` come from a locale config.

## 0. Starting point and research notes

**Project folder:** `C:\Users\PMLS\Desktop\Homoeopathic Website` is empty. There is no `CLAUDE.md` yet, so the project instructions in project settings are the source of rules. Stage 1 of the roadmap creates a `CLAUDE.md` that records them for future work. Node 25.2.1 and npm 11.0.0 are installed.

**Reference site (masood.com.pk), structure only.** It is a pharmaceutical brand site rather than a clinic site. What it does well, and what we take from it as *ideas*:

- Clear grouped navigation with dropdowns (About, Media, Process, Contact).
- A floating contact button that stays on screen.
- Bilingual (English/Urdu) content, which matters for a Pakistani audience.
- A three-column footer grouping links by theme, plus social links.
- Heritage and trust messaging (mission, vision, process).

What it lacks, and where our clinic site will do better:

- No consultation or appointment flow. Ours is built around **online consultation via WhatsApp**.
- No "how it works" path for a new patient.
- No conditions/health-concerns pages.
- Heavy image-banner hero. Ours uses a calm, typographic hero with a single strong call to action.

We will not reuse any of its text, images, logo, colours or layout.

**Content rules we will follow:** only the confirmed details above are published. No invented achievements, patient counts, testimonials, reviews or cure claims. Every health-related page carries a medical disclaimer.

---

## 1. Website architecture

### Sitemap

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Trust, explain online consultation, push to WhatsApp booking |
| `/about` | Practitioner Profile | Syed Aamir Hassan Sami, DHMS, 10+ years' experience, approach to online care |
| `/about-homeopathy` | About Homeopathy | Neutral, educational explanation of what homeopathy is |
| `/online-consultation` | How Online Consultation Works | Step-by-step process, what to prepare (timings and fees via WhatsApp until confirmed) |
| `/health-concerns` | Health Concerns (index) | Grid of areas commonly consulted for, grouped by category |
| `/health-concerns/[slug]` | Single concern | Short educational overview, "book a consultation" CTA, disclaimer |
| `/book-appointment` | Book Appointment | Short form that opens WhatsApp with a pre-filled message |
| `/faq` | FAQ | Accordion of common questions (online process, timing, privacy) |
| `/contact` | Contact | WhatsApp details and button, online-only note, no address (hours added once confirmed) |
| `/privacy-policy` | Privacy Policy | How data is (not) stored |
| `/terms` | Terms and Medical Disclaimer | Disclaimer that the site is not emergency or diagnostic advice |
| `not-found` | 404 | Branded, with links back |

A blog (`/articles`) is listed as an **optional phase 2** item, since it needs real written content.

### Home page sections (in order)

1. **Hero**: brand line, one-sentence promise ("Personal homeopathic consultation, online, from wherever you are"), primary CTA "Book on WhatsApp", secondary CTA "How it works". Soft botanical illustration, no stock-doctor photo.
2. **Trust strip**: confirmed facts only: "DHMS qualified", "10+ years' experience", "Online consultations only", "Appointments via WhatsApp".
3. **How it works**: 4 steps (Send a message, Share your history, Consultation, Follow-up).
4. **Health concerns preview**: 6–8 category cards linking to `/health-concerns`. Hidden until the list is finalised.
5. **Practitioner profile (teaser)**: Syed Aamir Hassan Sami, DHMS, 10+ years' experience, an elegant monogram portrait frame (no photo unless one is supplied), short approach statement, link to `/about`.
6. **Why online consultation**: benefits (no travel, flexible timing, privacy).
7. **FAQ preview**: 4 questions, link to full FAQ.
8. **Final CTA band**: deep forest-green band with WhatsApp button.
9. **Footer**.

### Global elements

- **Header**: logo, nav (Home, About, Homeopathy, Health Concerns, Consultation, FAQ, Contact), "Book Appointment" button. Sticky with a subtle blur once scrolled; mobile slide-in drawer.
- **Floating WhatsApp button**: bottom-right on every page, with accessible label.
- **Footer**: brand + short line, quick links, health-concern links, contact (WhatsApp), legal links, disclaimer line, copyright.

### Appointment flow (no patient data stored)

1. Patient fills a short form: name, age (optional), city/country, preferred day/time, main concern (short text). Validated with React Hook Form + Zod.
2. On submit, the site builds a WhatsApp message and opens `https://wa.me/923002795168?text=...`.
3. **Nothing is sent to a server or saved.** No database, no email service, no analytics on form fields. The privacy policy says this plainly.

The WhatsApp number is stored in one config file in international format (`923002795168`) and displayed as `0300 2795168`.

### SEO

- Per-page `metadata` (title template "%s | Bismillah Homeopathic", description, Open Graph, canonical).
- `sitemap.ts`, `robots.ts`, Open Graph image generated with `opengraph-image.tsx`.
- JSON-LD: `MedicalBusiness`/`Physician` with only verified details, plus `FAQPage` on the FAQ.
- Health-concern pages statically generated with `generateStaticParams`.

---

## 2. Page and component structure

### Layout components (`components/layout`)
`Header`, `MobileNav`, `NavLink`, `Footer`, `FloatingWhatsApp`, `SkipToContent`, `Container`, `Section` (consistent vertical spacing and optional background tone).

### UI primitives (`components/ui`)
`Button` (variants: primary, secondary, outline, ghost, whatsapp; sizes sm/md/lg; renders as link or button), `Card`, `Badge`, `Heading` / `Eyebrow`, `Accordion`, `Input`, `Textarea`, `Select`, `FormField` (label, hint, error, ARIA wiring), `Divider` (with small leaf ornament), `Icon` wrapper around Lucide.

### Motion components (`components/motion`)
`FadeIn`, `Stagger`, `RevealOnScroll`. All respect `prefers-reduced-motion`. Animations are short (200–500 ms), opacity and small translate only.

### Section components (`components/sections`)
`Hero`, `TrustStrip`, `HowItWorks`, `ConcernsGrid`, `PractitionerTeaser`, `WhyOnline`, `FaqPreview`, `CtaBand`, `PageHero` (inner page header with breadcrumb), `Disclaimer`.

### Feature components (`components/features`)
`AppointmentForm` (client component), `ConcernCard`, `StepCard`, `FaqList`, `Breadcrumbs`.

### Page composition (examples)

- **Home**: Hero, TrustStrip, HowItWorks, ConcernsGrid, PractitionerTeaser, WhyOnline, FaqPreview, CtaBand.
- **Health concern detail**: PageHero, overview text, "What to share in your consultation", CtaBand, Disclaimer, related concerns.
- **Book Appointment**: PageHero, AppointmentForm alongside a "What happens next" panel and privacy note.

Server components by default; only the header menu, form, accordion and motion wrappers are client components.

---

## 3. Branding and logo concept

**Brand personality:** calm, trustworthy, caring, traditional roots presented in a modern way.

**Logo concept (original, built as SVG):**
- **Mark:** a single stylised leaf whose central vein curves into a gentle crescent, set inside a soft rounded-arch shape. The leaf speaks to natural medicine; the crescent and arch give a subtle nod to "Bismillah" without using religious calligraphy as decoration. Drawn in forest green with a thin gold vein line.
- **Wordmark:** "Bismillah" in an elegant serif (Cormorant Garamond, semibold), with "HOMEOPATHIC" below in small, widely letter-spaced sans (Manrope), in sage.
- **Variants:** horizontal (header), stacked (footer, social), mark-only (favicon, WhatsApp avatar), and a white version for the green CTA band.
- **Tagline options** (Aqsa to choose): "Gentle care, consulted online" / "Personal homeopathic care, wherever you are" / "Natural care, one conversation at a time".

**Visual language:** generous white space, soft rounded corners (12–20 px), thin gold hairlines and small leaf ornaments as dividers, botanical line illustrations instead of generic stock photos. Photography, when used, is calm natural imagery (leaves, herbs, light) from licence-free sources, optimised with `next/image`.

---

## 4. Colour palette and typography

### Colours (light theme only)

| Token | Hex | Use |
|---|---|---|
| `forest-900` | `#0F2E22` | Deepest text on light, footer background |
| `forest-700` | `#1F4D3A` | **Primary brand**, buttons, headings |
| `forest-600` | `#2A634B` | Hover states |
| `sage-500` | `#7FA38A` | Secondary accents, icons |
| `sage-200` | `#D5E3D8` | Borders, soft fills |
| `sage-50` | `#F3F7F3` | Alternate section background |
| `ivory` | `#FBFAF6` | Page background (warmer than pure white) |
| `white` | `#FFFFFF` | Cards |
| `gold-500` | `#B8954A` | Subtle accents, hairlines, icons (never body text on white) |
| `gold-100` | `#F4ECD8` | Badge backgrounds |
| `ink-700` | `#2E3A34` | Body text |
| `ink-500` | `#5E6B64` | Secondary text |
| `whatsapp` | `#25D366` | WhatsApp button icon accent only |

All text/background pairs will be checked for WCAG AA contrast (for example forest-700 on ivory and white on forest-700 both pass comfortably). Colours are defined once as Tailwind v4 `@theme` tokens in `globals.css`.

### Typography (Google Fonts via `next/font`, self-hosted, no layout shift)

- **Headings:** Cormorant Garamond (600/700), elegant serif for a premium feel.
- **Body and UI:** Manrope (400/500/600), clean and very readable on mobile.
- **Urdu (future update):** Noto Nastaliq Urdu, loaded only on Urdu routes.

**Type scale (fluid with `clamp`):** Display 44–64 px, H1 36–48, H2 28–36, H3 20–24, body 16–18 with 1.7 line height, small 14.

---

## 5. Folder and file structure

```
bismillah-homeopathic/
├─ CLAUDE.md                    project rules for future work
├─ public/
│  ├─ logo/ (logo.svg, logo-white.svg, mark.svg)
│  └─ images/ (optimised botanical images)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx             fonts, header, footer, floating WhatsApp
│  │  ├─ page.tsx               home
│  │  ├─ globals.css            Tailwind v4 + @theme tokens
│  │  ├─ about/page.tsx
│  │  ├─ about-homeopathy/page.tsx
│  │  ├─ online-consultation/page.tsx
│  │  ├─ health-concerns/page.tsx
│  │  ├─ health-concerns/[slug]/page.tsx
│  │  ├─ book-appointment/page.tsx
│  │  ├─ faq/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ privacy-policy/page.tsx
│  │  ├─ terms/page.tsx
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
│  ├─ components/
│  │  ├─ layout/  ui/  motion/  sections/  features/
│  ├─ config/
│  │  ├─ site.ts                brand, practitioner, WhatsApp, hours/fees (empty until confirmed)
│  │  ├─ i18n.ts                locales (en now, ur later), default locale, dir
│  │  └─ navigation.ts
│  ├─ content/
│  │  └─ en/                    all English copy, typed (ur/ mirrors this later)
│  │     ├─ home.ts, about.ts, consultation.ts, legal.ts ...
│  │     ├─ concerns.ts         health-concern data (draft flag until finalised)
│  │     ├─ faqs.ts
│  │     └─ steps.ts
│  ├─ lib/
│  │  ├─ whatsapp.ts            build wa.me links and messages
│  │  ├─ seo.ts                 metadata helpers, JSON-LD
│  │  ├─ validation.ts          Zod schemas
│  │  └─ utils.ts               cn() class helper
│  └─ types/index.ts
├─ eslint.config.mjs, prettier config, tsconfig.json, next.config.ts
└─ package.json
```

All contact details live in `src/config/site.ts`, so changing the number or adding hours and fees is a one-line edit.

**Urdu readiness:** pages read copy through a small `getContent(locale)` helper instead of hard-coded strings; spacing uses logical utilities (`ms-`, `pe-`, `text-start`) so the layout mirrors correctly in RTL; `<html lang dir>` comes from `i18n.ts`. Adding Urdu later means adding `content/ur`, a `[locale]` route segment and the Urdu font, without redesigning components.

---

## 6. Required dependencies

Latest versions checked on npm today.

**Core**
- `next` 16.5.x, `react` / `react-dom` 19.3.x, `typescript`
- `tailwindcss` 4.3.x with `@tailwindcss/postcss`

**UI and interaction**
- `motion` 15.x (Motion for React, imported from `motion/react`)
- `lucide-react` (icons)
- `clsx` + `tailwind-merge` (class merging for reusable components)

**Forms**
- `react-hook-form` 7.x, `zod` 4.x, `@hookform/resolvers`

**Dev tooling**
- `eslint` + `eslint-config-next`, `prettier` + `prettier-plugin-tailwindcss`

**Not included:** no database, no paid services, no analytics, no email provider, no CMS. Anything like that would be asked about first.

---

## 7. Final development roadmap

Each stage ends with `npm run lint`, `npm run typecheck`, `npm run build`, and a layout check at 375, 768 and 1440 px. I report after each stage before moving on.

| Stage | Work | Result to review |
|---|---|---|
| **0. Preparation (done)** | Dependencies installed, `CLAUDE.md` created, plan updated with confirmed details | This document |
| **1. Project setup (done)** | Next.js App Router config, TypeScript strict, Tailwind v4 tokens (approved palette), fonts, ESLint/Prettier, `site.ts` with confirmed details, `i18n.ts` (English, Urdu-ready) | Blank app that builds cleanly |
| **2. Design system and logo (done)** | Original SVG logo (horizontal, stacked, mark, white), favicon, Button, Card, Badge, headings, form fields, Section/Container, motion wrappers, private `/styleguide` preview page | Logo and component preview |
| **GitHub setup (next, needs approval)** | Install and sign in to GitHub CLI (Aqsa signs in herself), `git init`, review `.gitignore`, write README.md, show the full file list for review, then on approval: initial commit, create private repo, add `origin`, push to `main` | Private GitHub repository |
| **3. Layout shell** | Sticky header with mobile drawer, footer, floating WhatsApp button, skip link, branded 404 | Navigable site shell |
| **4. Home page** | Hero, trust strip (confirmed facts only), how it works, practitioner teaser, why online, FAQ preview, CTA band; concerns section built but hidden until the list is final | Full home page |
| **5. Inner pages** | Practitioner Profile, About Homeopathy, Online Consultation, Health Concerns (index + detail templates), FAQ, Contact, Privacy Policy, Terms and Medical Disclaimer | All 11 pages |
| **6. WhatsApp appointment form** | Book Appointment form with Zod validation, pre-filled `wa.me` message to 0300 2795168, confirmation state, privacy note; nothing stored | Working booking flow |
| **7. SEO and performance** | Metadata on every page, sitemap, robots, Open Graph image, JSON-LD with confirmed details only, image optimisation, Lighthouse target 90+ | Lighthouse results |
| **8. QA and polish** | Accessibility (keyboard, focus, contrast, labels), responsive check on all pages, content proofreading against the "no invented claims" rule, final clean build | Ready-to-deploy build |
| **9. Deployment preparation** | `.env.example` (only `NEXT_PUBLIC_SITE_URL`, no secrets), production checks (security headers, `robots` allowing indexing only in production), README deploy section, hosting options compared (for example Vercel free tier connected to the private repo), domain checklist. Nothing is deployed or paid for without approval | Deployment checklist |

After GitHub setup, each finished stage ends with a proposed commit (file list and summary) that is pushed only after Aqsa approves it.

**Later updates (when information is ready):** add consultation fees and days, publish the finalised health-concerns list, add the Urdu version, deployment and custom domain (would be discussed first).

---

## 8. GitHub integration plan

**Current state (checked 13 Dec 2026):** Git 2.54 is installed. GitHub CLI (`gh`) is **not installed**. The project folder is not a Git repository yet.

**Repository:** `Bismillah Homoeo Clinic`, **private**, default branch `main`. GitHub does not allow spaces in repository names and converts them to hyphens, so the repository will be `Bismillah-Homoeo-Clinic` (the display description can still read "Bismillah Homoeo Clinic").

**Workflow**
1. Git installed: confirmed.
2. Install GitHub CLI (`winget install --id GitHub.cli`), then Aqsa runs `gh auth login` and signs in herself in the browser. I never handle passwords or tokens.
3. Run `git init -b main` in the project folder.
4. Review `.gitignore` (already created): `node_modules`, `.next`, `out`, `build`, `.env*`, `*.tsbuildinfo`, `next-env.d.ts`, OS files. Add logs, `*.pem`, `.vercel` and editor folders.
5. Write a professional `README.md`: overview, stack, getting started, scripts, folder structure, configuration (`src/config/site.ts`), privacy approach, deployment notes.
6. Scan every file to be committed for secrets and personal data; show Aqsa the complete file list and a summary.
7. **Only after Aqsa approves:** initial commit.
8. Check that no repository with this name exists on her account. If one exists, stop and ask.
9. Create the repository as private (`gh repo create Bismillah-Homoeo-Clinic --private --source . --remote origin`).
10. Push to `main` and confirm the repository is private.

**Safety rules:** never overwrite an existing repository, never make it public without permission, never commit or push without showing the changes and getting approval, never commit credentials, secrets or patient information, and do not modify unrelated files.

---

## Still pending from Aqsa (does not block building)

1. Consultation fees, and which days consultations are available (only hours are confirmed).
2. The final health concerns/services list.
3. A short bio or personal statement in the practitioner's own words, and a photo if wanted. Until then the profile uses only the confirmed facts and neutral, non-promotional wording about the online consultation approach, for Aqsa to review.
4. Tagline choice: "Gentle care, consulted online" / "Personal homeopathic care, wherever you are" / "Natural care, one conversation at a time". I will use the second one unless told otherwise.
5. Social media links, if any.
