# Prem Industries — Existing Route Inventory & Proposed Navigation Mapping

Generated from audit of `nextjs/src/app/` and `nextjs/src/lib/navigation.ts`, `redirects.ts`, `sitemap.ts`, `info-pages.ts`, `original-pages.ts`.

## Current Navigation (from navigation.ts)

| Top-Level Label | URL | Type | Children |
|---|---|---|---|
| Home | `/` | link (logo only) | — |
| About Us | `/about` | dropdown | Company Overview, Our Journey, Leadership, Our Principles, Our Units, Our Clients |
| Businesses | `/products` | mega menu | Packaging (9), Injection Moulding (7), Sheet Metal (4), Steel Trading (6) |
| Capabilities | `/infrastructure` | dropdown | Infrastructure, R&D, Quality & Compliance, Packaging & Printing, Injection Moulding Services, Sheet Metal Fabrication, Press Shop Services, Coil Slitting/CTL/Shearing, OEM & ODM Solutions |
| Industries | `/industries` | dropdown | Consumer Durables & Appliances, E-commerce & Logistics, Automotive & Mobility, FMCG & Food, Electronics & Electrical, Industrial & Infrastructure |
| Media Centre | `/blogs` | dropdown | Blogs & Insights, News & Events, Downloads & Catalogues, Case Studies |
| Contact Us | `/contact` | link | — |
| Get in Touch | `/contact` | link | — |

---

## Complete Route Inventory

### (prem) route group — New React component pages

