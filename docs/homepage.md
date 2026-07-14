# Homepage

## Current composition

The homepage template is `templates/index.json`. Its current section order is:

1. `noor-hero` — custom proof-of-concept section.
2. `image-banner` — Dawn image banner.
3. `featured-collection` — Dawn merchandising section.

The global announcement bar and header are supplied by `sections/header-group.json`; the global footer is supplied by `sections/footer-group.json`.

## Intended information architecture

```text
Homepage
├── Noor Hero
├── Manifesto
├── Editorial Split: brand story
├── Collection Rail
├── Featured Collection (Dawn)
├── Editorial Split: material/craft story
├── Trust Grid
├── Lifestyle Banner
├── Testimonials
├── Newsletter (Dawn)
└── Dawn Footer
```

This order is a direction, not a mandate. The Theme Editor must preserve the ability to rearrange, add, remove, and configure eligible sections.

## Section responsibilities

| Pattern | Preferred implementation | Purpose |
| --- | --- | --- |
| Hero | `noor-hero` | Primary campaign image, message, and CTA. |
| Manifesto | `noor-manifesto` | Short editorial statement. |
| Brand/material story | `noor-editorial-split` | Reusable image-and-copy storytelling pattern. |
| Collection discovery | `noor-collection-rail` or Dawn `collection-list` | Link customers to real Shopify collections. |
| Product merchandising | Dawn `featured-collection` | Display live products via `card-product`. |
| Trust | Dawn `multicolumn` or `noor-trust-grid` | Explain shipping, care, returns, and material promises. |
| Lifestyle | `noor-lifestyle-banner` or Dawn `image-banner` | Full-bleed editorial campaign moment. |
| Newsletter | Dawn `newsletter` or `email-signup-banner` | Functional Shopify email capture. |

## Content rules

- Use section settings and blocks for merchant-editable copy, media, links, products, and collections.
- Use Shopify image pickers and `image_url`; do not use external prototype image URLs in production.
- Use Shopify forms for newsletter collection.
- Use actual product data and the Dawn product-card snippet for pricing, availability, and URLs.
- Keep headings semantic and avoid skipping hierarchy solely for visual styling.

## Current risks

The static reference file is useful for art direction but is not Shopify-ready. It includes fixed navigation, static cards, hard-coded content, external imagery, and a non-functional email form. Each production section must translate those elements into Shopify settings and live data.
