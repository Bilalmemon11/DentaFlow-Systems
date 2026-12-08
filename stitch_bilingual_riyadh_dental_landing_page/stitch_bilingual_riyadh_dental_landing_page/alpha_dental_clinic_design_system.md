---
name: "Alpha Dental Clinical SaaS"
description: "A high-trust, bilingual clinical SaaS design system for Alpha Dental Clinic in Al Muruj, Riyadh, pairing crisp slate surfaces with medical teal accents."
---

## Overview

Alpha Dental Clinical SaaS embodies precision, warmth, and effortless digital access for patients in Riyadh, Saudi Arabia. Designed for bilingual English and Arabic users, the system balances clinical authority with approachable, consumer-grade SaaS clarity—replacing intimidating medical forms with 30-second appointment booking and conversational AI assistance.

The aesthetic follows a **Corporate / Modern** clinical minimalism: crisp `#F8FAFC` daylight surfaces, `#FFFFFF` elevated cards with 16px rounded corners, deep `#0F172A` slate typography, and `#0D9488` medical teal accents paired with high-contrast `#00685F` primary actions.

## Colors

The palette anchors on a crisp `#F8FAFC` clinical canvas and `#0F172A` deep slate ink for maximum legibility, accented by `#0D9488` medical teal for clinical trust and `#00685F` for WCAG AA compliant interactive buttons.

- **Brand Teal (`brand-teal`):** `#0D9488` used for clinical icons, active indicators, badges, and subtle accent borders.
- **Primary (`primary`):** `#00685F` paired with `#FFFFFF` (`on-primary`) for primary booking CTAs and active pills.
- **Surfaces:** `#F8FAFC` (`surface`) page canvas with `#FFFFFF` (`surface-container-lowest`) cards and `#F1F5F9` (`surface-container-low`) subtle sections.
- **Semantic & Partner Accents:** `#F59E0B` (`rating-amber`) for Google 4.8 star ratings and `#16A34A` (`whatsapp-green`) for WhatsApp quick-contact indicators.

```yaml
colors:
  brand-teal: "#0D9488"
  rating-amber: "#F59E0B"
  whatsapp-green: "#16A34A"
  light:
    primary: "#00685F"
    on-primary: "#FFFFFF"
    primary-container: "#E6F4F0"
    on-primary-container: "#003732"
    secondary: "#3F6560"
    on-secondary: "#FFFFFF"
    secondary-container: "#D0F9F2"
    on-secondary-container: "#00201D"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    surface: "#F8FAFC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E2E8F0"
    surface-container-high: "#CBD5E1"
    on-surface: "#0F172A"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#E2E8F0"
  dark:
    primary: "#6BD8CB"
    on-primary: "#003732"
    primary-container: "#005049"
    on-primary-container: "#B3FFF3"
    secondary: "#A6CFC8"
    on-secondary: "#0E3632"
    secondary-container: "#274D48"
    on-secondary-container: "#D0F9F2"
    error: "#FFB4AB"
    on-error: "#690005"
    surface: "#0B1326"
    surface-container-lowest: "#060E20"
    surface-container-low: "#131B2E"
    surface-container: "#1E293B"
    surface-container-high: "#334155"
    on-surface: "#F8FAFC"
    on-surface-variant: "#CBD5E1"
    outline: "#94A3B8"
    outline-variant: "#334155"
```

## Typography

A three-family Google Fonts pairing built for bilingual English and Arabic clarity: **Red Hat Display** for authoritative geometric headlines, **Instrument Sans** for clean, legible UI and body copy, and **Cairo** for native Arabic script in bilingual toggles and chat bubbles.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Red Hat Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  arabic-body:
    fontFamily: "Cairo"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width Grid** (`max-w-7xl` / `1280px` container) with generous `32px` column gutters and `64px`–`80px` vertical section rhythm, collapsing smoothly to a single-column **Fluid Grid** on mobile (`390px`) with `16px`–`24px` page margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Soft Ambient Shadows**: pure `#FFFFFF` cards sit cleanly on the `#F8FAFC` surface with subtle `1px` `#E2E8F0` hairline borders. Floating overlays—such as the hero availability glass card (`bg-white/90 backdrop-blur-md`) and the bottom-right AI Appointment Chatbot—use diffused slate-tinted shadows (`0 20px 40px -12px rgba(15, 23, 42, 0.12)`) to signal interactivity without visual heaviness.

## Shapes

The system uses friendly, clinical **16px (`lg`)** rounded corners for treatment cards, doctor profiles, and the floating AI chatbot widget, **12px (`md`)** for buttons and inputs, **24px (`xl`)** for hero photography frames, and **pill (`full`)** shapes for badges, language toggles, and quick-action chips.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp, calm, and reassuring. Button hovers and chip selections respond in `150ms`, while floating cards and chatbot drawers enter smoothly over `250ms`. Only `transform`, `opacity`, and color properties animate, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clinical, reassuring, and direct—clear medical expertise without jargon or hype.
- **Capitalisation:** Title Case for navigation links, treatment names, and primary CTAs (`Book Appointment Now`); Sentence case for descriptions and AI chat messages.
- **Numbers & Currency:** Always use `tabular-nums` for prices (`SAR 3,500`), ratings (`4.8`), and appointment times (`5:30 PM`).
- **Bilingual Support:** English is the primary view with native Arabic (`العربية`) toggle support and bilingual AI chat responses.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
