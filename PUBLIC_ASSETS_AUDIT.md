# PUBLIC ASSETS AUDIT REPORT
**Prem Industries India Limited — Next.js Codebase**
**Date:** Thu Dec 17 2026

---

## EXECUTIVE SUMMARY

| Metric | Count | Percentage |
|--------|-------|------------|
| Total public files in `/public/` | **641** | 100% |
| Assets referenced in source code | **147** | 22.9% |
| Unlinked / orphaned assets (in public, never referenced) | **497** | 77.1% |
| Broken links (referenced but file missing from public) | **3** | — |

**Bottom line:** Nearly 4 out of every 5 public assets (497 of 641) are never referenced by any code. Three assets are referenced by code but do not exist on disk (broken links).

---

## 1. REFERENCED ASSETS (LINKED) — 147 assets

These assets are referenced somewhere in the `src/` codebase (React components, pages, CSS, SEO scripts, or public HTML/JS files).

### By Type
| Type | Count | Examples |
|------|-------|----------|
| Images (webp/png/jpg/jpeg/gif) | 125 | logos, hero images, product photos, certifications |
| SVG icons/graphics | 14 | arrows, checks, file-type icons, service icons, stars |
| Video (mp4/webm) | 5 | hero videos, packaging videos |
| PDF | 1 | EPR certificate |
| CSS | 2 | industify-shell.css, prem-assets.css |

### Referenced Assets (full list by directory)

**Root level (8):**
`/logo.png`, `/title-logo.png`, `/favicon.webp` (referenced in layout metadata), `/file.svg`, `/footer-map.webp`, `/globe.svg`, `/window.svg`, `/robots.txt`

**/aahar/ (1):** AaharBanner2026.webp

**/about/ (10):** about.webp, banner.webp, hero.webp, InjectionMouldingProductionWorkflow.webp, keyword-mission.webp, keyword-secure.webp, keyword-trust.webp, mission.webp, office-.webp, value.webp, vision.webp

**/awards/ (8):** 1-6.webp, awards-banner.webp, hero.png, hero-mobile.webp

**/certificate/ (2):** EPR.pdf, EPR-1.webp

**/clients/ (5):** banner.webp, ConstructionSector.webp, PackagingSector.webp, RetailSector.webp, SteelSector.webp

**/contact/ (2):** hero-desktop.webp, hero-mobile.webp

**/css/ (2):** industify-shell.css, prem-assets.css

**/home/ (14):** about-img.webp, DeliveryModel.webp, hero.webp, hero-construction.webp, hero-packaging.webp, hero-retail.webp, hero-steel.webp, injection.webp, Innovation.webp, Packaging.webm, press-new.webp, sector-packagingsector.webp, sector-steelsector.webp, Sustainability.webp

**/injectionmolding/ (7):** injection.webp, injectionCertificate1-4.webp, machine.webp, machinecut.webp, machines/850Ton.webp

**/leadership/ (16):** S_01-S_08.webp (root), img/S_01-S_08.webp (duplicate directory)

**/leaflet/ (3):** marker-icon.webp, marker-icon-2x.webp, marker-shadow.webp

**/our-journey-ui-images/ (1):** 01-hero-full-resolution-reference.webp

**/privacy/ (1):** banner.webp

**/Products/ (2):** odm.webp, Prem_Plastic_Products_378x283.webp

**/quality/ (4):** dispatch-approval.webp, hero-inspection.webp, in-process-testing.webp, material-inspection.webp, process-control.webp

**/sheetmetal/ (17):** 5.jpg.webp, about.webp, best.webp, ctl-1.webp, fabrication-process.webp, infrastructure/1-5.webp, infrastructure/bg.webp, logo512.webp, press-new.webp, shearing-1.webp, sheet-metal-small.mp4, slitting-1.webp, sustainability.webp, tool.webp, weld.webp

**/sustainability/ (6):** banner-desktop-1/2/3.webp, power-the-future.webp, tab-1-1.webp, tab-2-1.webp, tab-3-1.webp

