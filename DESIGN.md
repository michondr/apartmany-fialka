---
name: Apartmány Fialka
description: A one-page holiday-rental site for two apartments in Kašperské Hory, Šumava.
colors:
  fialka: "#6a4c93"
  fialka-deep: "#563c7a"
  fialka-line: "#b9a6d4"
  violet-mist: "#efeaf6"
  deep-violet: "#2b1c3f"
  deep-violet-ink: "#221631"
  lightbox: "#150f1f"
  lightbox-soft: "rgba(21, 15, 31, 0.7)"
  paper: "#f7f5fa"
  snow: "#ffffff"
  cream: "#f4f0f8"
  ink: "#171326"
  ink-soft: "#4b4360"
  ink-muted: "#6c6479"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.45rem, 5vw, 4.15rem)"
    fontWeight: 650
    lineHeight: 0.96
    letterSpacing: "-0.03em"
    fontVariation: "'opsz' 96, 'wdth' 92"
  statement:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.7rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.028em"
    fontVariation: "'opsz' 96, 'wdth' 92"
  headline:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.024em"
    fontVariation: "'opsz' 96, 'wdth' 92"
  menu:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontVariation: "'opsz' 48, 'wdth' 92"
  value:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.1rem, 2.5vw, 1.85rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
    fontVariation: "'opsz' 24, 'wdth' 92"
  brand:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 620
    lineHeight: 1
    letterSpacing: "-0.015em"
    fontVariation: "'opsz' 24, 'wdth' 92"
  body:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  lead:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.02rem, 1.2vw, 1.15rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  action:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.01em"
  nav:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  meta:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.015em"
  caption:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
  label:
    fontFamily: "Karla, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.14em"
  numeral:
    fontFamily: "Bricolage Grotesque, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(4rem, 14vw, 6rem)"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontVariation: "'opsz' 96, 'wdth' 78"
rounded:
  frame: "2px"
  control: "999px"
spacing:
  xxs: "8px"
  xs: "16px"
  sm: "24px"
  md: "40px"
  lg: "72px"
  xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.fialka}"
    textColor: "{colors.snow}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.fialka-deep}"
    textColor: "{colors.snow}"
  button-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.deep-violet}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
  button-small:
    backgroundColor: "{colors.fialka}"
    textColor: "{colors.snow}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "42px"
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "76px"
  gallery-frame:
    backgroundColor: "{colors.violet-mist}"
    rounded: "{rounded.frame}"
  contact-panel:
    backgroundColor: "{colors.deep-violet}"
    textColor: "{colors.cream}"
    padding: "128px 0 88px"
---

# Apartmány Fialka — design system

## Overview

**The Violet Guestbook.** The page behaves like a well-kept guestbook for a mountain house: snow-white
paper, hairline rules, violet ink, and the owner's own photographs of the rooms. Nothing is
illustrated and nothing is staged; the photography is the ornament, and the violet is the product
(the bedding in the rooms) rather than a theme applied on top.

Two voices carry it. **Bricolage Grotesque** — slightly eccentric, Czech-diacritic-safe — for
headlines and every number that carries weight. **Karla** — warm humanist sans — for everything
read at paragraph size. Three colours of ground: `paper` for the page, `snow`/`violet-mist` for
frames, and one committed `deep-violet` field that closes the page.

The system is deliberately flat. No shadows, no glass, no gradient. Depth comes from photography,
scale, and the single tonal break from paper to deep violet.

## Colors

- **fialka `#6a4c93`** — the brand violet and the only accent. Primary buttons, links on hover,
  spec markers, the flower mark. 6.3:1 on paper.
- **fialka-deep `#563c7a`** — button hover only.
- **deep-violet `#2b1c3f`** — the closing contact panel and footer. One field, page-scale, never used
  as a small fill. `cream` on it is 13.9:1.
