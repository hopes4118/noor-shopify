# Design System

## Brand direction

NOOR should feel premium, minimal, elegant, editorial, feminine, and modern. The target is closer to refined fashion-jewellery brands than a generic marketplace storefront.

## Proposed visual tokens

The current reference suggests this initial palette:

| Token | Value | Intended use |
| --- | --- | --- |
| Ivory | `#FBF8F3` | Primary light background. |
| Warm ivory | `#F1E9DC` | Alternate editorial background. |
| Stone | `#E2D9C7` | Subtle borders and frames. |
| Charcoal | `#24211B` | Primary dark text/surfaces. |
| Near-black | `#0C0B09` | Dark campaign surfaces. |
| Champagne | `#C9A96A` | Restrained accent. |
| Gold line | `#A3813E` | Eyebrows and fine details. |
| Smoke | `#6E6656` | Secondary text. |

Values are a starting point and should be validated for contrast before becoming production tokens. Prefer mapping the approved palette into Dawn color schemes where possible.

## Typography

- Use clear editorial display typography for primary campaign headings.
- Use a highly legible sans-serif for body, navigation, pricing, and controls.
- Confirm font licensing, Shopify availability, fallbacks, weight coverage, and loading behavior before adding a custom font.
- Preserve semantic HTML headings; typography classes must not replace heading structure.

## Layout and spacing

- Use responsive spacing tokens, not isolated pixel values.
- Maintain a consistent desktop edge/gutter and a smaller mobile gutter.
- Use balanced white space, especially around editorial copy and product grids.
- Use image aspect ratios appropriate to jewellery: detail and editorial imagery may differ from product-card imagery.

## Interaction and motion

- Motion should be quiet, optional, and support `prefers-reduced-motion`.
- CSS transitions are preferred for simple hover states.
- JavaScript is reserved for meaningful interaction, not decorative effects alone.
- Ensure touch users receive an equivalent experience without hover.

## Accessibility baseline

- Meet color-contrast requirements for text and interactive controls.
- Provide meaningful alternative text for meaningful images; decorative media should be marked appropriately.
- Maintain visible keyboard focus.
- Use native buttons for actions and links for navigation.
- Never hide essential content behind hover-only behavior.
