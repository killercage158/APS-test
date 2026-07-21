# HomepageHero Specification

## Overview
- **Target file:** `src/components/HomepageHero.tsx`
- **Screenshot:** `docs/design-references/maersk.com/desktop-01-hero.jpg`
- **Interaction model:** static (no scroll/click behavior of its own; header overlaying it is scroll-driven — see BEHAVIORS.md)

## DOM Structure
```
div.homepage-hero (position: relative, height 655px, bg #141414, z-index 1)
  div.homepage-hero__container
    picture (responsive bg image)
      source media="(min-width: 1300px)" -> inland-transport_1920x900_1.jpg
      source media="(min-width: 700px)" -> inland-transport_1300x840_1.png
      img (fallback)
    div (text content, left-aligned, vertically centered-ish, overlays image)
      h1: "Go the distance with seamless inland transport"
      p: subcopy
      div (button row)
        a.button (primary, dark filled): "Explore our services"
        a.button (secondary, outlined): "Contact us"
```

## Computed Styles

### Container (.homepage-hero)
- height: 655px
- background-color: #141414 (dark fallback while image loads)
- position: relative
- z-index: 1
- margin-bottom: 36px

### Background image
- Full-bleed, object-fit: cover, fills container width/height
- Two art-directed sources:
  - `>=1300px` viewport: `/images/hero/inland-transport-hero-1920.jpg` (1920x900 source)
  - `700–1299px` viewport: `/images/hero/inland-transport-hero-1300.png` (1300x840 source)
  - `<700px`: same 1300px asset (no dedicated mobile crop found — reuse it)
- Subtle dark gradient/scrim overlay at left side for text legibility (visible in screenshot — text sits on darker portion of image)

### H1
- font-family: var(--font-heading) ("Maersk Headline")
- font-size: 50px
- font-weight: 300
- line-height: 56px
- color: #ffffff (rgb(255,255,255))
- max-width: constrain to ~600-650px so it wraps to 2 lines as in screenshot ("Go the distance with seamless" / "inland transport")

### Body copy (p)
- font-family: var(--font-sans) ("Maersk Text")
- font-size: 18px
- font-weight: 400
- line-height: 26px
- color: #ffffff
- max-width: ~500px (wraps to 2 lines in screenshot)
- margin-top: ~16-24px from h1

### Primary button ("Explore our services")
- background-color: #ffffff
- color: #353535
- border-radius: 5px
- padding: 7px 16px
- border: 1px solid transparent
- font-size: 16px, font-weight: 400

### Secondary button ("Contact us")
- background-color: transparent
- color: #ffffff
- border: 1px solid #d4d4d4
- border-radius: 5px
- padding: 7px 16px

Buttons sit side by side with ~12-16px gap, below the body copy with ~24px margin-top.

## Text Content (verbatim)
- H1: "Go the distance with seamless inland transport"
- Body: "Move your cargo inland via road, rail, or barge – efficiently connecting ports to your inland destinations in 130+ countries."
- Button 1: "Explore our services" → links to `/transportation-services/inland-services`
- Button 2: "Contact us" → links to `/transportation-services/inland-services#contact-us`

## Layout
- Text block is left-aligned, positioned in the left ~45% of the container, vertically centered around the middle-upper area of the 655px height (roughly starting ~170px from top based on screenshot).
- Content is bounded by the site's max-width container (shared with header, likely ~1440-1600px centered, with horizontal padding ~24-32px at this viewport).

## Assets
- `public/images/hero/inland-transport-hero-1920.jpg`
- `public/images/hero/inland-transport-hero-1300.png`

## Responsive Behavior
- **Desktop (≥1300px):** full 1920x900 image, text block as described, buttons inline horizontally.
- **Tablet/mobile (<1300px):** switches to 1300x840 crop. Not yet verified how text repositions below ~950px — approximate by keeping text left-aligned, reducing h1 to ~32-36px, and letting buttons remain inline until they need to stack (assume ~480px breakpoint for stacking, standard pattern).
- Not yet confirmed with a real narrow-viewport capture (see BEHAVIORS.md responsive gap) — builder should use reasonable responsive defaults (Tailwind `sm:`/`md:` breakpoints) rather than guessing exact original breakpoints.
