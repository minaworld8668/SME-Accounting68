# Matre Clone — Next.js + Tailwind

A faithful clone of the **"Matre"** accounting/tax landing page
(originally a WordPress + Elementor template by foxcreation), rebuilt as a
clean **Next.js 14 (App Router) + Tailwind CSS** project.

## Run

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Design tokens (matched to the original)

- **Fonts** (via `next/font/google`): Roboto (body), Roboto Slab, Source Sans 3
  (= "Source Sans Pro", used for headings).
- **Brand blue**: `#0EA5E9` / `#0796D6`
- **Headings/text**: `#2F2F2F`, `#334155`, `#45566D`, `#7A7A7A`
- **Surfaces**: `#FAFAFA`, `#EFFAFF`, dark band `#1E2A3A`

See `tailwind.config.ts` for the full palette.

## Structure

- `app/layout.tsx` — fonts + globals
- `app/page.tsx` — assembles the sections
- `components/` — one file per section (Header, Hero, Services, QuoteBand,
  WhyChooseUs, BuildingTrust, Testimonials, HowItWorks, Achievements, Blog,
  CtaBanner, Footer) + `IconBadge`, `Logo`
- `public/images/` — assets pulled from the original site
- `_reference/` — original page render + clone screenshots (reference only)

## Notes

- Images are served unoptimized (`next.config.mjs`) so the static export and
  local preview don't depend on `sharp`.
- The images, brand name "Matre", and logo come from the original commercial
  template demo. **Replace them with your own assets and content before any
  production / commercial use.** Body copy in a few spots is still the
  template's placeholder (lorem ipsum) — swap in real content.
