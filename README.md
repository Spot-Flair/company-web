# SpotFlair — company website

Next.js 16 (App Router, Cache Components) · React 19 · MUI 9 · GSAP 3 · TypeScript.

```bash
npm run dev         # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

## SEO and AI search

- The site address is `https://sortflair.com` (`src/lib/seo.ts`). Canonical links, the sitemap, share cards and structured data all use it; set `NEXT_PUBLIC_SITE_URL` to override it, for example on a staging server.
- Page titles and descriptions are set with `pageMetadata()` from `src/lib/seo.ts`.
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, the share image and the web manifest are generated from `src/app`.
- Structured data lives in `src/lib/structured-data.ts`. Placeholder social links are left out of it until you replace them.

## Structure

```
src/
  app/                 Routes only: metadata + which sections a page shows.
  features/<name>/     Everything that belongs to one area of the site.
    components/        Its sections and widgets (CSS file beside the component).
    data.ts            Its content.
                       about, blog, contact, faq, home, pricing, services,
                       team, testimonials, works
  components/          Shared by more than one feature.
    layout/            Page chrome: header + menu, footer, closing bands, cursor, preloader
    sections/          PageHero, ParallaxBand, SectionHead, Split2
    ui/                Small pieces: Media, Field, Breadcrumb, DrawList, Icons, ...
    animation/         PageAnimations, ScrambleHover, Marquee
  data/                Site-wide content: site details and navigation, stock media
  lib/                 GSAP setup and small helpers
  styles/globals.css   Base styles, type scale and shared classes (buttons, fields, lists)
  theme/               Colours (single source) and MUI theme
```

Rules of thumb: a route file imports from `features/` and `components/`; `components/layout`, `sections` and `ui` do not depend on a feature. Feature CSS uses a short class prefix (`.pj-`, `.wl-`) because plain CSS files are global.

## Editing content

| What | Where |
| --- | --- |
| Email, social links, menu, footer links | `src/data/site.ts` |
| Projects | `src/features/works/data.ts` |
| Blog posts | `src/features/blog/data.ts` |
| Services | `src/features/services/data.ts` |
| Client reviews | `src/features/testimonials/data.ts` |
| Office address and phone | `src/features/contact/data.ts` |
| Colours | `src/theme/colors.ts` |
| Stock photos and videos | `src/data/media.ts` |

## Animation

Pages are Server Components. They opt in to scroll animation with data attributes (`data-reveal`, `data-split`, `data-parallax`, `data-draw`, ...) handled by `PageAnimations`, which lists them all. `data-cursor="Label"` labels the custom cursor.

## Before launch

- Make sure hello@sortflair.com receives mail, and replace the placeholder social links and office details.
- Connect the contact and comment forms to a backend; today they send nothing.
- Replace demo reviews and comments, then set `isDemo` to `false`.
- Replace the concept projects and stock media with your own.
