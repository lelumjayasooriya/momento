---
name: "MOMENTO — Editorial Studio System"
description: "Quiet, magazine-grade editorial design system for MOMENTO, a photography and videography studio in Sri Lanka."
---

## Overview

MOMENTO's interface is designed like a quiet, high-end architectural monograph or editorial print magazine. Photography is the hero; the surrounding interface recedes into warm cream paper (`#F4EDE8`), crisp near-black ink (`#1A1714`), hairline 1px rules (`#D9D0C8`), and generous negative space. The mood is calm, unhurried, and confident—built for couples, creatives, and brands seeking honest documentary storytelling across Sri Lanka.

## Colors

The palette is rooted in warm paper and deep charcoal ink, punctuated sparingly by MOMENTO's signature brand orange (`#FF5E2B`).

- **Surface & Ink:** Warm cream (`#F4EDE8`) paired with near-black (`#1A1714`) for primary text and muted warm stone (`#5C554F`) for secondary descriptions and metadata.
- **Hairline Dividers:** Soft warm taupe (`#D9D0C8`) used exclusively for 1px structural rules.
- **Brand Orange:** `#FF5E2B` is reserved strictly for the closing call-to-action band and tiny micro-details. Never use `#FF5E2B` for small text on `#F4EDE8`.

```yaml
colors:
  surface: "#F4EDE8"
  surface-subtle: "#E8E1DC"
  on-surface: "#1A1714"
  on-surface-muted: "#5C554F"
  divider: "#D9D0C8"
  brand-orange: "#FF5E2B"
  on-brand-orange: "#1A1714"
  on-media: "#F4EDE8"
  media-scrim: "#1A1714"
```

## Typography

Typography pairs the lyrical restraint of **Cormorant Garamond** (light 300 and regular 400) for editorial headlines and statements with **Inter** for clean body copy, navigation, and wide-tracked uppercase labels. The **MOMENTO** wordmark uses **Anton** in heavy, condensed uppercase to match the studio's brand mark.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 68px
    fontWeight: 300
    lineHeight: 72px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 44px
    fontWeight: 300
    lineHeight: 50px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 300
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  wordmark:
    fontFamily: "Anton"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.5px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 29px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.8px
```

## Layout & Spacing

Desktop layouts target `1440px` with generous outer margins (`64px`) and an asymmetric 12-column editorial grid (`32px` gutters) that lets photography breathe. Mobile layouts target `390px` with `20px` side margins and single-column stacking. Vertical section rhythm uses large, quiet intervals (`96px` to `128px` on desktop, `64px` on mobile).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 128px
  page-margin-desktop: 64px
  page-margin-mobile: 20px
```

## Elevation & Depth

Strictly flat. Hierarchy is achieved through typographic scale, generous whitespace, and `1px` solid `#D9D0C8` dividers. Do not use drop shadows, box shadows, gradients, or backdrop blur anywhere—including on sticky headers.

## Shapes

All containers, buttons, dividers, and photographs have sharp `0px` corners. Never apply rounded corners.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
```

## Motion & Micro-interaction

Transitions are quiet and unhurried. Hover states on editorial links and image frames use subtle opacity or color shifts without bouncy or layout-shifting animations.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Quiet, honest, unhurried, and observational. Avoids wedding-industry clichés or marketing hyperbole ("elevate", "seamless", "bespoke").
- **Capitalisation:** Sentence case for headlines, statements, and links. All-caps with wide tracking (`label-sm`) for section eyebrows, category/location metadata, and navigation.
- **Links & Actions:** Text-first editorial links paired with a single thin arrow (`→`), e.g. `Enquire →`, `View all work →`, `Details →`, `Services & pricing →`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use sharp `0px` corners on all images, cards, and buttons.
- **Do** separate sections and service columns with `1px` `#D9D0C8` dividers only.
- **Do** keep the sticky header transparent over the full-bleed hero and transition to solid `#F4EDE8` cream after scrolling.
- **Don't** use drop shadows, gradients, or `backdrop-blur`.
- **Don't** use any icon fonts or SVG icons—only thin text arrows (`→`).
- **Don't** use `#FF5E2B` for small text on the `#F4EDE8` cream background.
