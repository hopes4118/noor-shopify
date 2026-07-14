# Components

## Reuse-first policy

Use Dawn components when they provide the required Shopify behavior. Noor-specific code should add an editorial layout or interaction only when extending Dawn would be more complex or less maintainable.

## Dawn components to retain

| Capability | Dawn foundation | Notes |
| --- | --- | --- |
| Product cards | `snippets/card-product.liquid` | Retains live price, media, variants, quick-add, badges, and accessibility behavior. |
| Collection cards | `snippets/card-collection.liquid` | Use in collection discovery patterns where appropriate. |
| Product merchandising | `sections/featured-collection.liquid` | Reuse for live curated products. |
| Image + text | `sections/image-with-text.liquid`, `sections/multirow.liquid` | Evaluate before creating an editorial alternative. |
| Image campaign | `sections/image-banner.liquid` | Use when its overlay/content controls satisfy the requirement. |
| Service benefits | `sections/multicolumn.liquid` | Suitable for simple trust statements. |
| Collection discovery | `sections/collection-list.liquid` | Suitable for grid/slider collection links. |
| Email capture | `sections/newsletter.liquid`, `sections/email-signup-banner.liquid` | Use Shopify's customer form behavior. |
| Header/navigation | `sections/header.liquid` and its snippets | Preserve accessibility, cart, localization, and mobile navigation. |
| Footer | `sections/footer.liquid` | Preserve menus, policies, payments, social links, and localization. |

## Proposed Noor components

| Component | When to create it | Required configuration |
| --- | --- | --- |
| `noor-hero` | A premium hero cannot be cleanly achieved with Dawn image banner settings. | Desktop/mobile image, overlay, heading, text, CTA, focal point, height. |
| `noor-manifesto` | A distinct centered editorial quotation is required. | Eyebrow, quote, spacing, color scheme. |
| `noor-editorial-split` | Two or more brand-story areas share the same image/copy structure. | Image, image side, eyebrow, heading, text, CTA, color scheme. |
| `noor-collection-rail` | The desired horizontal collection art direction exceeds Dawn collection list controls. | Collection blocks, images, labels, links, section heading. |
| `noor-trust-grid` | The Noor visual treatment exceeds a simple multicolumn configuration. | Trust item blocks, optional icons, color scheme. |
| `noor-lifestyle-banner` | A campaign image/quote composition requires bespoke controls. | Image, overlay, quote, CTA, focal point, height. |
| `noor-testimonials` | Testimonials need an editorial quote layout. | Testimonial blocks, attribution, heading, color scheme. |

## Component standards

- Every custom section must include a schema and preset.
- Blocks should represent repeatable merchant content.
- Use a unique root class and include `section.id` where instance-specific styling or behavior is necessary.
- Do not duplicate Dawn product, cart, price, localization, or form logic.
- Avoid fixed IDs in reusable sections; multiple instances must work on one page.
