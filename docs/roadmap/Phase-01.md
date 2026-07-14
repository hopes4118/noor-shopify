# Phase 01 — Repository Baseline

## Purpose

Establish a reliable understanding of the repository before feature work. This phase protects existing work and creates a shared technical baseline for a long-lived theme.

## Scope

- Inventory Dawn architecture and the current homepage composition.
- Identify uncommitted custom work and preserve it.
- Identify custom prototype files, their dependencies, and production risks.
- Identify Dawn sections and snippets that should remain the preferred foundation.

## Findings

- The theme is Dawn 15.5 with standard Online Store 2.0 layout, templates, sections, snippets, assets, config, and locales.
- `templates/index.json` currently composes the homepage from `noor-hero`, Dawn `image-banner`, and Dawn `featured-collection`.
- `noor-hero` is recognized by the Theme Editor and has a preset.
- The custom prototype CSS and JavaScript are not currently referenced by `layout/theme.liquid` in this checkout.
- The prototype CSS and JavaScript need scoping/refactoring before production use.

## Files affected

Documentation only:

- `AGENTS.md`
- `docs/*`

## Exit criteria

- Current architecture, custom work, and risks are documented.
- No production source files are modified.