- **paper `#f7f5fa`** — the page ground, a violet-tinted white, cool not warm.
- **violet-mist `#efeaf6`** — image placeholder ground only; it must never read as a card.
- **ink `#171326`** — headings and primary text; a violet-black, never `#000`.
- **ink-soft `#4b4360`** — body copy (8.5:1).
- **ink-muted `#6c6479`** — captions, counts, meta (5.2:1).
- **fialka-line `#b9a6d4`** — hairline hover states and the native scrollbar thumb.

Rules: hairlines are `rgba(23,19,38,.14)` on paper and `rgba(244,240,248,.18)` on deep violet. On
the deep field, secondary text is tinted from cream (alpha), never grey. No colour is used for
decoration without a job: violet marks what is actionable or numbered, or it is a whole field.

## Typography

The ramp is seven discrete steps plus four fluid display sizes. Nothing between `.75rem` and
`1.9rem` may be invented — if a value is not on this list, it is a new token, not a tweak.

| token | size | job |
|---|---|---|
| `label` | .75rem / 700 / .14em uppercase | E-mail and Tel labels, CZ/EN switch |
| `caption` | .75rem | photo captions, counts, notes, footer meta |
| `meta` | .8125rem | hero facts, drawer meta, small header button |
| `nav` | .875rem | nav links, quiet links, nearby notes, lightbox caption |
| `action` | .9375rem | buttons, spec rows, nearby names, address |
| `body` | 1.0625rem / 1.62 | paragraphs, footer wordmark |
| `brand` | 1.15rem | header wordmark |
| `menu` | 1.9rem | drawer navigation |
| `lead` | clamp(1.02–1.15rem) | hero paragraph |
| `value` | clamp(1.1–1.85rem) | contact email and phone |
| `headline` | clamp(1.85–2.75rem) | section headings, 404 heading |
| `statement` | clamp(2.1–3.7rem) | the closing contact heading |
| `display` | clamp(2.45–4.15rem) | the hero headline, once per page |
| `numeral` | clamp(4–6rem) | the 404 figure only |

- **Display** — tracking `-0.03em`, line-height `0.96`, optical size 96, width 92. Never above 6rem.
  Czech long words set the floor; check `Šumavy`, `Kašperských` at every breakpoint.
- **Headline and statement** — wrap balanced; more space above than below.
- **Value** — Bricolage 500 so contact details read as content, not as a list.
- **Body** — Karla 17px/1.62. Paragraph measure capped at 44–46ch (roughly 66 characters).
- **Label** — the only uppercase text besides the "Zvětšit" hover hint. No eyebrows above headings
  anywhere in the system.

Numerals that change (lightbox counter) are `tabular-nums`. Sentence case throughout.

## Layout

- **Shell** 1200px max, `clamp(20px, 5vw, 40px)` gutters. The hero is full-bleed and its copy is
  pinned to the same edge with `--edge`, so hero and page share one left line.
- **Hero** — two columns, 1fr / 1fr: copy on paper, photograph bled to the right and bottom edge of
  the viewport, `min(100svh - header, 860px)` tall. A hairline facts strip closes the copy column.
  Under 900px the hero stacks: copy, full-bleed photo, facts. From 2:1 viewports up, the photo
  swaps to a 2:1 crop of the approach road (`hero-wide-*`) so the sun stays in frame on ultrawides.
- **Sections** — `clamp(72px, 9vw, 128px)` block padding. Heading first, always; more space above a
  heading than below it; no decorative kicker, no section numbering.
- **Gallery** — six explicit rows on a 12-column fraction grid (7/5, 4/4/4, 5/7, 7/5, 4/4/4, 1/1)
  with a 10px gutter. Two rows are taller than the rest to give the best photographs weight. Under
  760px it collapses to a two-column square grid with `display: contents`, and the lead photograph
  spans both columns at 4:3.
- **Breakpoints** — 1023px: nav collapses into the drawer. 900px: hero, about and location stack;
  the mobile booking bar appears. 760px: gallery mosaic → grid. 560px: single-column contact links,
  full-bleed lightbox. 380px: compact header.