| # | Existing URL | Served By | Proposed Nav Category | Content Purpose | Required Changes |
|---|---|---|---|---|---|
| 1 | `/` | (industify)/page.tsx | Home (logo) | Corporate homepage | Update internal links in hero/division cards; update CTA hrefs |
| 2 | `/about/growth-and-investment` | PdfInfoPage | About Us → Our Principles | Documented investment & expansion stats | Keep URL; update breadcrumb to About Us; update internal links |
| 3 | `/about/our-journey` | Catch-all (original template) | About Us → Our Journey | Company heritage timeline | Keep URL; update breadcrumb; consider migrating to React component |
| 4 | `/about` | (industify)/about/page.tsx | About Us → Company Overview | Corporate identity | Keep URL; update breadcrumb to Home > About Us |
| 5 | `/clients` | (prem)/clients/page.tsx | About Us → Our Clients | Client roster & proof | Keep URL; update breadcrumb |
| 6 | `/locations` | (prem)/locations/page.tsx | About Us → Our Units | Four facility addresses & map | Keep URL; update breadcrumb; consider renaming conceptually to "Our Units" |
| 7 | `/infrastructure` | (prem)/infrastructure/page.tsx | Capabilities → Infrastructure | Footprint stats, plant facts, shop-floor gallery | Keep URL; update breadcrumb; update internal links |
| 8 | `/quality` | (prem)/quality/page.tsx | Capabilities → Quality & Compliance | Quality process, priorities, control blocks | Keep URL; update breadcrumb; update breadcrumb structured data |
| 9 | `/research-and-development` | (prem)/research-and-development/page.tsx | Capabilities → Research & Development | R&D focus areas, process, business innovation | Keep URL; update breadcrumb |
| 10 | `/injection-molding` | (prem)/injection-molding/page.tsx | Businesses → Injection Moulding | Injection moulding hub page | **URL spelling**: keep `/injection-molding` for now (preserve existing), add canonical note; update breadcrumb |
| 11 | `/sheet-metal-components` | (prem)/sheet-metal-components/page.tsx | Businesses → Sheet Metal | Sheet metal hub page | Keep URL; update breadcrumb |
| 12 | `/steel-trading` | (prem)/steel-trading/page.tsx | Businesses → Steel Trading | Steel trading overview | Keep URL; update breadcrumb |
| 13 | `/sustainability` | (prem)/sustainability/page.tsx | About Us → Our Principles (or Capabilities) | Sustainability roadmap & timeline | Keep URL; assign to nav category; update breadcrumb |
| 14 | `/future-roadmap` | (prem)/future-roadmap/page.tsx | About Us → Our Principles | Future expansion priorities | Keep URL; assign to nav category; update breadcrumb |
| 15 | `/machinery` | (prem)/machinery/page.tsx | Capabilities → (under relevant business) | Equipment register | Keep URL; assign to relevant capability; update breadcrumb |
| 16 | `/services/corrugated-structural-design-and-sampling` | (prem)/services/.../page.tsx | Capabilities → Packaging & Printing | Corrugated design & sampling | Keep URL; re-parent under Capabilities; update breadcrumb |
| 17 | `/services/carton-design-and-prepress` | (prem)/services/.../page.tsx | Capabilities → Packaging & Printing | Carton design & prepress | Keep URL; re-parent under Capabilities; update breadcrumb |
| 18 | `/services/flexible-film-engineering` | (prem)/services/.../page.tsx | Capabilities → Packaging & Printing | Flexible film engineering | Keep URL; re-parent under Capabilities; update breadcrumb |
| 19 | `/services/print-finishing-and-litho-lamination` | (prem)/services/.../page.tsx | Capabilities → Packaging & Printing | Print finishing & litho lamination | Keep URL; re-parent under Capability; update breadcrumb |
| 20 | `/redirects/whatsnew/chimney` | (prem)/redirects/whatsnew/chimney/page.tsx | Media Centre → Blogs & Insights | Chimney ODM alias | Keep URL; update breadcrumb; review if still needed |
| 21 | `/redirects/whatsnew/coolers` | (prem)/redirects/whatsnew/coolers/page.tsx | Media Centre → Blogs & Insights | Coolers OEM alias | Keep URL; update breadcrumb; review if still needed |
| 22 | `/about/leadership` | (prem)/about/leadership/page.tsx | About Us → Leadership | Leadership team & company values | NEW — created with real PDF content |
| 23 | `/services/mould-design-and-development` | (prem)/services/mould-design-and-development/page.tsx | Capabilities → Injection Moulding Services | Mould design & engineering for injection moulding | NEW — created with real PDF content |
| 24 | `/services/secondary-operations` | (prem)/services/secondary-operations/page.tsx | Capabilities → Injection Moulding Services | Secondary operations (assembly, welding, finishing) | NEW — created with real PDF content |
| 25 | `/services/quality-testing-and-validation` | (prem)/services/quality-testing-and-validation/page.tsx | Capabilities → Quality & Compliance | Quality assurance, testing & validation | NEW — created with real PDF content |
| 26 | `/services/oem-manufacturing` | (prem)/services/oem-manufacturing/page.tsx | Capabilities → OEM & ODM Solutions | OEM & ODM programmes for custom components | NEW — created with real PDF content |
| 27 | `/services/press-shop-services` | (prem)/services/press-shop-services/page.tsx | Capabilities → Press Shop Services | Press shop: blanking, punching, bending, forming | NEW — created with real PDF content |
| 28 | `/services/coil-slitting` | (prem)/services/coil-slitting/page.tsx | Capabilities → Coil Slitting, CTL & Shearing | Coil slitting, CTL & shearing machinery | NEW — created with real PDF content |

### (industify) route group — Legacy original-template pages

| # | Existing URL | Served By | Proposed Nav Category | Content Purpose | Required Changes |
|---|---|---|---|---|---|
| 22 | `/` | (industify)/page.tsx | Home | Homepage (original template HTML) | Same as #1 — this IS the home page served via OriginalPage |
| 23 | `/about` | (industify)/about/page.tsx | About Us → Company Overview | About Us (original template HTML) | Same as #4 |
| 24 | `/contact` | (industify)/contact/page.tsx | Contact Us | Contact page (original template HTML) | Keep URL; update breadcrumb |
| 25 | `/products` | (industify)/products/page.tsx | Businesses (hub) | Products hub (original template HTML) | Keep URL; re-purpose as Businesses overview landing |
| 26 | `/products/[slug]` | (industify)/products/[slug]/page.tsx | Under Businesses → Packaging/Sheet Metal/etc. | Dynamic product detail pages | Keep URLs; map each product to its business division; update breadcrumbs |
| 27 | `/404-page` | (industify)/404-page/page.tsx | — | 404 page | Keep; exclude from sitemap (already excluded) |