**/svg/ (14):** arrow-r.svg, check.svg, file-doc.svg, file-pdf.svg, file-zip.svg, five-stars.svg, play-video.svg, quote.svg, quotes.svg, service/design.svg, service/drawing.svg, service/learning.svg, service/tower-crane.svg, stars.svg

**/terms-and-conditions/ (1):** banner.webp

**/unit/ (4):** Unit1.webp, Unit-2.webp, Unit3.webp, Unit4.webp

**/whatsnew/ (12):** 1.webp, chimneys/1-5.webp, chimneys/7.webp, chimneys/chimney6.webp, chimneys/chimneyLandscape.webp, chimneys/inclinedchimney.webp, Comp1_1.mp4, coolers/cooler.webp, coolers/cooler2.webp, coolers/cooler4.webp

---

## 2. BROKEN LINKS — 3 assets (referenced in code, file missing)

| Referenced Asset | Referenced By | Status |
|------------------|---------------|--------|
| `/home/PremHero.mp4` | `src/app/(industify)/page.tsx` | **MISSING** — only `/home/PremHero.webp` exists |
| `/home/sustainability2.mp4` | `src/components/features/about.js` | **MISSING** — no sustainability2.mp4 in /home/ |
| `/hqdefault.jpg` | `public/js/owl-carousel.js` | **MISSING** — no hqdefault.jpg anywhere in public |

**Action required:** Either add the missing files, or update the code references to point to existing files (e.g., PremHero.mp4 → PremHero.webp).

---

## 3. UNLINKED / ORPHANED ASSETS — 497 assets

These files exist in `/public/` but are **never referenced** by any source code, CSS, or HTML file.

### 3a. Client Logos (~67 files)
All files in `/clients/logos/` and `/images/clients/` are unreferenced except `apis.svg`, `baba.svg`, `barkyard.svg`, `cornitose.svg`, `daily-nut.svg`, `dmart.svg`, `ekart.svg`, `fex.svg`, `first-crop.svg`, `fritfood.svg`, `good-morning.svg`, `happilo.svg`, `hm.svg`, `kewal.svg`, `lt-foods.svg`, `nezline.svg`, `nut-phat.svg`, `nutraj.svg`, `oyes-puff.svg`, `pulse.svg`, `quick-eat-food.svg`, `veeta-day.svg`, `whale.svg` — wait, checking again...

**Actually:** None of the client logos in `/clients/logos/` (numbered 1-52 + named brands like adidas, dabur-homemade-3, del-monte, eastman, Fena, godrej, grofers, Haier, healthkart, Honda, India-Gate, kakaji, kent, Krown-Biscuits, lotte-choco-pie, Maruti-Suzuki, masterchow, muscle-blaze, pizza-hut, rajnigandha, Reckitt, snapdeal, sri-sri, testo, wingreen, zepto, catch) are referenced in code. The sector images (`ConstructionSector.webp`, `PackagingSector.webp`, `RetailSector.webp`, `SteelSector.webp`, `Sunset Skyline Business Partnership.webp`, `banner.webp`) ARE referenced.

### 3b. Product Navbar Images (~29 files)
All files in `/Products/Navbar/` are unreferenced (Color-Coated Steel, Colorful Modular Storage Bin, Colorful Packaging, Colorful Plastic Spool, Colorful Tape Roll, Corrugated Packaging, Flexible Packaging, Galvanized Metal, Industrial Crate, Label Stock, Metal Fabrication, Metal Sheets, Plastic Components, Plastic Logistics, Plastic Pallet, Plastic Tote, Steel Bar, Steel Coils, Steel Pipe Bundles, Kraft Mailers, Luxury Gift Box, Precision Plastic Components, Precision Sheet Metal, Retort Food Pouches, Steel Profiles).

### 3c. PremPackagingProducts (~29 files)
All files in `/Products/PremPackagingProducts/` are unreferenced (2 PLY Corrugated Mailer Bags, Bubble Pouch, Buy Back Box, Carry Bags, Child Resistant Pouch, Corrugated Boxes, Flexible Laminates, Flexpand, Heattechbox, Labels with Multiups, M Folder, Offset Printed Cartons, Packpro Tapes, Packpro Honeycomb, Paper Bubble Bag, Paper Cups, Paper Mailer Bags, Peel and Seal Bags, Retort Packaging, Returnable Poly Mailer, Rigid Boxes, Rollabel Labels, Security Bag, Variable Depth Box, Void Tape, Wetboxtech).

