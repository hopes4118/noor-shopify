# Shopify Online Store 2.0 Guide

## Templates

JSON templates determine which sections render for a route and in what order. Shopify may update these files when a merchant uses the Theme Editor, so edits should be minimal and deliberate.

## Sections

Sections are Liquid files with schemas. A custom, addable section needs a valid schema and a preset. Settings make content editable in the Theme Editor; blocks represent repeatable content such as testimonials or collection cards.

## Section groups

The header and footer are section groups, configured separately from page templates. They are global storefront UI and need extra caution because changes affect all routes.

## Settings

`config/settings_schema.json` defines global Theme Editor settings. `config/settings_data.json` holds selected values and is Theme Editor-managed. Prefer section settings for homepage-specific controls; add global settings only for truly site-wide decisions.

## Liquid and storefront data

Liquid exposes Shopify objects such as products, collections, menus, images, routes, and customer forms. Production sections should use Shopify objects rather than duplicate commerce data in strings or static HTML.

## Images

Use Theme Editor image pickers and render Shopify images with `image_url`, suitable width variants, and accurate alt text. Avoid external hotlinked campaign images in production.

## Forms

Use Shopify form tags for customer-facing forms, including newsletter sign-up, contact, product, and cart-related functionality. This preserves validation, submission behavior, and app/platform compatibility.

## Theme Editor JavaScript

The Theme Editor can replace a section without a full page refresh. JavaScript must initialize cleanly for each section instance and avoid duplicate listeners. Use scoped selectors and Shopify section lifecycle events when interactions require JavaScript.

## Quality checklist

- Liquid schema is valid and a section has a preset when it should be addable.
- JSON template structure is valid.
- Section settings work in the Theme Editor.
- Multiple instances of a section can coexist.
- Images, links, and forms use Shopify data.
- Desktop, tablet, and mobile behavior is checked.
- Keyboard navigation and reduced-motion behavior are checked.
