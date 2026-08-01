# The Mark — landing page

A one-page site for The Mark, a digital product design studio.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run typecheck
```

> **Never run `npm run build` while `npm run dev` is live.** They share
> `.next`, so the production build corrupts the dev server's module manifest
> and every request starts returning 500 (`__webpack_modules__[moduleId] is
> not a function`). Use `npm run build:check` instead — it builds into a
> scratch directory and leaves the dev server untouched. If you hit the 500:
> stop dev, `rm -rf .next`, start it again.

---

## Deployment — GitHub Pages

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds a static
export and publishes it. Nothing to run by hand.

The site is a **static export** (`output: "export"`), which forces three things:

1. **No image optimization.** `images.unoptimized` is on, so source images ship
   as-is — they must be right-sized before committing. The avatar is 224px for a
   56px slot; don't drop a 4000px photo in and expect Next to fix it.
2. **`public/.nojekyll` must exist.** GitHub Pages runs Jekyll by default, and
   Jekyll ignores folders starting with `_` — which would silently 404 every
   file in `_next/`. Deleting that file breaks the whole site.
3. **`basePath` is not optional.** A project site lives at
   `…github.io/the-mark-landingpage`, so assets need that prefix; a custom
   domain serves from the root and must not have it. The workflow reads it from
   `actions/configure-pages`, so it flips automatically when a domain is
   attached — no code change needed.

### Linking to files in /public

`next/image` does **not** apply `basePath` when `unoptimized` is set, and a
plain `<img>` never does. Both would 404 on the project-site URL. Use the helper:

```tsx
import { asset } from "@/lib/site";
<img src={asset("/brand/the-mark-logo.svg")} />
```

### Attaching the-mark-eg.com

1. Repo → Settings → Pages → Custom domain → `the-mark-eg.com` → Save
2. At Namecheap, replace the parked records with GitHub's four `A` records for
   the apex plus a `CNAME` for `www` → `markelmallakh-blip.github.io`
3. Wait for the DNS check, then tick **Enforce HTTPS**
4. Set `site.url` in `lib/site.ts` if it ever changes

The MX records for email forwarding are untouched by any of this.

---

## What still needs your content

Everything structural is finished. Three things are deliberately empty, and
each is labelled as a placeholder on the page rather than filled with invented
information.

### 1. Portfolio projects — `lib/projects.ts`

Six empty slots (`Project 01`…`Project 06`). Cards *and* case-study overlays are
both generated from this array; nothing about a project is hardcoded in JSX.

To publish a real project:

1. Replace `name`, `year`, `industry`, `platform`, `services`.
2. Set `isPlaceholder: false` — this removes the "Placeholder" chips.
3. Write `overview`, `challenge`, and the `intro` of each chapter.
4. Drop images in `public/work/<slug>/` and give each asset a `src`.

```ts
// No src -> renders a generated placeholder composition.
{ alt: "Checkout flow, step 3", ratio: "16/10" }

// With src -> renders an optimised next/image.
{ src: "/work/acme/flow.png", alt: "Checkout flow, step 3", ratio: "16/10", span: "full" }
```

Card size is editorial, not automatic — `size: "hero" | "wide" | "standard" | "tall"`
sets the aspect ratio, and the grid placement lives in the `placement` array in
`components/Projects.tsx`. Adding a seventh project falls back to a half-width
cell; extend that array to place it deliberately.

Accent colour per project: `accent: "mark" | "pink" | "teal" | "ink"`.

### 2. Statistics — `lib/site.ts`

```ts
{ value: null, suffix: "+", label: "Projects designed" }
```

`value: null` renders an animated `XX+` placeholder with a "To be confirmed"
note. Swap in a number and it counts up from zero when it scrolls into view.

### 3. Social links — `lib/site.ts`

`socials` currently points at the platform home pages. Replace with real
profile URLs.

---

## Booking

The Cal.com inline embed is wired to `mark-amir-pewbhp/30min` (`site.calLink`).
It is code-split and only downloads when the booking section is ~400px from the
viewport, so it costs nothing on first load. There is a visible "Open in
Cal.com" link and a `<noscript>` fallback.

To change the event, edit `calLink` and `calFallbackUrl` in `lib/site.ts`.

---

## Design system

Tokens live in `@theme` at the top of `app/globals.css` — colours, fonts, radii,
easings. Nothing is hardcoded outside it.

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `#ecebe6` | Page background |
| `--color-paper-2` | `#e3e1db` | Cards, visual wells |
| `--color-ink` | `#22292a` | Text, dark bands |
| `--color-mark` | `#2732fa` | Brand accent (from the logo) |
| `--color-mark-soft` | `#8b93ff` | The same accent **on ink** — the raw blue fails contrast there |
| `--color-pink` / `--color-teal` | `#ee7ba2` / `#2bb2ae` | Secondary accents, one per project |

Type: **Bricolage Grotesque** (display), **Inter Tight** (body), **JetBrains
Mono** (labels). Sizes are `display-hero` / `display-lg` / `display-md` /
`label-mono` utilities — the hero size is tuned so "Good ideas deserve" holds a
single line at every breakpoint.

The logo's 16% corner radius is reused as `--radius-mark` and as the
`CornerBracket` graphic that marks each section.

---

## Motion

- `MotionProvider` sets Framer's `reducedMotion="user"`, so transform
  animations are skipped for anyone who asks for less movement.
- Scroll-linked values are not animations and bypass that, so they are clamped
  individually: under reduced motion the hero canvas and the UX flow diagram
  render in their **resolved** state instead of animating there.
- CSS transitions are neutralised by a `prefers-reduced-motion` block in
  `globals.css`.
- The custom cursor does not run on touch devices or under reduced motion.

Headline reveals use `MaskText`, which puts the scroll trigger on the unclipped
parent — a line sitting at `translateY(110%)` is clipped by its own mask, so an
observer watching the line itself would never fire.

---

## Accessibility

- Skip link, semantic landmarks, one `h1`, ordered headings.
- Case-study overlay: `role="dialog"`, `aria-modal`, focus moved to Close on
  open, Tab trapped inside, Escape closes, background scroll locked, focus
  returned to the card that opened it.
- Every project card is a real `<button>` with an `aria-label`; the corner arrow
  is always visible on touch, where there is no hover to reveal it.
- Decorative compositions are `aria-hidden`; the hero has a text description for
  screen readers.
- Body and label text on dark surfaces clears 4.5:1.

---

## Deep links

Opening a case study pushes `#work/<slug>`; the URL is shareable and reloading
it opens that project directly. Closing returns to `#work`. Browser back/forward
work as expected.

---

## Structure

```
app/
  layout.tsx        fonts, metadata, Open Graph, JSON-LD
  page.tsx          section order
  globals.css       design tokens + utilities
components/
  Navbar  Hero  HeroCanvas  About  Stats  Services  ServiceVisuals
  Feedback  Projects  ProjectCard  ProjectModal  Values  Booking
  CalInline  Footer  CustomCursor  MotionProvider
  ui/       Button  Reveal  Marks  SectionLabel  AssetView  PlaceholderVisual
lib/
  site.ts           name, links, Cal.com, stats
  projects.ts       the project data source
  motion.ts         shared easing + viewport settings
public/brand/       logo, icon, avatar
```
