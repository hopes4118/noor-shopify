# Architecture

## Platform and base theme

NOOR is a Shopify Online Store 2.0 theme based on Dawn 15.5. Dawn is the technical foundation; Noor is an additive design and component layer.

## Request flow

`layout/theme.liquid` provides the document shell, global metadata, Dawn base assets, global scripts, the header section group, the page body, and the footer section group.

```text
layout/theme.liquid
├── <head>: metadata, fonts, Dawn global assets and scripts
├── sections/header-group.json
├── {{ content_for_layout }}
└── sections/footer-group.json
```

The active template determines what appears inside `content_for_layout`.

## Directory responsibilities

| Directory | Responsibility |
| --- | --- |
| `assets/` | Dawn and custom CSS, JavaScript, SVGs, and other static files. |
| `config/` | Theme Editor global-setting definitions and saved values. |
| `layout/` | Global HTML document layouts. |
| `locales/` | Storefront translations and schema translations. |
| `sections/` | Theme Editor sections and route-specific main content sections. |
| `snippets/` | Reusable Liquid components used by sections. |
| `templates/` | JSON template composition by route. |
| `references/` | Non-production design source material. |
| `docs/` | Project architecture, decisions, and delivery planning. |

## Shopify Theme Editor model

JSON templates such as `templates/index.json` declare sections, their saved settings, and display order. A section becomes addable in the Theme Editor through a Liquid schema with a preset. Header and footer section groups are configured separately in `sections/header-group.json` and `sections/footer-group.json`.

## Current custom layer

The custom Noor files currently present are:

- `sections/noor-hero.liquid`: a Theme Editor-recognized proof-of-concept custom section.
- `assets/noor-home.css` and `assets/noor-home.js`: prototype homepage styling and interaction assets.
- `sections/test-section.liquid`: a temporary Theme Editor test section.

The prototype assets are not referenced from `layout/theme.liquid` in the current checkout. They should not be globally loaded without refactoring: the CSS contains generic global selectors and the JavaScript uses global selectors and fixed IDs.

## Asset strategy

Dawn sections load the CSS and JavaScript they need, while `layout/theme.liquid` loads base global assets. Noor should follow the same principle:

- Put section-specific styles in the section stylesheet or a narrowly scoped asset.
- Introduce shared Noor tokens only when at least two sections need them.
- Load JavaScript only for an interaction that cannot be achieved with native HTML/CSS.
- Avoid global DOM queries and duplicate event listeners when the Theme Editor reloads a section.