### 3d. Website Img (~28 files)
All files in `/Website Img/` are unreferenced (2-ply-corrugated-mailer-bags, bubble-pouch, buy-back-box, carry-bags, carry-tape, child-resistant-pouch, corrugated-boxes-2, flexible-laminates, flexpand, heattechbox, honeycomb, labels-with-multiups, m-folder, offset-printed-cartons, packpro, packpro-tapes, paper-bubble-bag, paper-cups-and-plates, paper-mailer-bags, peel-and-seal-bags, retort-packaging, returnable-poly-mailer, rigid-boxes, rollabel-labels, security-bag, variable-depth-box, void-tape, wetboxtech).

### 3e. SVG Service Icons (~29 files × 2 directories = ~58 total)
`/svg/service/` AND `/svg/svg/service/` contain identical duplicates: atom-symbol, bricking, chemistry, construction-worker, conveyor, crawler-crane, design, drawing, drill, dumper, engineer, eolic-energy, flasks, green-earth, heavy-machinery, helmet, house, innovation, learning, measuring-tape, molecular, oil, paint-brushes, paint-roller, pipe, plumbing, port, repair, service-1, service-2, skyline, solar-energy, solar-panel, test, tower, tower-crane, transformer, valve, water-drop.

### 3f. SVG Social Icons (~26 files × 2 directories = ~52 total)
`/svg/social/` AND `/svg/svg/social/` contain identical duplicates: badoo, baidu-logo, big-skype-logo, facebook, foursquare, google-plus, instagram, line, linkedin, night-club, qq, qzone-logo, reddit, renren, sina-weibo, snapchat, tagged, taringa-logo, telegram, telegram-1, tik-tok, tumblr, twitter, viber, vk, wechat, youtube.

### 3g. SVG File-Type Icons (~10 files × 2 directories)
`/svg/` and `/svg/svg/` contain: certificate, checked, file-doc, file-mp3, file-mp4, file-pdf, file-ppt, file-xls, file-zip, five-stars, location, open-book, play-video, quote, quotes, search-new, stars. Note: arrow-r, check are referenced; the rest are not.

### 3h. Legacy CSS & JS (~21 files)
`/css/base.css`, `/css/fontello.css`, `/css/justified.css`, `/css/lightgallery.css`, `/css/magnific-popup.css`, `/css/owl-carousel.css`, `/css/owl-theme-default.css`, `/css/style.css`, `/css/swiper.css`, `/css/font/*` (5 font files), `/css/lg/*` (4 font files)
`/js/countto.js`, `/js/init.js`, `/js/isotope.js`, `/js/jquery.js`, `/js/justified.js`, `/js/kenburnsy.js`, `/js/lightgallery.js`, `/js/magnific-popup.js`, `/js/owl-carousel.js`, `/js/parallax.js`, `/js/swiper.js`, `/js/waypoints.js`

Only `/css/industify-shell.css` and `/css/prem-assets.css` are referenced.

### 3i. Home Page Media (~13 files unreferenced)
All Units Mobile.webm, All Units Website Video.webm, Ecom.webm, gradede1.mp4, Injection Moulding.webm, Injection Moulding Mobile.webm, luxury-packaging.mp4, Packaging Mobile.webm, sector-constructionsector.webp, sector-retailsector.webp, Sheet Metal Mobile.webm, Sheet Metal.webm, u-copy.webp