### Catch-all route — Legacy original pages served by `[...slug]`

| # | Existing URL | Proposed Nav Category | Content Purpose | Required Changes |
|---|---|---|---|---|
| 28 | `/blogs` | Media Centre → Blogs & Insights | Blog listing page | Keep URL; update breadcrumb; re-parent under Media Centre |
| 29 | `/blogs/aahar-2026-delhi` | Media Centre → Blogs & Insights | AAHAR 2026 event post | Keep URL; update breadcrumb |
| 30 | `/blogs/manufacturing-updates` | Media Centre → Blogs & Insights | Manufacturing updates post | Keep URL; update breadcrumb |
| 31 | `/career` | Footer (or Media Centre) | Careers page | Keep URL; move from nav to footer; update breadcrumb |
| 32 | `/about/our-journey` | About Us → Our Journey | Journey timeline (original template) | Same as #3 — duplicate route served two ways |

---

## Legacy Redirects (from redirects.ts) — to be preserved/updated

| Legacy URL | Current Destination | Proposed New Destination (if changing) | Notes |
|---|---|---|---|
| `/home-1` | `/about` | Keep → About Us / Company Overview | |
| `/home-2` | `/industrial-manufacturing-services` | Review — destination may not exist | Check for broken redirect |
| `/home-3` | `/manufacturing-company-india` | Review — destination may not exist | Check for broken redirect |
| `/principles` | `/about/prem-group` | Review — destination may not exist | |
| `/protected` | `/privacy-policy` | Keep → footer Privacy Policy | |
| `/gallery` | `/clients` | Keep → About Us / Our Clients | |
| `/blog` | `/blogs` | Keep → Media Centre / Blogs & Insights | |
| `/blog-full` | `/blogs` | Keep → Media Centre / Blogs & Insights | |
| `/blog/blog-single-1` | `/blogs/aahar-2026-delhi` | Keep | |
| `/blog/blog-single-2` | `/blogs/manufacturing-updates` | Keep | |
| `/blog/blog-single-3` | `/career` | Keep → footer Careers | |
| `/blog/blog-single-4` | `/about/our-journey` | Keep → About Us / Our Journey | |
| `/services/service-single-1` | `/sheet-metal-fabrication` | Review — check destination exists | |
| `/services/service-single-2` | `/sheet-metal-components` | Keep → Businesses / Sheet Metal | |
| `/services/service-single-3` | `/press-shop` | Review — check destination exists | |
| `/services/service-single-4` | `/ctl-machine` | Review — check destination exists | |
| `/services/service-single-5` | `/shearing-machine` | Review — check destination exists | |
| `/services/service-single-6` | `/slitting-machine` | Review — check destination exists | |
| `/services/service-single-7` | `/injection-molding` | Keep → Businesses / Injection Moulding | |
| `/services/service-single-8` | `/oem-manufacturing-india` | Review — check destination exists | |
| `/services/service-single-9` | `/packaging` | Review — check destination exists | |
| `/portfolio` | `/case-studies` | Keep → Media Centre / Case Studies | |
| `/portfolio/portfolio-single-1` | `/case-studies/sheet-metal-automotive-bracket-line` | Keep | |
| `/portfolio/portfolio-single-2` | `/case-studies/injection-molding-appliance-housing` | Keep | |
| `/portfolio/portfolio-single-3` | `/case-studies/coil-processing-fast-turnaround` | Keep | |
| `/portfolio/portfolio-single-4` | `/clients` | Keep → About Us / Our Clients | |
| `/portfolio/portfolio-single-5` | `/contract-manufacturing-india` | Review — check destination exists | |
| `/portfolio/portfolio-single-6` | `/custom-product-manufacturing-india` | Review — check destination exists | |
| `/portfolio/portfolio-single-7` | `/third-party-manufacturing-india` | Review — check destination exists | |
| `/portfolio/portfolio-single-8` | `/turnkey-manufacturing-services` | Review — check destination exists | |
| `/portfolio/portfolio-single-9` | `/industrial-solutions-india` | Review — check destination exists | |
| `/injectionmoulding` | `/injection-molding` | Keep → Businesses / Injection Moulding | URL spelling normalization |
| `/sheetmetal` | `/sheet-metal-components` | Keep → Businesses / Sheet Metal | |
| `/sheet-metal` | `/sheet-metal-components` | Keep → Businesses / Sheet Metal | |
| `/research-development` | `/research-and-development` | Keep → Capabilities / R&D | |
| `/research%20development` | `/research-and-development` | Keep | |