## Elevation & Depth

**Flat.** There are no shadows anywhere in the system, by decision: the photography carries depth
and a shadow on a paper ground would read as a template. Layering is tonal — paper, violet-mist
frames, then the deep-violet closing field. If a future element truly needs separation, use a
hairline or a tonal step before reaching for a shadow.

## Shapes

- **2px** on every photograph, map frame, drawer panel and focus ring. Sharp corners are the default;
  the photograph is the only soft thing on the page.
- **Pills** (999px) are reserved for controls: buttons, the language switch, the burger, the lightbox
  arrows, the mobile call button. Nothing else is rounded.
- **Hairlines** separate rows, facts and contact links. Separators between horizontal facts are 12px
  ticks, not full-height rules.
- The **flower mark** is five filled violet petals with a paper centre, drawn as SVG (not a glyph),
  at 26px in the header, 44px on the 404, and in `favicon.svg`.

## Components

- **Primary button** — violet pill, 56px (42px in the header), 15px Karla 700, trailing `↗` that
  shifts 2px on hover, background deepens to `fialka-deep`, active goes to `deep-violet`. On the
  deep field the button inverts to cream on violet with `deep-violet` text.
- **Language switch** — a bordered pill split in two; the active language is a solid violet segment
  with `aria-pressed`. Swaps copy in place, updates `<html lang>`, title, description, alt text and
  booking URLs, and remembers the choice.
- **Header** — opaque paper, sticky, no blur; a hairline appears only once the page scrolls. Under
  1023px the links move into a full-height drawer panel (inert when closed, Escape closes, focus
  returns to the burger).
- **Facts strip** — one hairline, four plain facts separated by ticks: place, apartments, capacity,
  Wi-Fi.
- **Spec list** — the about section's facts as hairline rows with a 5px violet dot; no icons, no
  checkmarks.
- **Gallery tile** — a 2px frame, `object-fit: cover`, image scales to 1.035 over 1s on hover, and a
  "Zvětšit" chip fades in at the bottom-left. Clicking opens the lightbox (also reachable without JS
  as the full image).
- **Lightbox** — near-black violet dialog, photo at `max-height: 76svh`, caption and tabular counter,
  circular hairline arrows, Escape/←/→, focus returned to the tile. Full-bleed on phones.
- **Map** — a 4:3 (3:2 on phones) hairline frame around the Google Maps embed, with Mapy.cz and
  Google Maps links above it.
- **Contact panel** — deep violet, centred heading, then a two-column contact table split by a
  hairline (stacked on phones), then the cream booking button, then a muted line naming Booking.com.
- **Mobile bar** — fixed at the bottom after the hero, deep violet, full-width booking button plus a
  round call button; hides while the contact panel is on screen.
- **Focus** — 2px `fialka` outline with 3px offset everywhere, plus a skip link that lands at the top
  of the page.

## Do's and Don'ts

- **Do** keep the Czech copy as written. Fix typos; never rewrite the owner's sentences or add claims
  (prices, distances, ratings) that are not on the page or in PRODUCT.md.
- **Do** let photographs be photographs: no duotone, no heavy overlays, no filters, no gradients over
  them. Crops are allowed when they remove dead ceiling or dead sky.
- **Don't** introduce a second accent colour. Warm tones are in the photography, not in the UI.
- **Don't** add cards, icon tiles, eyebrows or numbered section kickers. Rows and hairlines carry
  structure; the heading carries the section.
- **Don't** add shadows, glass, blur or gradient text. Depth is tonal.
- **Don't** put violet on large text blocks or as a background behind body copy; it is ink, a field,
  or an action — never a wash.
- **Do** test every change at 320, 390, 768, 1024 and 1440 with Czech text. Czech strings are longer
  than English ones; the display face has to survive `Kašperských` on the narrowest phone.
- **Don't** animate more than the first viewport (one authored entrance) and the lightbox; hover
  states are the only other motion. Respect `prefers-reduced-motion`.