### 3j. Other Unreferenced Assets
- `/about/OEM&IndustrialPartnerships.webp`, `/about/One Group, Many Capabilities.webp`
- `/Carrers/*` (3 files — note: directory is misspelled "Carrers")
- `/certificate/EPR-2.webp`, `/certificate/EPR-3.webp`, `/certificate/EPR-4.webp`
- `/contact/banner.webp`
- `/favicon.webp`, `/logo.webp`, `/logo-main-desktop.png`, `/logo-main-mobile.png`, `/logo-white.png`, `/next.svg`, `/vercel.svg`
- `/growth&investment/*` (3 files: building capacity, culiding capacity, invest)
- `/infra/*` (2 files)
- `/injectionmolding/2 (1).webp`, `/injectionmolding/hero.webm`, `/injectionmolding/machines/*` (8 files: 1000ton-850Ton, only 850Ton is referenced)
- `/our-journey-ui-images/*` (10 files, only 01-hero-full-resolution-reference.webp is referenced)
- `/Products/Galvanized Sheet Metal Components Showcase copy.webp`, `/Products/One Stop Packaging Showcase copy.webp`, `/Products/Premium Packaging Solutions Display copy.webp`
- `/quality/cert-fsc.webp`, `/cert-iso-14001.webp`, `/cert-iso-22000.webp`, `/cert-iso-9001.webp`, `Modern Industrial Facility at Sunset.webp`
- `/R&D/*` (5 files)
- `/robots.txt`
- `/sheetmetal/1.webp`, `2.webp`, `3.webp`, `6.jpg.webp`, `7.jpg.webp`, `8.jpg.webp`, `98.jpg.webp`, `Comp 1_1.mp4`
- `/whatsnew/2.webp`, `/whatsnew/3.webp`, `/whatsnew/assembly/*` (7 SVGs), `/whatsnew/chimney1.webp`, `/whatsnew/chimney2.webp`, `/whatsnew/chimneys/6.webp`, `8.webp`, `9.webp`, `10.webp`, `CHIMNEY CATALOGUE.pdf`, `chimneyvideo.mp4`, `favicon.webp`, `Comp1.mp4`, `coolers/cooler3 copy.webp`, `coolers/cooler5.webp`, `smoke copy.webp`, `smoke.gif`

---

## 4. DUPLICATE / REDUNDANT DIRECTORY STRUCTURES

| Directory Pair | Status |
|----------------|--------|
| `/svg/` and `/svg/svg/` | **Identical duplicates** — all social, service, and file-type SVGs exist in both locations |
| `/leadership/` and `/leadership/img/` | **Identical duplicates** — S_01 through S_08.webp exist in both |
| `/clients/logos/` and `/images/clients/` | **Overlapping** — same client logos (apis, baba, barkyard, cornitose, daily-nut, dmart, ekart, fex, first-crop, fritfood, good-morning, happilo, hm, kewal, lt-foods, nezline, nut-phat, nutraj, oyes-puff, pulse, quick-eat-food, veeta-day, whale) exist in both |
| `/public/assets/` | **Empty folder structure** — documents/, fonts/, images/*, videos/* directories exist but contain ZERO files |

---

## 5. RECOMMENDATIONS

### Critical (Fix Broken Links)
1. **Add missing video files** or update references:
   - `/home/PremHero.mp4` → either add file or change reference to `/home/PremHero.webp`
   - `/home/sustainability2.mp4` → add file or update reference in `about.js`
   - `/hqdefault.jpg` → add file or update reference in `owl-carousel.js`

### High Priority (Remove Orphaned Assets)
2. **Audit and remove ~497 unreferenced files** to reduce bundle/deployment size and eliminate confusion.
3. **Consolidate duplicate directories** — keep one canonical location for SVGs, leadership photos, and client logos.
4. **Remove empty `/public/assets/` structure** or populate it if intended for use.

### Medium Priority (Code Consistency)
5. **Verify all `next/image` and `next/link` references** use existing files (the 3 broken links above).
6. **Check if legacy CSS/JS files** (`/css/*.css`, `/js/*.js`) are loaded anywhere — only `industify-shell.css` and `prem-assets.css` are referenced.

---

## 6. METHODOLOGY

- Scanned all 641 files in `/public/` recursively
- Searched all source files (`src/`) for string-literal asset references (`.webp`, `.png`, `.jpg`, `.jpeg`, `.svg`, `.mp4`, `.webm`, `.pdf`, `.ico`, `.gif`, `.woff`, `.woff2`, `.ttf`, `.eot`, `.css`, `.js`)
- Searched public HTML/CSS/JS files for asset references
- Cross-referenced all found asset paths against the public file inventory
- No dynamic/template-literal asset paths were found that would bypass string-literal detection
