# Icon Media Solutions

React 19 + TypeScript + Tailwind v4 + GSAP/ScrollTrigger + Lenis + Framer Motion.

    pnpm install && pnpm dev     # develop
    pnpm build                   # production build

Site content lives in `src/data/siteData.ts`: `COMPANY` (address, phone, email and hours), `HERO_FRAMES`, `SERVICES`, and `GALLERY`.
Inquiry form validation lives in `src/lib/inquiry.ts`; submitting the form opens a prefilled WhatsApp message.

## SEO and accessibility

The page title, description, keywords, canonical URL, social preview metadata, and LocalBusiness JSON-LD are in `index.html`. Keep the business contact details there aligned with `COMPANY` in `src/data/siteData.ts`.

`public/robots.txt` allows crawling and points to `public/sitemap.xml`. Keep `.figma/make/site.json` set to index the site and aligned with the title, description, and social image in `index.html`; the Vite plugin uses this config when serving and building the page.

Use one `<h1>` for the main hero headline, followed by section `<h2>` and card `<h3>` headings. Provide descriptive `alt` text for content images and lazy-load images below the hero.

## Hero images

`ResponsiveImage` in `src/components/ui/ResponsiveImage.tsx` supports either responsive WebP variants (`{ base, widths }`, producing `<base>-<width>.webp`) or one image path (`{ src }`). Supply a descriptive `alt` value. Hero images load eagerly; keep below-the-fold content images lazy-loaded.

## Swapping gallery photos
Dummy photos live in `src/assets/gallery/` (`wedding-1…6`, `corporate-1…6`, `print-1…6`, `tech-1…6`, `.webp`).
Overwrite a file with a real photo (same name, any aspect ratio) — or edit titles/entries in `GALLERY_SOURCES` in `src/data/siteData.ts`.
