# Apartmány Fialka

Two holiday apartments in Kašperské Hory, in the Šumava mountains of the Czech Republic.
The site is one page. Its job is to get a visitor to book — and bookings happen on Booking.com,
not on this site.

Derived from the site's own content (December 2025) where a line is marked **stated**; anything
marked **inferred** is my read and is open to correction.

## What it is

- **Type:** small family-run holiday rental, one house (**stated** — "Dům", "Dva apartmány").
- **Place:** Na Prádle, 341 92 Kašperské Hory, Plzeňský kraj (**stated** in the map embed and the
  Booking.com listing URL `apartmany-na-pradle-kasperske-hory2`).
- **Rooms:** two apartments, up to 4 guests in one apartment, fully equipped kitchen, bathroom,
  bedroom, free Wi-Fi (**stated**). No price list, no availability calendar, no per-apartment detail
  exists on the site; do not invent either.
- **Nearby:** Kašperk Castle a few minutes' walk through the forest, the ski slope right around the
  corner (**stated**). The village has a ski area (visible on the map).
- **Season:** the photography is winter (December); the copy is season-neutral and never claims
  summer amenities.

## Who it is for

- Czech-speaking families and couples planning a weekend or a week in Šumava (**inferred** from
  language, capacity and copy: "rodinnou dovolenou nebo romantický víkend").
- German- and English-speaking visitors to the Bohemian Forest, who reach the page through
  Booking.com or search (**inferred** from the existing EN translation).
- They arrive on a phone, mid-decision, and want one thing first: what does it look like, where is
  it, and how do I book.

## The one action

1. **Book** — Booking.com listing, opened in a new tab. This is the primary action in the header,
   hero, mobile bar and closing section.
2. **Call / write** — +420 723 215 859, apartmanyfialka@volny.cz (**stated**). For guests who would
   rather ask a question first.
3. Everything else (photos, location, map) supports those two.

## Language

Czech is primary; English is a full translation of the same content, switched in place with no
reload and remembered between visits. Czech copy is the owner's voice — keep the sentences, fix only
typos and factual errors. English mirrors the Czech, same claims, no embellishment.

## Constraints

- Static site: `index.html`, `css/style.css`, `js/main.js`, `img/`. No build step, no framework, no
  server. Hosted on Vercel at `https://apartmany-fialka.vercel.app/`.
- Photography is the owner's own phone photography (**stated** — EXIF-dated 28–29 Dec 2025). There is
  no second asset library, no stock, no logo file beyond `favicon.svg`.
- The Booking.com listing is the only booking surface; prices and availability live there and must
  not be duplicated or guessed here.
- **Brand commitment (owner-pinned):** the violet accent stays. "Fialka" is Czech for violet, and
  the apartments' own bedding is violet — the colour is the product, not decoration.
- No cookie banner, no analytics, no third-party scripts beyond Google Fonts and the Google Maps
  embed.
