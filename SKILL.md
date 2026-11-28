---
name: prem-industries-ui
description: Design, build, redesign and review Prem Industries corporate website pages and sections using its established industrial visual language, existing brand tokens, editorial layouts, angular imagery, and accessible production-ready components. Use whenever creating or modifying website UI, components, responsive layouts, or page templates for Prem Industries.
---

# Prem Industries — Corporate UI Design Skill

## 1. Purpose and authority

Build a coherent manufacturing-group website, not a startup landing page, an ecommerce storefront, or a generic AI-generated template. Prem Industries' existing homepage and About page are the primary visual references. New pages should feel as if they were designed by the same team and belong to the same website.

**Order of authority:** the user's explicit task and scope → verified brand assets and existing production design tokens → this skill's visual rules → reference screenshots → suggested defaults. Do not perpetuate bugs, temporary placeholders, oversized gaps, broken wrapping, duplicated headings, or inaccurate copy visible in an existing page. Never overwrite unrelated pages to enforce this skill.

The reference pages use alternating white and dark-navy sections, photography-led heroes, asymmetrical editorial layouts, restrained orange and blue details, strong section titles, numbered industrial process elements, and a compact corporate header/footer. These characteristics are the visual foundation. Suggested numeric values below are implementation guidance, not measured source CSS.

## 2. Mandatory preflight

Before coding:

1. Inspect the actual page, route, component tree, shared layouts, global CSS, Tailwind configuration (if present), font configuration, theme variables, breakpoints, and existing UI primitives.
2. Locate the latest homepage and About page components and inspect their heading styles, gutters, section containers, colors, button styles, image treatments, and navigation.
3. Locate existing approved images, logo assets, business copy, internal routes and data sources. Reuse them rather than creating competing assets or hardcoded mock data.
4. Identify the exact sections in scope. Decide which existing layout patterns to reuse; do not introduce a new design system for a single page.
5. If reference screenshots are available, use them as composition references. Read actual source tokens rather than inferring exact values from compressed screenshots. If repository access is unavailable, explicitly report that limitation and provide a proposed design instead of claiming implementation.

## 3. Visual identity

### Design principles

- Enterprise, industrial, engineering-led and credible; quiet confidence rather than marketing spectacle.
- Image-first, editorial composition with clear hierarchy and deliberate alignment.
- Strong rectangular forms, restrained angular cuts, thin rules, and limited geometric accents.
- Broad full-width section backgrounds with consistent inner content alignment.
- Alternate light and dark sections purposefully. Do not make every section a card grid.
- Use white space to establish hierarchy, not to inflate page length.
- Use a few meaningful actions rather than multiple redundant calls to action.
- **No eyebrow headings:** start sections directly with the H2 or H1. Do not put tiny uppercase labels or decorative lines above the title. Existing genuine news categories, process numbers, navigation labels and meaningful metadata are allowed, but do not convert them into decorative heading labels.

### Color roles

Use existing theme variables and actual logo colors. The following swatches are visual references sampled from the supplied screenshots, not official brand specifications or a mandate to replace tokens:

| Role | Reference / fallback | Usage |
| --- | --- | --- |
| Deep corporate navy | `#0D1527` | Footer, dark sections, primary dark surfaces |
| Dark navy | `#081226` | Feature panels and deep backgrounds |
| Secondary dark surface | `#181F2C` | Dark content panels |
| Near-black | `#0F1016` | Sustainability/statement bands |
| Light editorial surface | `#F5F7FB` | News and related content |
| Pale cool surface | `#F8FFFF` | Featured resources, subtle light sections |
| White | `#FFFFFF` | Primary page surface |
| Brand blue | Resolve from repository | Links, active navigation, geometric accents |
| Brand orange/rust | Resolve from repository | Process numerals, small accents, selected actions |

Use navy or existing heading color on white. Use white or accessible light text on dark surfaces. Keep orange and blue accents secondary. Preserve official logo colors. Do not invent a new accent palette, pastel card colors, colorful gradients or arbitrary per-section colors. A localized dark photo scrim is allowed only for text legibility.

### Typography

Reuse the configured font family and weights. Do not introduce a new Google Font just to redesign one page. The homepage uses prominent bold navy titles; some legacy About page headings are lighter editorial display text. Prefer the updated homepage hierarchy for new sections, while preserving intentional established variants where appropriate.

Suggested fallback sizing when no matching source tokens exist:

