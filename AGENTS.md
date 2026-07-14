# NOOR Shopify Theme

## Project context

- Platform: Shopify Online Store 2.0.
- Base theme: Dawn 15.5.
- Store: NOOR, a premium artificial jewellery brand.
- Development: Shopify CLI, VS Code, Ubuntu, Git.
- Objective: an elegant, editorial, maintainable direct-to-consumer storefront.

## Working rules

1. Investigate before editing. Identify affected files and existing Dawn capabilities.
2. Explain the why, what, and expected result before making any production change.
3. Keep changes small: one feature per change and one focused commit.
4. Extend Dawn; do not rewrite it without an explicit, justified decision.
5. Use native Liquid, CSS, and vanilla JavaScript. Do not add dependencies without approval.
6. Preserve Shopify Theme Editor support: schema, settings, presets, blocks where appropriate, and drag-and-drop compatibility.
7. Consider desktop, tablet, and mobile for every visual change.
8. Preserve unrelated user changes in a dirty worktree. Never reset, discard, or overwrite them.

## Architecture conventions

- Global shell: `layout/theme.liquid`.
- Page composition: `templates/*.json`.
- Reusable/addable modules: `sections/*.liquid`.
- Shared Liquid UI: `snippets/*.liquid`.
- Global Theme Editor controls: `config/settings_schema.json`.
- Saved Theme Editor configuration: `config/settings_data.json`.
- Custom Noor sections: `sections/noor-*.liquid`.
- Reference material: `references/`; it is not production storefront code.

## Noor implementation conventions

- Prefer Dawn sections and snippets when they fulfill the functional requirement.
- Create custom sections only for genuinely distinct Noor editorial patterns.
- Scope section CSS to the section root; do not introduce global resets or generic selectors.
- Scope JavaScript to section instances and support Shopify Theme Editor lifecycle events when JavaScript is required.
- Use Shopify-managed images, collections, products, menus, and forms in production; do not ship prototype external image URLs or static forms.
- Respect `prefers-reduced-motion`, keyboard navigation, semantic heading order, meaningful alt text, and contrast requirements.

## Validation and handoff

- Validate Liquid and JSON syntax after relevant edits.
- Verify Theme Editor add, remove, reorder, and setting changes for every custom section.
- Check desktop, tablet, and mobile layouts.
- Check storefront interactions, keyboard access, image fallbacks, and reduced-motion behavior.
- Report changed files, verification steps, known limitations, and a suggested commit message.

## Documentation

- Maintain `docs/decisions.md` for consequential technical decisions.
- Record completed documentation and implementation work in `docs/CHANGELOG.md`.
- Keep roadmap phases in `docs/roadmap/`.
