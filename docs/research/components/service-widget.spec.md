# ServiceWidget Specification

## Overview
- **Target file:** `src/components/ServiceWidget.tsx`
- **Screenshot:** `docs/design-references/maersk.com/desktop-01-hero.jpg` (bottom portion, overlapping hero)
- **Interaction model:** click-driven (tab switcher)

## DOM Structure
```
div.service-widget.service-widget--pullup (overlaps hero bottom edge, white card, pulled up via negative margin)
  div (tab list): Tracking | Schedules | Offices
  div (tab panel, changes per active tab)
    [Tracking panel — default active]
      input (placeholder: "B/L, container number or parcel", with location-pin icon prefix)
      button "Track" (icon-right arrow, disabled/tertiary style until input has a value)
```

## Computed Styles

### Container
- background-color: #ffffff
- border-radius: ~16-20px (rounded corners visible cutting into the hero image edges — see screenshot's curved bottom corners of hero itself, matching the widget's top corners)
- box-shadow: subtle elevation shadow (card floats above the page background)
- Pulled up over the hero's bottom edge via negative top margin (~-100 to -140px) so it visually "overlaps" the image

### Tabs row
- 3 tabs: "Tracking" (active by default), "Schedules", "Offices" — each with a small icon before the label
- Active tab: text color #141414 (or brand blue underline), 2px underline in brand blue (#42b0d5) beneath active tab
- Inactive tabs: muted gray text color (~#6b6b6b)
- Tabs separated by a bottom border line (`border-bottom: 1px solid #d4d4d4`) spanning the full row, with the active tab's underline drawn on top of it in blue

### Input field
- Full-width (flex-grow) text input, placeholder "B/L, container number or parcel"
- Location-pin icon prefix inside input, left-aligned
- border: 1px solid #d4d4d4, border-radius ~5px
- padding: ~10px 12px

### Track button
- class `button--tertiary` with icon-right (arrow icon)
- Disabled/muted appearance when input is empty (gray text/border), becomes active brand-blue or dark style once text entered (exact enabled-state color not yet confirmed — reasonable default: dark #141414 bg white text when enabled, matching other primary buttons on the page)

## Text Content (verbatim)
- Tabs: "Tracking", "Schedules", "Offices"
- Input placeholder: "B/L, container number or parcel"
- Button label: "Track"

## Behavior
- Clicking "Schedules" or "Offices" swaps the panel content below the tabs (not yet extracted — Tracking is the only panel captured in this pass; Schedules/Offices panels need a follow-up click-sweep before those tabs are considered complete). For this build pass, implement the tab switching mechanism (local state, active tab styling) with the Tracking panel fully functional, and stub Schedules/Offices panels with a simple placeholder input (same visual shell) since their exact fields are unextracted.
- No real backend — the "Track" button and input should be non-functional UI only (per project scope: no real backend).

## Responsive Behavior
- Not yet verified at narrow widths. Reasonable default: tabs remain inline row, input+button stack change from row to column below ~480px.