| Element | Desktop | Mobile | Weight / behavior |
| --- | --- | --- | --- |
| Hero H1 | 48–64px | 32–40px | Strong, concise; natural wrapping |
| Section H2 | 36–48px | 28–34px | Bold, navy on light backgrounds |
| H3 | 20–26px | 18–22px | Medium to bold |
| Body | 15–16px | 15–16px | Regular; line height 1.55–1.7 |
| Metadata | 12–13px | 12–13px | Restrained, readable |

Use one H1 per page, logical H2/H3 nesting and semantic paragraphs. Prefer sentence case or the established heading casing. Do not force awkward word-by-word wraps or excessive line breaks. Keep long prose to roughly 55–75 characters per line where practical. Avoid large marketing text with tiny supporting copy.

### Spacing, grid and geometry

Use the existing shared site container and spacing scale. Suggested fallback: max content width 1200–1280px; desktop outer gutters 32–48px, tablet 24–32px, mobile 16–20px. Full-bleed images and background bands may extend outside the container deliberately. Maintain shared content edges across sections.

- Desktop section padding: 64–96px vertically; mobile: 40–56px.
- Main two-column gap: 32–56px; editorial card gap: 16–24px.
- Use a 12-column conceptual desktop grid, common splits 5:7, 6:6 or 7:5; avoid equal columns where one item clearly has priority.
- Use 1px neutral borders and square or restrained 0–6px radii. Existing components may retain their established radius if required for consistency.
- Prefer flat surfaces; no elevation stacks, heavy shadows or floating cards.
- Angular imagery: one or two clipped corners or a diagonal boundary, with a narrow navy/blue or orange accent where appropriate. Use CSS clip-path or SVG when necessary. Do not apply angular shapes to every block. Keep readable text outside clipped regions.
- Never create horizontal overflow or rely on absolute positioning for primary page layout.

## 4. Reusable component patterns

Choose from these patterns based on content purpose. Do not insert every pattern into every page.

### A. Corporate header and navigation

Reuse the shared header/footer, logo, top utility/contact strip, horizontal navigation and existing right-side contact/action treatment. Preserve existing dropdowns and mobile navigation behavior. Do not introduce a second header, shopping-cart controls, login buttons or unrelated actions unless requested. Keep header and footer consistent across routes.

### B. Photography-led hero

- Full-width industrial photography or existing video with a purposeful dark scrim for readability.
- Use a clear H1 and short supporting text, with one primary action if needed.
- Existing homepage pattern: right-aligned dark rectangular content panel, slide controls and image-led presentation.
- Existing About page pattern: full-bleed image with left-aligned light text and a compact CTA.
- Inner pages may use either established composition, whichever suits the page; do not use a centered SaaS hero by default.
- Prefer actual facilities, machinery, products or teams. No stock imagery that misrepresents company facilities. Preserve native media proportions; use cover crop only when it does not obscure important subjects.
- Add carousel or video only if useful and supported by existing data. Keep controls keyboard accessible; pause controls and reduced-motion behavior are required for auto-moving content.

### C. Business verticals band

Use a dark navy full-width band immediately after the homepage hero where already established. Present the three primary business verticals in the existing order/data: packaging, injection moulding, sheet metal. Use rectangular outlined panels, small orange numbered markers, short text and an actual route link. Keep equal visual weight across the three. On new pages, use a similar band only when it helps navigation or explains capabilities.

### D. About / company overview

A white section with a 5:7 or 6:6 layout. Put the heading, concise verified company description, two or three meaningful verified statistics and one or two relevant actions on one side; a substantial authentic photograph on the other. Use clipped corners or a thin geometric accent border. Statistics are plain large numbers separated by rules rather than individual colored cards. The updated homepage shows company facts such as 1966 and 4,75,000 sq ft; preserve the actual source labels and values rather than inferring their meaning or replacing them with invented claims. Stack text before media on mobile.

### E. News and updates (What's New at Prem)

Use a pale grey editorial section, direct section title and optional short introduction aligned alongside the heading. Include flat category tabs only when there is real filterable content; active tab has a thin underline. Use a large featured story alongside two stacked secondary stories (roughly 60:40). Featured story uses large imagery with readable lower overlay text; secondary stories use compact horizontal photo-and-copy rows, light borders and minimal radii. Keep category labels meaningful, preserve real content and link destinations. Prefer equal combined height, but let text wrap naturally; never clip content to match a fixed card height. Use a single column on small screens and horizontally scrollable tabs if required.

