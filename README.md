# gparker.art

Preview build of the new gparker.art site (replacing gparker.io on Squarespace). Plain HTML, CSS and JS, no build step.

- Design: Figma file "gparker site" (Equil team), page 02 Proposed design.
- Fonts: Tiro Devanagari Hindi (titles), Inter (body, buttons), IBM Plex Mono (eyebrows, breadcrumbs).
- Pages: index (one scrolling home page, nav jumps to sections), artwork, prints, print-[slug] (one per print), commissions, projects, about, journal, journal post template, shipping-returns, thanks, 404.
- Cart and checkout are preview only. The real build swaps in Stripe Checkout on a Cloudflare Worker.

## Still to do before launch
- Clean URLs (/prints/[slug]) and the 301 redirect map from gparker.io
- Mobile layouts
- Stripe Checkout, edition counts, order emails
- Fill every [PLACEHOLDER]