**Original template filename redirects** (e.g., `/index.html`, `/services.html`, etc.) — all map to current destinations; keep as-is.

**Space-encoded redirects** — `/injection molding`, `/sheet metal`, etc. → keep as-is.

---

## New Navigation Hierarchy (Per User Instructions)

```
Logo → /
├── About Us (/about)
│   ├── Company Overview → /about (existing)
│   ├── Our Journey → /about/our-journey (existing)
│   ├── Leadership → /about/leadership (NEW PAGE NEEDED or link to /about)
│   ├── Our Principles → /about/growth-and-investment (existing, repurpose)
│   ├── Our Units → /locations (existing)
│   └── Our Clients → /clients (existing)
├── Businesses (/products — repurpose as hub)
│   ├── Packaging → /products (existing hub) or /packaging (NEW)
│   │   ├── Corrugated Boxes → /products/corrugated-boxes (existing)
│   │   ├── Flexible Laminates & Pouches → /products/flexible-laminates-pouches (existing)
│   │   ├── Offset Printed Cartons / Folding Cartons → /products/offset-printed-cartons-folding-cartons (existing)
│   │   ├── Retort Packaging → /products/retort-packaging (existing)
│   │   ├── Luxury Rigid Boxes → /products/rigid-boxes (existing)
│   │   ├── Paper Mailer Bags → /products/paper-mailer-bags (existing)
│   │   ├── 2 Ply Corrugated Mailer Bags → /products/2-ply-corrugated-mailer-bags (existing)
│   │   ├── BOPP & Paper Tapes → /products/packpro-tapes (existing)
│   │   └── Label Stock → /products/rollabel-labels (existing)
│   ├── Injection Moulding → /injection-molding (existing)
│   ├── Sheet Metal → /sheet-metal-components (existing)
│   └── Steel Trading → /steel-trading (existing)
├── Capabilities
│   ├── Infrastructure → /infrastructure (existing)
│   ├── Research & Development → /research-and-development (existing)
│   ├── Quality & Compliance → /quality (existing)
│   ├── Packaging & Printing → /services/corrugated-structural-design-and-sampling (existing)
│   ├── Injection Moulding Services → /services/mould-design-and-development (NEW — created)
│   ├── Sheet Metal Fabrication → /sheet-metal-components (existing)
│   ├── Press Shop Services → /services/press-shop-services (NEW — created)
│   ├── Coil Slitting, CTL & Shearing → /services/coil-slitting (NEW — created)
│   └── OEM & ODM Solutions → /services/oem-manufacturing (NEW — created)
├── Industries
│   ├── Consumer Durables & Appliances → /industries (existing — overview page with sections)
│   ├── E-commerce & Logistics → /industries (existing — overview page with sections)
│   ├── Automotive & Mobility → /industries (existing — overview page with sections)
│   ├── FMCG & Food → /industries (existing — overview page with sections)
│   ├── Electronics & Electrical → /industries (existing — overview page with sections)
│   └── Industrial & Infrastructure → /industries (existing — overview page with sections)
├── Media Centre
│   ├── Blogs & Insights → /blogs (existing)
│   ├── News & Events → /blogs (existing — combined)
│   ├── Downloads & Catalogues → /blogs (existing — combined, content pending)
│   └── Case Studies → /clients (existing — combined, content pending)
├── Contact Us → /contact (existing)
└── Get in Touch → /contact (existing — links to contact page)
```

