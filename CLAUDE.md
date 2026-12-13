# CLAUDE.md — Bismillah Homeopathic

Permanent requirements for this project. Read this before any work. The full plan is in `PLAN.md`.

## Project identity

- **Website:** Bismillah Homeopathic
- **Practitioner:** Syed Aamir Hassan Sami
- **Qualification:** DHMS (Diploma in Homoeopathic Medical System)
- **Experience:** 10+ years
- **Consultation:** Online consultations only, by call (no physical clinic address on the site)
- **Consultation hours:** 10:00 AM – 1:00 PM, Pakistan time (confirmed 13 Dec 2026; days not specified, so do not list days)
- **WhatsApp:** 0300 2795168 (international format for links: `923002795168`)
- **Reference site (structure ideas only, never copy):** https://masood.com.pk/

## Site structure (redesign, 13 Dec 2026)

- Four main pages only: Home (`/`), About Us (`/about`), Services (`/services`), Contact / Book Online Consultation (`/contact`, form at `#book`).
- No empty pages and no extra nav items. FAQ, education, privacy and disclaimer live as sections (`/#faq`, `/services#understanding-homeopathy`, `/contact#privacy`, `/services#disclaimer`).
- Old URLs redirect via `next.config.ts`. Only genuinely unknown URLs show the branded 404.
- Photos: Unsplash License and Pexels License images in `public/images` (IDs listed in README). Each photo is used once; avoid repeats. Never use a photo that could be mistaken for the practitioner.
- Call link: `tel:+923002795168`. All links built from `src/config/site.ts` via `src/lib/whatsapp.ts`.

## Confirmed vs pending information

Only publish what is confirmed above. The following are **not confirmed** and must **not** appear on the site until Aqsa confirms them:

- Consultation fees: to be confirmed
- Specific health concerns/services list: to be finalised (use clearly marked placeholder data in `src/content`, kept out of production copy until confirmed)

Never invent qualifications, experience, achievements, patient reviews, testimonials, patient counts, success rates or medical/cure claims.

## Technology stack

- Next.js 16 (App Router), React 19, TypeScript (strict)
- Tailwind CSS v4 (tokens in `@theme` inside `src/app/globals.css`)
- Motion for React (`motion/react`), Lucide React icons
- React Hook Form + Zod for forms
- `clsx` + `tailwind-merge` via a `cn()` helper

## Design standards

- Premium, elegant, modern professional healthcare website. Not a basic template.
- **Light theme only.**
- Approved palette: forest green (primary `#1F4D3A`), sage green, ivory background (`#FBFAF6`), subtle gold accents (`#B8954A`, never for body text on white).
- Fonts: Cormorant Garamond (headings), Manrope (body/UI), loaded with `next/font`.
- Original clinic logo (leaf + crescent vein inside a soft arch, serif wordmark). Do not use another brand's assets.
- Mobile-first, fully responsive. Test at 375, 768 and 1440 px.
- Smooth, subtle animations only; always respect `prefers-reduced-motion`.
- One consistent design system: reuse tokens and components, no one-off colours.

## Development rules

1. Reusable React components (buttons, cards, navigation, form fields).
2. TypeScript throughout; no `any` unless justified.
3. Follow App Router conventions; server components by default, client components only where interaction needs them.
4. Organised folders: `components/{layout,ui,motion,sections,features}`, `config`, `content`, `lib`.
5. Accessibility: semantic HTML, keyboard navigation, visible focus, labels and ARIA on forms, WCAG AA contrast.
6. Optimise images (`next/image`) and performance (target Lighthouse 90+).
7. SEO metadata on every page; sitemap, robots, Open Graph, truthful JSON-LD.
8. All contact information is configurable in `src/config/site.ts`. Never hard-code the number elsewhere.
9. Appointment requests go through WhatsApp: the form builds a pre-filled `wa.me` message. **No patient data is sent to a server or stored.** No database, no analytics on form fields.
10. Every health-related page includes a medical disclaimer.
11. Fix all TypeScript, lint and build errors before finishing a stage.

## Language and Urdu readiness

- English first. Keep the site ready for Urdu later:
  - All page copy lives in `src/content/en/*` (typed), not hard-coded in components.
  - Use logical Tailwind utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) so RTL works later.
  - `<html lang>` and `dir` come from a locale config (`src/config/i18n.ts`), defaulting to `en` / `ltr`.
  - Adding Urdu later = adding `src/content/ur/*`, a `[locale]` route segment and the Noto Nastaliq Urdu font.

## Security and git rules

- Never expose API keys, credentials, secrets or patient information.
- Never delete existing files without permission. Do not modify unrelated files.

## GitHub rules (added 13 Dec 2026)

- Repository: `Bismillah Homoeo Clinic` (GitHub turns spaces into hyphens, so the actual name is `Bismillah-Homoeo-Clinic` unless Aqsa decides otherwise).
- Visibility: **private**. Never make it public without Aqsa's explicit permission.
- **Never commit or push without first showing Aqsa the proposed changes and getting her approval.** Each commit/push needs its own approval.
- Never overwrite an existing GitHub repository. If a repository with this name already exists, stop and ask.
- Branch: `main`. Remote: `origin`.
- `.gitignore` must exclude `.env*`, keys/secrets, `node_modules`, `.next`, `out`, `build`, `*.tsbuildinfo`, logs and OS files.
- Before every commit, review the staged file list for secrets or personal data.
- Ask before adding paid services or external integrations.

## Working style

- Work in small stages; explain before major changes.
- Wait for Aqsa's approval where she asks for it.
- After each stage run `npm run lint`, `npm run typecheck`, `npm run build`, and check mobile and desktop layouts.
- Maintain production-quality standards.