### F. Delivery model / manufacturing process

Use a white editorial two-column composition: direct bold title and introductory text on the left; horizontal requirement-study media row and angular factory photograph beneath it. Right side contains an existing production-planning/controlled-execution visual and structured operational points. Use simple orange outlined check or step icons, thin row separators, one unified surface and no individual floating cards. Use genuine process order and verified metrics only. Remove duplicate or unrelated content only when the task authorizes editorial changes. For a new process with sequential steps, a horizontal numbered flow or vertical timeline is acceptable if clearer than the two-column layout.

### G. Sustainability / corporate statement band

Full-width near-black or navy band with concise white text and optional real action. Follow with an image-backed statement or quotation panel when appropriate. Use subdued image treatment, a thin rectangular outline and sparing orange accent. Never fabricate executive quotes, certifications or sustainability targets. Remove the quote pattern entirely when no approved quote exists.

### H. Customer-focused execution / capabilities showcase

The homepage uses a white introductory column and a large dark-navy media-led content area. Build the right side as stacked horizontal feature rows with industrial photographs and dark text panels. Each row has a concise capability title, supporting copy and an actual detail link. Alternate media placement only if it improves rhythm, not randomly. Use matching image ratios and consistent row alignment. On mobile, stack image and copy within each row. Use accessible sticky positioning for an intro only when useful, not for essential navigation.

### I. Vision, mission, OEM capabilities and quality systems

Follow the About page's editorial pattern: direct statement heading and prose beside a large visual, followed when needed by a full-width split dark/media block. Group a small number of meaningful principles or capabilities into outlined rectangular panels with small numbered or icon accents. Quality/process stories can use vertically stacked media panels beside a concise intro. Preserve genuine business distinctions and do not repeat the same claims across sections. Avoid the source page's temporary grey placeholder images and cramped text wrapping; those are not design features.

### J. Featured resources, technology, related businesses

Use a light, optionally cool-tinted section with up to three editorial items per desktop row, actual thumbnails, titles, short descriptions and understated read-more links. Existing subtle world-map textures may be reused if already available and visually quiet; do not add decorative patterns by default. Related businesses may use compact photographic tiles. Event dates belong in a visible orange date marker only for actual events. Keep card structure consistent; no fabricated publication dates. Use the shared footer and newsletter only where already present or expressly required.

### K. Common controls and data states

- Buttons: rectangular, navy/brand-colored filled primary action; outlined or plain text secondary action. Prefer simple right arrows for navigational actions. No pill-shaped primary buttons.
- Tabs: text navigation and active underline; use accessible tab semantics when switching panels, ordinary links for route navigation.
- Cards: use only for genuinely grouped items. Favor editorial image/content rows over generic icon grids.
- Forms: visible labels, consistent borders, clear required/error states, restrained actions. No unnecessary multi-step flow.
- Loading, empty and error states: match the existing theme, preserve usable layout, and provide meaningful copy. Do not use fake content or render empty placeholder rectangles as final imagery.

## 5. Page composition recipes

**Homepage (observed updated order):** shared header → hero → business verticals → About Prem → What's New at Prem → Delivery Model → sustainability/statement → customer-focused execution/capabilities → featured resources → shared footer. Preserve this order unless instructed otherwise.

**About / company page:** shared header → page hero → company/vision introduction → split media feature → OEM capabilities/quality principles → corporate statement → quality or capability stories → relevant contact CTA → technology/resources → related businesses → footer. Retain the actual content hierarchy; this is a pattern, not an obligation to reproduce every legacy block.

**Business vertical / manufacturing page:** hero → concise introduction → actual product or capability showcase → manufacturing processes → relevant quality/infrastructure evidence → related products or inquiry → footer.

**Product listing:** concise context → useful category navigation or filters where supported → image-led product listings → relevant specifications/details and inquiry. Use existing product data; avoid ecommerce controls unless requested.

**Infrastructure / sustainability / careers / contact:** choose relevant editorial sections, real evidence, and one clear page action; omit irrelevant homepage patterns. Preserve the established header, container, typography, palette and footer. These additional recipes are proposed extensions of the reference design language, not descriptions of existing pages.

## 6. Responsive, accessibility and interaction rules

