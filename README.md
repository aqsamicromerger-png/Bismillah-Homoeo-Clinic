# Bismillah Homoeo Clinic

Website for **Bismillah Homeopathic**, an online homeopathic clinic run by **Syed Aamir Hassan Sami** (DHMS, Diploma in Homoeopathic Medical System).

Consultations are **online only, by call**, from 10:00 AM to 1:00 PM (Pakistan time). Appointments are requested through WhatsApp.

> **Status:** in development. Project setup and the design system are complete. The pages are being built in stages (see `PLAN.md`).

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) and React 19
- TypeScript (strict mode)
- Tailwind CSS v4
- Motion for React (animations)
- Lucide React (icons)
- React Hook Form + Zod (forms and validation)

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run format` | Format the code with Prettier |

## Project structure

```
src/
├─ app/            Routes (App Router), root layout, global styles and design tokens
├─ components/
│  ├─ layout/      Header, footer, navigation
│  ├─ ui/          Reusable primitives: Button, Card, Badge, form fields, Logo
│  ├─ motion/      Animation wrappers (respect reduced-motion settings)
│  ├─ sections/    Page sections
│  └─ features/    Interactive features such as the appointment form
├─ config/         Site details (site.ts) and language settings (i18n.ts)
├─ content/en/     All English page copy (Urdu can be added later in content/ur)
└─ lib/            Helpers: WhatsApp links, fonts, utilities
public/            Static files (logo)
```

## Configuration

All clinic and contact details live in **`src/config/site.ts`**: practitioner details, WhatsApp number, consultation hours and (once confirmed) fees. Change them there and the whole site updates.

Optional environment variable:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for SEO metadata. Defaults to `http://localhost:3000`. |

No API keys or secrets are needed.

## Privacy

The appointment form does **not** send or store patient information. It only builds a pre-filled WhatsApp message on the visitor's own device and opens WhatsApp. There is no database and no form analytics.

## Content rules

Only confirmed information is published. The site never shows invented qualifications, reviews, testimonials or medical claims, and every health-related page carries a medical disclaimer.

## Documentation

- `PLAN.md`: architecture, design system and development roadmap
- `CLAUDE.md`: permanent project requirements

## License

Private and proprietary. All rights reserved by Bismillah Homeopathic.
