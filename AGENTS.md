<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Mandatory UI Design System Instructions (Prem Industries)

Every agent working on frontend or UI tasks MUST read and follow all six `.opencode/` UI documentation files before designing, building, or modifying any user interface:

1. `.opencode/UI-DESIGN-SYSTEM.md` — Complete visual identity: colours, typography, spacing, layout, borders, animation, accessibility
2. `.opencode/UI-COMPONENTS.md` — Approved component patterns: navigation, mega menus, hamburger menus, heroes, buttons, footers, product showcases, sliders, forms
3. `.opencode/UI-PAGE-PATTERNS.md` — Reusable page layouts: homepage, about, products, infrastructure, R&D, quality, sustainability, clients, contact, info pages
4. `.opencode/UI-RESTRICTIONS.md` — Prohibited design patterns and mandatory visual quality standards
5. `.opencode/UI-DESIGN-PREFERENCES.md` — Permanent design preferences: preferred vs prohibited design style, hero standards, brand colour application
6. `.opencode/UI-DESIGN-DECISIONS.md` — Approved design decisions, rejected patterns, reusable component references, technical issues, decision log

### Mandatory Workflow Before Every UI Task

1. Read all project UI instruction files (the six `.opencode/` docs above)
2. Understand the purpose of the requested page or component
3. Inspect similar existing pages in the codebase
4. Identify reusable components and established patterns from UI-COMPONENTS.md
5. Determine the appropriate content hierarchy
6. Implement the UI using the existing visual language from UI-DESIGN-SYSTEM.md
7. Preserve existing responsive behaviour
8. Verify consistency with the rest of the website
9. Review the result for prohibited design patterns from UI-RESTRICTIONS.md
10. Run lint, type checking, and build validations

### Core Rules

- Do NOT start designing a page from scratch when an appropriate pattern already exists
- Reuse existing components rather than creating unnecessary duplicates
- Do NOT introduce a new font, colour, button style, spacing system, or design pattern without explicit approval
- Do NOT generate generic AI-designed or "vibe-coded" UI
- Preserve existing functionality: business logic, API integrations, routing, SEO metadata, structured data, forms, accessibility, authentication
- The existing website's approved visual identity is the primary source of truth

## Static Website Content Architecture

These rules apply to predefined, static website presentation content and reconcile with the component-reuse guidance above by keeping reusable runtime behaviour separate from independently editable page content.

1. All predefined visible page content must be authored directly in JSX.
2. Do not store static presentation content in external data files.
3. Do not use generic props-based templates for independently editable static pages.
4. Do not render predefined static cards, paragraphs or lists using array mapping.
5. Use explicit route directories for predefined pages.
6. Allow duplication of static markup when it improves independent editability.
7. Preserve shared functional components, runtime state, framework configuration and operational utilities.
8. Preserve the existing design system, functionality and SEO.