- Follow existing project breakpoints; if none, use approximately 640px, 768px, 1024px and 1280px as needed. Do not create arbitrary device-specific CSS.
- Desktop: use aligned content containers, image-led columns and purposeful full-width bands.
- Tablet: reduce gaps and heading sizes; retain two columns only if text remains comfortable.
- Mobile: stack columns in logical reading order; use full-width media, simpler angular treatments and a single-column editorial feed. Avoid tiny multi-column content.
- Test at approximately 360, 390, 768, 1024, 1440 and 1920px widths where tooling permits. Check long titles and real data lengths.
- Meet WCAG AA contrast targets (4.5:1 normal text, 3:1 large text and relevant UI boundaries). Provide visible focus, keyboard access, semantic headings, meaningful image alt text and accessible names for icon controls.
- Prefer touch targets around 44px; never rely on hover alone. Preserve existing navigation and functional links.
- Use restrained 150–250ms state transitions when needed. Respect prefers-reduced-motion. No scroll hijacking, parallax overload, entrance effects on every section or motion that blocks content.
- Use responsive image sizes, explicit dimensions/aspect ratios and existing optimized image infrastructure. Lazy-load below-fold media; prioritize only the actual critical hero asset. Do not stretch photos or use oversized assets without reason.

## 7. Engineering rules for AI agents

- Work within the existing framework. If Next.js/React/Tailwind is present, reuse its actual conventions; do not migrate frameworks or add component libraries just to reproduce this visual language.
- Reuse shared containers, typography, tokens, buttons, header/footer, media wrappers and data adapters. Extract reusable components when the pattern genuinely repeats; avoid abstractions for one-off details.
- Preserve server/client boundaries, existing data fetching, functionality, routes, forms, metadata, structured data and analytics. Do not turn entire pages into client components for minor interactivity.
- Render text as semantic HTML, not embedded in a newly generated image. Use local/approved assets and existing image optimization. Do not use unrelated image placeholders in a completed UI.
- Do not invent claims, logos, customers, certifications, facility sizes, statistics, awards, product specifications, event dates or links. If verified data is unavailable, omit the claim or report the blocker.
- Keep changes narrowly scoped. Remove replaced duplicate markup, unused imports and obsolete styles after checking references; do not delete unrelated code or assets.
- Never make decorative controls nonfunctional. Never claim that a build, screenshot comparison or browser test succeeded unless it was actually run.

## 8. Prohibited design patterns (hard rules)

No generic AI/SaaS aesthetic; no eyebrow headings; no glassmorphism; no neon or decorative gradients; no gratuitous bento grids; no excessive pill badges, rounded cards or drop shadows; no floating ornaments, random blobs or decorative icon overload; no generic feature grids where an editorial layout fits better; no multiple competing CTAs; no giant blank regions; no placeholder photos in finished designs; no inconsistent fonts or section widths; no text squeezed into unreadable narrow columns; no fabricated business evidence. Avoid changing brand identity, navigation or footer for a task that does not request it.

## 9. Required review before handoff

Check the implementation against the following acceptance criteria:

- [ ] It visibly belongs to the current Prem Industries website and matches the established visual language.
- [ ] Only requested pages/sections were changed; the shared UI remains consistent.
- [ ] Main headings start directly, without decorative eyebrows.
- [ ] Layout is image-led, professionally aligned and responsive; no clipping, overflow or excessive whitespace.
- [ ] Actual brand tokens, fonts and approved assets are reused; any fallback is explicitly reported.
- [ ] Content and company claims are verified; no temporary grey media blocks or dummy links remain.
- [ ] All interactions work, including filters, tabs, forms and navigation where applicable.
- [ ] Accessibility and responsive states are checked, including mobile and reduced motion.
- [ ] No avoidable duplicate components, obsolete imports or dead styles remain from this change.
- [ ] Run available lint, type-check, tests and production build; capture screenshots at representative widths when browser tooling is available.

If a check cannot be performed, state why and mark it as unverified. In the final handoff, summarize changed files/components, existing patterns reused, assumptions/fallbacks, validation actually run, and remaining blockers. Do not perform unrelated refactoring.

## 10. Invocation examples

- "Use the Prem Industries UI skill to create the Sheet Metal business page using existing content and photographs."
- "Redesign the sustainability section following this skill. Preserve the rest of the homepage."
- "Review this page against the Prem Industries UI skill and fix only the layout, spacing and visual inconsistencies."

When a user asks for a design mockup or implementation plan only, apply the same rules without modifying the codebase. When implementation is requested, inspect the repository first, then implement and verify within scope.
