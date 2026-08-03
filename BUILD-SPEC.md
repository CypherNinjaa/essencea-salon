# BUILD SPEC — Hairlux 1:1 clone (read fully before writing code)

Goal: reproduce https://hairlux-wbs.webflow.io/ **pixel-for-pixel** as a Next.js
App Router site, with Essencea's business details substituted for Hairlux's.

## The single most important rule

`src/app/hairlux.css` is the **reference stylesheet, shipped verbatim**. It is
already imported globally. It is the pixel source of truth.

- **NEVER edit `hairlux.css`.** Not one line.
- **NEVER write new CSS** (no Tailwind utilities, no `style=` for layout, no
  CSS modules) to reproduce a visual the reference already achieves.
- Instead: **use the exact same class names in the exact same nesting order**
  as the reference markup. If the classes and DOM structure match, the pixels
  match automatically. That is the whole strategy.
- `style=` is acceptable ONLY for genuinely dynamic values (a slider's
  translate offset, a stagger `transitionDelay`).

If something looks wrong, the fix is almost always "my DOM nesting or class
list differs from the reference", never "add CSS".

## Where the reference lives

| Path | What |
|---|---|
| `.ref/<page>.outline.txt` | Full DOM outline: indentation = nesting, `<tag.class.class>`, `src=`, `href=`, and `»` = text content. **This is your blueprint.** |
| `.ref/<page>.html` | Raw source, if the outline is ambiguous |
| `.ref/main.css` | Unmodified reference CSS, greppable for any class |

Pages available: `home`, `about`, `services`, `gallery`, `contact`, `blog`,
`team`, `pricing`.

Read your page's outline **top to bottom** and mirror it node for node.
Indentation depth in the outline IS the JSX nesting depth.

## Images

All 112 reference assets are already downloaded to `public/hx/`.

The outlines list them as `src=/hx/<filename>` — use that path **exactly as
printed**. Use a plain `<img>` tag with the same `className` the reference uses.

```tsx
import { hx } from "@/data/site";
<img src={hx("674067243f7e1cf0cc6ead94_service-image-01.avif")} alt="image" className="service-image" />
```

Do **not** use `next/image` — it wraps elements in extra spans with its own
sizing, which breaks the reference layout. Plain `<img>` matches Webflow.

## Existing primitives — import, don't rebuild

```tsx
import { site, hx, navLinks } from "@/data/site";  // business details, asset path
import { Reveal } from "@/components/Reveal";      // scroll-in animation
import { Slider } from "@/components/Slider";      // Webflow slider replacement
```

- `Navbar` and `Footer` are already rendered by `src/app/layout.tsx`.
  **Do not add them to your page.**
- `<Reveal>` replaces Webflow's IX2 scroll reveal. The reference marks revealed
  nodes with inline `style="opacity:0"`. Where you see that, wrap in
  `<Reveal>`: `<Reveal as="div" className="same-class" direction="up">`.
  Props: `as`, `direction` (`up|down|left|right|scale|fade`), `delay` (ms).
- `<Slider slides={[...]}>` for any `.w-slider`. Pass `maskClassName`,
  `slideClassName`, `leftArrowClassName`, `rightArrowClassName` to match the
  reference's slider classes.

## Content substitution (the ONLY thing that changes from the reference)

Layout, spacing, classes, imagery: identical to Hairlux.
Business identity: Essencea's. Use `site` from `@/data/site` — never hardcode.

| Hairlux | Essencea |
|---|---|
| "HairLux" | `site.name` / `site.fullName` |
| `+1 (526) 294-6547` | `site.phone`, href `site.phoneHref` |
| `123 HairLux Lane, Cityville…` | `site.address` |
| `example@gmail.com` | `site.email` |

Keep body copy the **same length and tone** as the reference so line-wrapping
and section heights stay identical — rewrite hair-only wording to cover
Essencea's services (hair, skin, spa, bridal, men's grooming, makeup, nails,
waxing) where natural. Never mention Webflow, Webestica, or template licensing.

Skip these reference-only artifacts entirely: `.more-templates`,
`.access-paas` (the "Access 300+ templates" banner), and the footer's
"Utility links" column.

## Routes that must exist

Only these are in scope: `/`, `/about`, `/services`, `/gallery`, `/blog`,
`/contact`. Any reference link to an out-of-scope page (`/home-2`, `/pricing`,
`/locations`, `/team`, `/appointment`, `/special-offer`, `/testimonials`,
`/faqs`, `/privacy-policy`, `/service-static`, `/utility-pages/*`) must be
repointed to the nearest in-scope route — usually `/contact` for booking CTAs
and `/services` for service links.

## Conventions

- TypeScript, App Router, `src/app/<route>/page.tsx`.
- Server Components by default. Add `"use client"` **only** for state/effects.
- Export `metadata` from every page (title + description, Essencea-specific).
- Accessibility: real `<button>` for controls, `aria-label` on icon-only
  controls, `alt=""` on decorative images. Never regress the reference's
  visual result to achieve this.
- Reuse a section that already exists in another page's outline by importing a
  shared component from `src/components/sections/` rather than duplicating it.

## Definition of done

`npx next build` passes clean — no type errors, no unescaped-entity lint
errors (use `&apos;` / `&amp;`). Verify before reporting completion.
