# Verdant Biosystems

**Engineering a Sustainable Tomorrow.** Corporate website built with Astro, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis and Lucide.

## Run it

Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev       # local development at http://localhost:4321
npm run build     # type check, then static build into dist/
npm run preview   # serve the built site
```

`dist/` is a plain static site and can be deployed to any static host. Point the host's "not found" page at `404.html`.

The first build takes a few minutes because every image size is generated. Later builds reuse the cache.

## Before you publish

- [ ] **Domain:** copy `.env.example` to `.env` and set `SITE_URL`. Until then, canonical links, social tags and the sitemap use `https://www.example.com`.
- [ ] **Contact details:** fill in `src/config/site.ts` (address, email, phone, WhatsApp, map embed, social profiles). Empty values show a labelled placeholder with no link.
- [ ] **Forms:** set `PUBLIC_CONTACT_ENDPOINT` and `PUBLIC_CAREERS_ENDPOINT` (see below).
- [ ] **Products:** edit `src/data/products.ts` to match what the company actually makes. The six categories are examples.
- [ ] **Copy:** have someone who knows the operation confirm every statement about processes, disciplines, values, safety and sustainability reporting.
- [ ] **Photography:** replace the representative images with the company's own (see below).
- [ ] **Privacy policy:** `src/pages/privacy.astro` is a draft template. Complete it with legal advice and remove the draft banner.

## Forms

Each endpoint receives a `POST` with `multipart/form-data` and should return a 2xx status on success. Cross-origin endpoints must allow your domain (CORS).

| Form | Fields |
| --- | --- |
| Contact | `name`, `company`, `email`, `phone`, `subject`, `message`, `website` |
| Application | `name`, `email`, `phone`, `position`, `message`, `resume` (file), `consent`, `website` |

`website` is a hidden spam trap and must be empty.

Validation in the browser is a convenience only. The server must validate every field again, check the resume's real type and size, scan uploads, rate-limit requests and store personal data securely.

With no endpoint configured, the forms validate input and then say that nothing was sent. They never report a false success.

## Where things live

```text
src/
  assets/images/     source photography (optimised at build time)
  components/
    brand/ ui/       logo, buttons, headings, social links
    layout/          header, mobile menu, footer, page hero
    home/            hero and marquee
    sections/        about, products, process, sustainability, gallery, careers, contact
    forms/ contact/  form fields, forms, contact details, map
  config/site.ts     company details and navigation
  data/              products, process steps, sustainability, gallery, careers
  layouts/           page shells
  pages/             routes
  scripts/           header, menu, lightbox, forms, motion
  styles/global.css  design tokens, type scale, buttons, motion states
public/              favicon, social preview image, manifest
```

### Statistics

The statistics band is hidden. Add entries to `verifiedStats` in `src/data/sustainability.ts`, each with its source, and the band appears with animated counters. Add verified figures only.

### Replacing photography

Drop new files into `src/assets/images/` and update the imports in the data files and components (or overwrite files using the same names and check the crops and alt text). Landscape images of at least 2400 px wide work best.

Also:

- The home hero has two files, `plant-night.jpg` and the portrait crop `plant-night-portrait.jpg`.
- `public/og.jpg` (social preview, 1200 × 630) contains the hero photo, so replace it too.
- Update or remove entries in `src/data/image-credits.json`.
- Once every image is your own, remove `imageryNote` and the "Representative imagery" caption, and delete the credits page and its link.

Current photos come from Wikimedia Commons under public domain, CC0, CC BY and CC BY-SA licences, listed on `/credits/`. They do not show Verdant Biosystems sites or staff. Some show identifiable people and third-party equipment or vehicles, which is another reason to replace them before launch.

## Motion and accessibility

- Smooth scrolling and animation are disabled when the visitor prefers reduced motion.
- Content stays visible without JavaScript, and a failsafe reveals it if the animation script does not load.
- The menu and image viewer use native `<dialog>` elements with keyboard support.
- Scrolling is never hijacked. The manufacturing section uses CSS sticky positioning.
