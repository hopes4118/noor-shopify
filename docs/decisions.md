# Decisions

## 2026-07-14 — Extend Dawn instead of replacing it

NOOR will retain Dawn's foundation for commerce, product cards, cart behavior, navigation, localization, forms, and Theme Editor integration. Custom work is limited to Noor-specific editorial patterns and scoped styling.

## 2026-07-14 — Homepage sections remain independently configurable

The homepage will be assembled from small Theme Editor-compatible sections, rather than one monolithic custom homepage section. This allows merchant control, safer iteration, and focused maintenance.

## 2026-07-14 — Prototype files are reference material, not production architecture

`references/homepage-reference.html`, `assets/noor-home.css`, and `assets/noor-home.js` communicate the initial visual direction. They require refactoring before any production integration because they contain global selectors, fixed IDs, external media, and static form behavior.

## 2026-07-14 — Documentation precedes storefront implementation

The repository baseline and design/architecture documentation are established before modifying production Liquid, JSON, CSS, or JavaScript.

## 2026-07-14 — Noor Hero is a reusable, scoped campaign section

The Phase 03 hero is a configurable `noor-hero` section rather than a pixel-for-pixel conversion of the static reference. It uses Shopify image pickers, section-scoped CSS, responsive image delivery, and no JavaScript for its initial implementation. Scoped JavaScript remains permitted for future Noor interactions when it provides a meaningful user experience.

The hero exposes campaign controls for desktop/mobile media, content, placement, overlay strength, Light/Dark/Auto text treatment, and maximum content width. `Auto` uses light text for image-led campaigns; merchants remain responsible for selecting sufficient overlay strength and appropriate imagery when choosing Dark text.

## 2026-07-14 — Noor Hero follows the approved arrival reference

The hero's default composition follows the supplied arrival reference: a full-viewport image with a dark editorial scrim, lower-left content, generous side gutters, a 22px content rhythm, and a separate bottom scroll cue. It uses Dawn's existing heading and body typography settings, styled within the component, rather than adding section-level font controls or external font requests.
