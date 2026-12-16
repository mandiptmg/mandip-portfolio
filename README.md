# Haddad Visuals — Real Estate Photographer Portfolio

A premium, fully responsive portfolio site for a real estate photographer and videographer.
React 18 · Vite · Tailwind CSS 3 · React Router · Framer Motion · Swiper · React Hook Form + Zod ·
Yet Another React Lightbox · React Helmet Async · Lucide · EmailJS.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Edit content (no code needed)

Everything on the site is rendered from JSON in `src/data/`:

| File | Controls |
| --- | --- |
| `siteConfig.json` | Brand name, logo monogram, SEO defaults, email/phone/WhatsApp, social links |
| `navigation.json` | Header links and the "Book a Shoot" CTA |
| `hero.json` | Headline, subtitle, background image, buttons |
| `about.json` | Profile, copy, photo, animated statistics |
| `services.json` | Service cards (title, icon, image, description) |
| `portfolio.json` | Categories and projects (cover, gallery, overview, approach) |
| `whyChooseMe.json` | "Why choose me" feature grid |
| `testimonials.json` | Client testimonials and star ratings |
| `pricing.json` | Packages, prices, features (`featured: true` highlights a card) |
| `contact.json` | Form labels, property types, WhatsApp message |
| `footer.json` | Footer intro and copyright |

**Adding a project:** append an object to `projects` in `portfolio.json` and put its images in
`public/images/`. The page, filter button and detail route (`/portfolio/<slug>`) appear automatically.
Add `width` and `height` (pixels) to each image to prevent layout shift.

**Icons:** `icon` values in JSON (e.g. `"Camera"`) map to the list in
`src/components/common/Icon.jsx`. To use a new Lucide icon, import it there and add it to `ICONS`.

## Replace the placeholder images

The images in `public/images/` are generated illustrations so the template looks complete out of the box.
Swap them for real photography using the same filenames, or change the paths in the JSON files.
Recommended: hero 1920×1080+, portfolio covers 1600px wide, JPEG/WebP at ~80% quality.
Replace `photographer-portrait.jpg` (4:5) and `og-cover.jpg` (1200×630, used for social sharing).

## Contact form (EmailJS)

1. Create a free account at https://www.emailjs.com, add an email service and a template.
2. Template variables available: `from_name`, `reply_to`, `phone`, `property_type`,
   `property_location`, `preferred_date`, `message`, `to_email`.
3. Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`,
   `VITE_EMAILJS_PUBLIC_KEY`.

Until keys are set, the form still validates and falls back to opening the visitor's email app with the
enquiry pre-filled, so it is never a dead end.

## Before launch

- Replace the sample name, email, phone, WhatsApp number and social URLs in `siteConfig.json`.
- Set the real domain in `siteConfig.json` → `url` (used for canonical and Open Graph tags).
- Configure SPA fallback on your host (all routes → `index.html`). Netlify: add `public/_redirects`
  containing `/* /index.html 200`. Vercel handles this automatically for Vite.
- Sample testimonials, prices and client names are fictional placeholders.

## Structure

```
src/
  components/
    common/      Button, Reveal, SEO, LazyImage, Logo, ThemeToggle, SectionHeading, ...
    layout/      Header (sticky, transparent→solid, mobile menu), Footer, Layout
    sections/    Hero, About, Services, WhyChooseMe, Testimonials, Pricing, Contact, FeaturedWork
    portfolio/   PortfolioGrid (masonry), ProjectCard, CategoryFilter, ProjectGallery, LightboxViewer
  pages/         Home, Portfolio, ProjectDetails, Services, About, Contact, NotFound
  data/          JSON content files
  hooks/         useTheme, useScrolled, useLockBodyScroll
  utils/         helpers
```