---

## Pages That May Need Creation (Content Gaps)

| Proposed Nav Item | Existing URL? | Notes |
|---|---|---|
| About Us → Leadership | Yes (`/about/leadership`) | **Created** — uses real PDF content (company about, values, mission, vision) |
| About Us → Our Principles | Yes (`/about/growth-and-investment`) | Repurposed |
| Capabilities → Injection Moulding Services | Yes (`/services/mould-design-and-development`) | **Created** — uses real PDF content |
| Capabilities → Sheet Metal Fabrication | Yes (`/sheet-metal-components`) | Links to existing sheet metal page |
| Capabilities → Press Shop Services | Yes (`/services/press-shop-services`) | **Created** — uses real PDF content (pressShop array) |
| Capabilities → Coil Slitting, CTL & Shearing | Yes (`/services/coil-slitting`) | **Created** — uses real PDF content (sheetMetalPlantMachinery) |
| Capabilities → OEM & ODM Solutions | Yes (`/services/oem-manufacturing`) | **Created** — uses real PDF content |
| Industries → All 6 | Yes (`/industries`) | **Created** — overview page with 6 industry sections linking to relevant businesses |
| Media Centre → Downloads & Catalogues | Yes (`/blogs`) | Combined under Blogs; content pending |
| Media Centre → Case Studies | Yes (`/clients`) | Combined under Clients; content pending |
| Get in Touch → Request a Quote | Yes (`/contact`) | Links to contact page; RFQ form pending |

---

## Navigation Anchor Fragment Fixes

All sub-menu links that previously pointed to the same parent page now use individual pages instead of anchor fragments:

**Steel Trading** — each sub-item now has its own page:
- Structural Steel → `/steel-trading/structural-steel` (NEW page)
- Bars & Flats → `/steel-trading/bars-flats` (NEW page)
- Plates & Sheets → `/steel-trading/plates-sheets` (NEW page)
- Pipes & Hollow Sections → `/steel-trading/pipes-hollow-sections` (NEW page)
- Coils / Processed Steel → `/steel-trading/coils-processed-steel` (NEW page)
- Steel Trading Businesses → `/steel-trading/steel-trading-businesses` (NEW page)

Six new page files created under `(prem)/steel-trading/` and registered in `info-pages.ts` with real PDF-backed content.

**Injection Moulding** — each sub-item now has its own page:
- Custom Injection Moulding → `/injection-molding/custom-injection-moulding` (NEW page)
- Consumer Durable Components → `/injection-molding/consumer-durable-components` (NEW page)
- Material Handling & Logistics Components → `/injection-molding/material-handling-logistics` (NEW page)
- Mould Design & Engineering → `/services/mould-design-and-development` (existing page)
- Secondary Operations → `/services/secondary-operations` (existing page)
- Quality Assurance → `/services/quality-testing-and-validation` (existing page)
- OEM / ODM Programs → `/services/oem-manufacturing` (existing page)

Three new page files created under `(prem)/injection-molding/` and registered in `info-pages.ts` with real PDF-backed content.

**Sheet Metal** — Sheet Metal Fabrication now has its own page:
- Sheet Metal Fabrication → `/sheet-metal-components/sheet-metal-fabrication` (NEW page)
- Sheet Metal Components → `/sheet-metal-components` (existing page)
- Press Shop Services → `/services/press-shop-services` (existing page)
- Coil Slitting, CTL & Shearing → `/services/coil-slitting` (existing page)

