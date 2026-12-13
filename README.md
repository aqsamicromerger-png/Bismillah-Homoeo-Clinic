# Bismillah Homoeo Clinic

Website for **Bismillah Homeopathic**, an online homeopathic clinic run by **Syed Aamir Hassan Sami** (DHMS, Diploma in Homoeopathic Medical System).

Consultations are **online only, by call**, from 10:00 AM to 1:00 PM (Pakistan time). Appointments are requested through WhatsApp.

> **Status:** four-page site complete: Home, About Us, Services and Contact / Book Online Consultation.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero, practitioner intro, remedy visuals, services, how online consultation works, health education, FAQ, booking call-to-action |
| `/about` | About Us: practitioner profile, qualification, experience, consultation approach, communication and follow-up |
| `/services` | Services: the five consultation services, what to prepare, understanding homeopathy, medical disclaimer |
| `/contact` | Contact and booking: WhatsApp, Call Now, hours, and the appointment request form |

Older addresses from earlier versions (`/faq`, `/book-appointment`, `/privacy-policy` and others) redirect to the section that now holds that content (see `next.config.ts`). Any other unknown address shows the branded 404 page.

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
public/            Static files (logo, images/)
```

## Configuration

All clinic and contact details live in **`src/config/site.ts`**: practitioner details, WhatsApp number, consultation hours and (once confirmed) fees. Change them there and the whole site updates.

Optional environment variable:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for SEO metadata, the sitemap and Open Graph. Defaults to `https://bismillah-homoeo-clinic.vercel.app`. |

No API keys or secrets are needed.

## Privacy

The appointment form does **not** send or store patient information. It only builds a pre-filled WhatsApp message on the visitor's own device and opens WhatsApp. There is no database and no form analytics.

## Content rules

Only confirmed information is published. The site never shows invented qualifications, reviews, testimonials or medical claims, and every health-related page carries a medical disclaimer.

## Image credits

All photographs in `public/images` are from [Unsplash](https://unsplash.com) (under the [Unsplash License](https://unsplash.com/license)) or [Pexels](https://www.pexels.com) (under the [Pexels License](https://www.pexels.com/license/)). Both licences allow free commercial use with no attribution required; the footer credits both as a courtesy. None of the photos show the practitioner.

| File (Unsplash) | Unsplash photo ID |
|---|---|
| hero-remedies.jpg | 1725267882596-2d08e560b250 |
| remedy-kit.jpg | 1564316911608-6b51e3a3cf3d |
| apothecary-shelf.jpg | 1478744919174-118dbd24973e |
| apothecary-jars.jpg | 1545840716-c82e9eec6930 |
| mortar-pestle.jpg | 1492552085122-36706c238263 |
| chamomile-herbs.jpg | 1780253481026-951abd1c164f |
| herbs-hands.jpg | 1532092367580-3bd5bc78dd9d |
| phone-consultation.jpg | 1676311522524-fa7c0bffd644 |
| dropper-bottle.jpg | 1608571702419-f1267e9a18fb |
| amber-bottle.jpg | 1608571424237-381e6b43a2a7 |
| dried-flowers.jpg | 1596343621063-c7a7aaf37aa6 |
| wildflowers.jpg | 1768198566219-17af2152bdfb |
| dropper-flowers.jpg | 1676803704427-496b1de33baa |
| dropper-vials.jpg | 1560521166-117ca72366bd |

| File (Pexels) | Pexels photo ID |
|---|---|
| drop-amber-bottle.jpg | 40557485 |
| clinic-bottles.jpg | 5682923 |
| remedy-bottles-caps.jpg | 5682924 |
| globules-spoon.jpg | 7772168 |
| herbs-spoons.jpg | 6694168 |
| consultation-call-home.jpg | 7579177 |
| consultation-call-window.jpg | 6135137 |
| dropper-hands.jpg | 5682715 |
| herbs-tray.jpg | 10083955 |
| amber-herbs.jpg | 6694188 |
| dropper-chamomile.jpg | 6694198 |
| droppers-trio.jpg | 7019751 |
| apothecary-vintage.jpg | 38699697 |
| mortar-flowers.jpg | 105028 |

## Documentation

- `PLAN.md`: architecture, design system and development roadmap
- `CLAUDE.md`: permanent project requirements

## License

Private and proprietary. All rights reserved by Bismillah Homeopathic.
