# Phase 03 — Production Hero Foundation

## Purpose

Replace the current proof-of-concept `noor-hero` with a production-quality, Theme Editor-configurable hero. This is the first storefront implementation because it establishes the Noor visual language and section conventions with limited scope.

## Proposed scope

- Preserve the `noor-hero` section identity and Theme Editor availability.
- Add configurable desktop and mobile imagery, heading, rich text, CTA, overlay, focal point, and height controls.
- Use Shopify image objects, responsive image rendering, and semantic HTML.
- Scope CSS to the hero instance and support responsive layouts.
- Add JavaScript only if an essential interaction cannot be implemented with CSS and native HTML.

## Anticipated files

- `sections/noor-hero.liquid`
- A new or refactored scoped Noor stylesheet only if necessary.
- A scoped Noor JavaScript asset only if necessary.
- `templates/index.json` only if saved section settings need to change.
- `docs/decisions.md` and `docs/CHANGELOG.md`

## Explicit non-goals

- No global rewrite of Dawn styles.
- No header, footer, product-card, cart, or checkout redesign.
- No external production image URLs.
- No static newsletter form.

## Exit criteria

- Hero works in the storefront and Theme Editor.
- Merchant can configure hero content without code.
- Desktop, tablet, mobile, keyboard, and reduced-motion behavior are verified.
- The implementation is committed separately from unrelated work.
