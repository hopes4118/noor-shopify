# Decisions

## 2026-07-14 — Extend Dawn instead of replacing it

NOOR will retain Dawn's foundation for commerce, product cards, cart behavior, navigation, localization, forms, and Theme Editor integration. Custom work is limited to Noor-specific editorial patterns and scoped styling.

## 2026-07-14 — Homepage sections remain independently configurable

The homepage will be assembled from small Theme Editor-compatible sections, rather than one monolithic custom homepage section. This allows merchant control, safer iteration, and focused maintenance.

## 2026-07-14 — Prototype files are reference material, not production architecture

`references/homepage-reference.html`, `assets/noor-home.css`, and `assets/noor-home.js` communicate the initial visual direction. They require refactoring before any production integration because they contain global selectors, fixed IDs, external media, and static form behavior.

## 2026-07-14 — Documentation precedes storefront implementation

The repository baseline and design/architecture documentation are established before modifying production Liquid, JSON, CSS, or JavaScript.
