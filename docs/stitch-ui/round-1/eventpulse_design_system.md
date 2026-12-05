---
name: "EventPulse Design System"
description: "Clean, high-clarity SaaS design system for EventPulse, an event management and QR ticketing platform."
---

## Overview

EventPulse is a modern event discovery, ticket booking, and venue QR check-in platform designed for both attendees and event organizers. Its visual language is clean, high-clarity, and utilitarian—combining generous Slate-50 (`#F8FAFC`) canvas breathing room with crisp white (`#FFFFFF`) elevated cards, hairline `1px` borders (`#E2E8F0`), and focused Indigo-600 (`#4F46E5`) actions. Tabular numerals ensure prices, capacities, timestamps, and live check-in counters align cleanly across cards, tables, and mobile door scanners.

## Colors

The palette pairs a crisp light-mode Slate neutral hierarchy with an authoritative Indigo-600 primary action color and high-contrast semantic status roles for ticket availability, payment confirmation, and QR validation states (Valid, Already Used, Invalid, Wrong Event).

- **Primary (`#4F46E5`):** Used for primary CTAs, active navigation indicators, and focus rings. Hover shifts to `#4338CA`.
- **Surfaces (`#F8FAFC` / `#FFFFFF`):** Slate 50 forms the page canvas; pure white forms cards, modals, and sticky booking panels bounded by `#E2E8F0` borders.
- **Semantic Statuses:** Emerald (`#10B981` accent / `#ECFDF5` tint), Amber (`#F59E0B` accent / `#FFFBEB` tint), Rose/Red (`#EF4444` accent / `#FEF2F2` tint), and Purple (`#9333EA` / `#FAF5FF` tint) are reserved strictly for availability, payment, and QR scan validation feedback—always paired with an icon and text label.

```yaml
colors:
  primary: "#4F46E5"
  on-primary: "#FFFFFF"
  primary-hover: "#4338CA"
  on-primary-hover: "#FFFFFF"
  primary-container: "#EEF2FF"
  on-primary-container: "#3730A3"
  surface: "#F8FAFC"
  on-surface: "#0F172A"
  surface-card: "#FFFFFF"
  on-surface-card: "#0F172A"
  surface-subtle: "#F1F5F9"
  on-surface-subtle: "#475569"
  on-surface-muted: "#475569"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  emerald-accent: "#10B981"
  success: "#047857"
  on-success: "#FFFFFF"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  amber-accent: "#F59E0B"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FFFBEB"
  on-warning-container: "#92400E"
  red-accent: "#EF4444"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEF2F2"
  on-error-container: "#991B1B"
  wrong-event: "#9333EA"
  on-wrong-event: "#FFFFFF"
  wrong-event-container: "#FAF5FF"
  on-wrong-event-container: "#6B21A8"
```

## Typography

EventPulse uses **Plus Jakarta Sans** for display and section headings to give event titles and hero moments geometric warmth, **Inter** for UI controls, body copy, and data tables with `tabular-nums` on all metrics and prices, and **Fira Code** for unique ticket IDs and QR payload strings.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 48px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Fira Code"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a centered max-width `1280px` container (`px-6` / `24px` page margin) with a 12-column CSS Grid (`gap-6` / `24px`). Organizer console views use a persistent `240px` left sidebar on desktop that collapses into a clean top bar / drawer on mobile (`390px`). Spacing follows a strict `4px` base grid (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through surface contrast (`#FFFFFF` cards on `#F8FAFC` background) and crisp `1px solid #E2E8F0` hairline borders, paired with subtle, diffused elevation shadows (`shadow-sm` for resting cards, `shadow-md` for sticky booking panels and hover states, `shadow-xl` for QR ticket modals). Heavy drop shadows and decorative gradients are avoided.

## Shapes

Cards, modals, and data tables use a `12px` corner radius (`rounded-md`), while buttons, form inputs, and select dropdowns use `8px` (`rounded`). Status pills and category badges use `9999px` (`rounded-full`). Inner nested elements step down by `4px` relative to their padded parent.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and functional: `120ms ease-out` for button hovers, filter toggles, and stepper clicks, and `200ms cubic-bezier(0.2, 0, 0, 1)` for modal/drawer entrances. Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Clear, trustworthy, and action-oriented. Copy is concise and scannable—avoiding marketing fluff.
- **Capitalization:** Title Case for navigation items, page titles, and primary CTA buttons (`Confirm & Get QR Ticket`, `View QR Ticket`); sentence case for helper text, descriptions, and status messages.
- **Numbers & Dates:** Always use `tabular-nums` for prices (`$25`, `₹499`), dates (`Sat, May 16 · 6:30 PM`), capacities (`24 of 100 seats remaining`), and check-in counters (`42 / 100`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