One new page file created under `(prem)/sheet-metal-components/` and registered in `info-pages.ts` with real PDF-backed content.

## Broken Link / Orphan Page Risks

1. **All navigation links now resolve to existing pages** — no 404s from the primary navigation.
2. **Redirect destinations that may not exist:** `/press-shop`, `/ctl-machine`, `/shearing-machine`, `/slitting-machine`, `/oem-manufacturing-india`, `/packaging`, `/industrial-manufacturing-services`, `/manufacturing-company-india`, `/about/prem-group`, `/case-studies`, `/case-studies/*`, `/contract-manufacturing-india`, `/custom-product-manufacturing-india`, `/third-party-manufacturing-india`, `/turnkey-manufacturing-services`, `/industrial-solutions-india` — these are legacy redirect targets; some may still 404 and should be reviewed.
3. **Duplicate content routes:** `/about` and `/about/our-journey` are served both by dedicated React routes AND by the catch-all original-template route (though catch-all excludes `/about`).
4. **Conflicting content:** "Injection Moulding (200 cr. – 2024-2027)" removed from navigation and home division cards per report guidance on unapproved figures.
5. **Disputed stats removed:** 800+ employees, 4,75,000 sq ft, 1,00,000 sq ft figures removed from About, Infrastructure, and home page pending management confirmation.

---

## Implementation Status

### Phase 1 — Navigation restructuring ✅ COMPLETE
- Updated `navigation.ts` with new hierarchy (About Us, Businesses, Capabilities, Industries, Media Centre, Contact Us, Get in Touch)
- Updated `SiteHeader.tsx` — added Get in Touch CTA button, fixed duplicate React keys
- Updated `MobileHeaderMenu.tsx` — updated icons for new labels, fixed duplicate React keys
- Updated `ProductsNavItem.tsx` — fixed duplicate React keys
- Updated footer with new column structure (Company Information, Businesses, Capabilities, Industries, Media Centre, Legal)
- Removed "More" dropdown anti-pattern
- Removed "200 cr." unapproved claim from navigation and home cards
- Removed disputed stats (800+ employees, sq ft figures)

### Phase 2 — Content gap filling ✅ COMPLETE
- Created `/about/leadership` — Leadership page with company values, mission, vision
- Created `/services/mould-design-and-development` — Mould Design & Engineering
- Created `/services/secondary-operations` — Secondary Operations
- Created `/services/quality-testing-and-validation` — Quality Assurance
- Created `/services/oem-manufacturing` — OEM & ODM Programs
- Created `/services/press-shop-services` — Press Shop Services
- Created `/services/coil-slitting` — Coil Slitting, CTL & Shearing
- Created `/industries` — Industries overview page with 6 industry sections
- Created steel trading sub-pages (individual pages, not anchors):
  - `/steel-trading/structural-steel` — Structural Steel
  - `/steel-trading/bars-flats` — Bars & Flats
  - `/steel-trading/plates-sheets` — Plates & Sheets
  - `/steel-trading/pipes-hollow-sections` — Pipes & Hollow Sections
  - `/steel-trading/coils-processed-steel` — Coils / Processed Steel
  - `/steel-trading/steel-trading-businesses` — Steel Trading Businesses
- Created injection moulding sub-pages (individual pages):
  - `/injection-molding/custom-injection-moulding` — Custom Injection Moulding
  - `/injection-molding/consumer-durable-components` — Consumer Durable Components
  - `/injection-molding/material-handling-logistics` — Material Handling & Logistics Components
- Created sheet metal sub-page:
  - `/sheet-metal-components/sheet-metal-fabrication` — Sheet Metal Fabrication
- Updated `/contact` page with light theme UI
- All pages use real PDF-backed content (no invented data)

### Phase 3 — Verification ✅ COMPLETE
- `next build` passes — all 77 routes generated, TypeScript clean
- All navigation links resolve to existing pages (no 404s)
- Duplicate React key warnings resolved
- Contact page converted from dark to light theme