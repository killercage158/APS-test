# Maersk.com — Behavior Bible

## 1. Header: scroll-driven transparency + hide/show

**INTERACTION MODEL: scroll-driven (native scroll listener, not IntersectionObserver — position-based, works on scroll delta direction)**

Element: `header#ign-header` (fixed, height 114px, full width, top:0)
White background is rendered via `#ign-header::before` pseudo-element (`content:""`, `background-color: rgb(255,255,255)`, `position:absolute`, `inset: 0 0 -1px`, height 114px).
A `.ign-header__mask` child div (`background: rgba(20,20,20,0.75)`) provides a dark scrim over the hero image when transparent, fading out (`opacity: 0`) once scrolled.

### States
- **`ign-header--transparent`** (scrollY ≈ 0, i.e. at very top over hero):
  - Header shows no white backdrop (visually — hero image bleeds through), dark scrim mask active over the hero image area for contrast.
  - Nav text/icons/logo render in white/light color for contrast against the dark hero photo.
  - class: `ign-header ign-header--transparent`
- **Solid (scrollY > ~20-50px, scrolling up or paused)**:
  - class: `ign-header` (transparent class removed)
  - White background visible (via `::before`), mask fades to opacity 0
  - Nav text/icons/logo switch to dark color, Login button becomes solid brand blue `rgb(66,176,213)` / `#42B0D5` bg with dark text `rgb(20,20,20)`, border-radius 6px
- **`ign-header--hidden`** (scrolling DOWN, any scrollY beyond the transparent threshold):
  - class adds `ign-header--hidden`
  - `transform: translateY(-114px)` (matrix(1,0,0,1,0,-114)) — slides fully out of view above viewport
  - transition: `transform 0.3s` (ease not confirmed — assume default ease; verify visually and adjust if clone feels off)
- **Scrolling UP** (any amount, any scrollY > threshold): `hidden` class removed immediately, header slides back down to `transform: none`, keeps solid (non-transparent) white background as long as scrollY is past the top threshold.

### Trigger threshold
- Transparent → solid transition happens very early: still transparent at scrollY=0, already solid by scrollY=50 (confirmed transparent class gone by 50px scrolled). Treat threshold as ~20-30px.
- Hide/show is direction-based, not position-based: any downward scroll delta (after the transparent zone) triggers hide; any upward scroll delta triggers show. A single large `scrollTo` jump downward from the top registers as "scrolling down" and hides the header even before the user visually sees it slide in solid — implement with a scroll-direction comparison (`currentY > lastY ? hide : show`), not a fixed position check.

### Implementation approach
CSS transition on `transform` (0.3s) driven by a scroll listener toggling two classes (`--transparent` removed once scrollY > threshold; `--hidden` toggled by comparing scrollY to previous scrollY). A `::before` pseudo-element (or simple conditional background on the header itself — simpler and visually equivalent) provides the white backdrop.

---

## 2. "Logistics services and solutions" tab switcher (section 5)

**INTERACTION MODEL: click-driven** (pill/tab buttons: Transport, Store, Clear & Protect, Logistics Management, Solutions)

- Default active tab on load: "Transport" (underlined, brand-blue active indicator visible under label in screenshot)
- Clicking a pill switches the card set shown below (not yet click-tested per-tab content extraction — deferred to component spec pass for this section; must click each of the 5 tabs and capture card content/images per tab before building).
- Icons precede each tab label (transport truck icon, store icon, shield-check icon, clipboard icon, puzzle-piece icon).

## 3. "Be ready for anything to go all the way" video (section 4)

**INTERACTION MODEL: click-to-play** (not autoplay) — a static video thumbnail with a circular play button overlay reading "▶ 1:00" (duration badge). Native `<video>` or embedded player TBD — check for `<video>` tag vs iframe embed during component-level extraction.

## 4. "Latest news" carousel (section 10)

**INTERACTION MODEL: click-driven carousel** — prev/next circular arrow buttons at bottom-right of the section, plus a region filter dropdown ("All regions"). Left arrow appeared disabled/greyed (at rest position = first slide). Needs click-sweep to confirm slide transition (fade vs slide, how many cards per view, breakpoint behavior).

## 5. Global / Not Yet Swept
- Mega-menu dropdowns (Book, Manage, Services, Company nav items) — hover or click driven, not yet determined. DOM shows menu icons pre-rendered off-screen (position:absolute) suggesting a slide/fade panel already in the DOM at load. Defer full extraction to header component spec.
- Hover states on cards/buttons — not yet swept (deferred to per-component extraction, each builder spec must include hover states for its own elements per the pre-dispatch checklist).
- Responsive breakpoints (tablet/mobile) — **deferred**. Browser window resize automation was unreliable in this environment (see session notes); one incidental capture at 952×605 showed the nav already collapsed to a hamburger icon at that width, meaning the desktop nav → hamburger breakpoint is somewhere above 952px and at/below ~1280px. A dedicated mobile/tablet pass (390px, 768px) will be done in a follow-up sweep once the browser window can be reliably narrowed (needs user to manually resize, since automated resize_window calls are not reliably taking effect on this multi-monitor Windows setup).

## Cookie Consent
- Modal overlay on load: "Cookie management for the best digital experience" with "Essential only" / "Allow all" buttons plus "Manage preferences" link. Not part of the clone's interactive scope (mock/no-op in the clone, or omit — recommend omitting entirely since it's not a distinguishing visual feature of the site and the skill's default scope excludes real backend/consent logic).
