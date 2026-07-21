# Maersk.com — Page Topology

Target: `https://www.maersk.com/` (homepage only, EN locale)
Captured at desktop viewport ~1568×745 (actual browser viewport varied 1568-1912 wide during inspection; treat as desktop ≥1280px breakpoint). Full page height: 6695px.

## Layout Overview
- Single-column scrolling page. No smooth-scroll library detected (native scroll, no `.lenis`/`.locomotive-scroll` classes found).
- No scroll-snap detected on body/sections.
- Header is `position: fixed`, height 114px, overlays all content (page has no top padding offset workaround visible — hero sits under it intentionally for transparent effect).
- A second fixed bar sits at the viewport bottom (utility bar: "Talk to an expert" / "Find local offices & information" / "Subscribe to our newsletter"), white background, shares CSS namespace with header panels (`.ign-header__panel.ign-header__panel--navigation`).
- Cookie consent modal overlays on first load (`#cookie-information-template-wrapper` / `#coiOverlay`), dismissible via "Essential only" / "Allow all" / "Manage preferences".

## Sections (top to bottom, y = scroll offset in px, h = height in px)

| # | Name | y | h | Notes |
|---|------|---|---|-------|
| — | Header (fixed overlay) | 0 | 114 | See BEHAVIORS.md — transparent-over-hero → solid-white on scroll, hide-on-scroll-down/show-on-scroll-up |
| 0 | Hero | 0 | 655 | "Go the distance with seamless inland transport" — full-bleed background image (forest road + Maersk truck), heading, subcopy, 2 CTAs (Explore our services / Contact us) |
| 1 | Tracking/Schedules/Offices widget | 691 | 109 | Tab-pill switcher (Tracking / Schedules / Offices) with input + Track button. Overlaps hero bottom via negative margin (rounded corner cutout visible in hero screenshot). |
| 2 | "Middle East Situation" banner | 800 | 158 | Dismissible announcement bar, "Read updates" CTA + close (X) button |
| 3 | "How to get started" | 958 | 271 | Icon + text steps (3 items seen in early DOM scan: Ocean Transport, LCL, Air Freight icons) |
| 4 | "Be ready for anything to go all the way" | 1229 | 784 | Contains an autoplaying/click-to-play video (thumbnail + "▶ 1:00" play button overlay), heading, body copy |
| 5 | "Logistics services and solutions" | 2013 | 696 | Pill/tab switcher: Transport, Store, Clear & Protect, Logistics Management, Solutions — click-driven (see BEHAVIORS.md), cards below change per tab |
| 6 | "The Maersk East-West Network" | 2709 | 473 | Image (people/office photo) + "Explore our Network" CTA |
| 7 | "The Logistics Trend Map" | 3182 | 393 | Image (highway light-trails at night) + "Discover new trends" CTA |
| 8 | "Industry sectors" | 3576 | 617 | Grid of illustrated category cards (pastel blue illustrations) — at least 5 visible: groceries/FMCG, home/lifestyle, fashion/retail (backpack), personal care, food/seafood |
| 9 | "Latest insights" | 4193 | 861 | Content cards, likely carousel (see arrows in Latest news section — may apply here too) |
| 10 | "Latest news" | 5054 | 658 | News cards, region filter dropdown ("All regions"), prev/next carousel arrows, "See all news" + "View All" CTAs |
| — | Footer | 5712 | 983 | 4-column link grid (Plan & Book / Help, Logistics Services, Resources / Quick Links, About), logo, social icons (LinkedIn/Facebook/YouTube/X/Instagram), app store badges, copyright, legal links row |
| — | Fixed bottom utility bar | — | ~50 | Always-visible, overlays footer/page bottom |

## Z-index / Overlay Dependencies
- Header (fixed, z-index above page content) overlays hero at scroll 0.
- Fixed bottom utility bar overlays whatever content is at the bottom of viewport (footer when fully scrolled).
- Mega-menu dropdowns (Book, Manage, Services, Company) exist in DOM at load (icons found off-screen/hidden) — need click-sweep to document per the interaction-sweep pass.
- Cookie consent modal is the topmost overlay on first load.

## Known Gaps / TODO Before Full Spec
- Exact section boundaries 1229–2013 (video section) need isolated screenshot + scroll-triggered video play behavior check.
- "Latest insights" (section 9) render was blank in one capture pass — likely images lazy-load on intersection; needs re-capture after scrolling slowly (IntersectionObserver-loaded images).
- Mobile/tablet breakpoints not yet captured (browser window resize is unreliable in this environment — user must manually resize; deferred to a later pass, see BEHAVIORS.md).
- Mega menu (Book/Manage/Services/Company dropdowns) content not yet extracted — deferred to header component spec pass.
