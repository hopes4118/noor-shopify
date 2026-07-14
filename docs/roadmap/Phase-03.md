# Phase 03 — Production Hero Foundation

**Status: Complete — 2026-07-14**

## Purpose

Replace the current proof-of-concept `noor-hero` with a production-quality, Theme Editor-configurable hero. This is the first storefront implementation because it establishes the Noor visual language and section conventions with limited scope.

## Delivered scope

- Preserve the `noor-hero` section identity and Theme Editor availability.
- Add configurable desktop and mobile imagery, heading, rich text, CTA, overlay, focal point, and height controls.
- Use Shopify image objects, responsive image rendering, and semantic HTML.
- Scope CSS to the hero instance and support responsive layouts.
- Add JavaScript only if an essential interaction cannot be implemented with CSS and native HTML.

## Files changed

- `sections/noor-hero.liquid`
- `docs/decisions.md`
- `docs/CHANGELOG.md`
- `docs/roadmap/Phase-03.md`

No standalone CSS or JavaScript asset was required, and `templates/index.json` was not changed.

## Explicit non-goals

- No global rewrite of Dawn styles.
- No header, footer, product-card, cart, or checkout redesign.
- No external production image URLs.
- No static newsletter form.

## Verification

- Liquid schema parses as valid JSON.
- Shopify Theme Check completed with eight pre-existing Dawn warnings and no Noor Hero warnings.
- Whitespace validation passes for the Noor Hero and Phase 03 documentation files.

## Remaining handoff checks

- Select desktop and mobile campaign images in the Theme Editor.
- Verify the configured hero visually at desktop, tablet, and mobile breakpoints in the live development theme.
- Check Light, Dark, and Auto text treatments against the selected campaign image and overlay strength.
- Commit the Phase 03 files separately from unrelated existing work.
