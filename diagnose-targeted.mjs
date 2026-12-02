import { chromium } from "playwright";

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  let ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    try {
      await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 5000 });
      ready = true;
    } catch (e) { await new Promise((r) => setTimeout(r, 1000)); }
  }
  if (!ready) { console.error("FAIL: unreachable"); await browser.close(); process.exit(1); }
  await page.waitForTimeout(1200);

  const LI = ".vert_nav > li.products-nav-item";
  const PANEL = ".products-nav-menu";
  const TRIGGER = ".pm-products-trigger";

  const state = async () => {
    const li = await page.$(LI);
    const cls = li ? await li.getAttribute("class") : null;
    const p = await page.$(PANEL);
    let vis = null;
    if (p) {
      vis = await p.evaluate(el => {
        const cs = getComputedStyle(el);
        return { opacity: cs.opacity, visibility: cs.visibility, pointerEvents: cs.pointerEvents,
          position: cs.position, zIndex: cs.zIndex, top: cs.top, left: cs.left, width: cs.width, height: cs.height };
      });
    }
    return { open: cls ? cls.includes("is-open") : null, panel: vis };
  };

  const geo = async (sel) => {
    const el = await page.$(sel);
    if (!el) return null;
    return el.evaluate(node => {
      const r = node.getBoundingClientRect(), cs = getComputedStyle(node);
      return { x: r.x, y: r.y, w: r.width, h: r.height, top: r.top, right: r.right, bottom: r.bottom, left: r.left,
        opacity: cs.opacity, visibility: cs.visibility, pointerEvents: cs.pointerEvents, position: cs.position, zIndex: cs.zIndex };
    });
  };

  console.log("=== 1. BASELINE (no interaction) ===");
  console.log("state:", JSON.stringify(await state()));
  console.log("trigger:", JSON.stringify(await geo(TRIGGER)));
  console.log("panel:", JSON.stringify(await geo(PANEL)));
  await page.screenshot({ path: "diag-target-baseline.png", fullPage: true });

  // Hover the Business trigger
  const trig = await geo(TRIGGER);
  await page.mouse.move(trig.x + trig.w / 2, trig.y + trig.h / 2);
  await page.waitForTimeout(800);
  console.log("\n=== 2. AFTER HOVERING BUSINESS TRIGGER ===");
  console.log("state:", JSON.stringify(await state()));
  const panOpen = await geo(PANEL);
  console.log("panel (open):", JSON.stringify(panOpen));
  await page.screenshot({ path: "diag-target-panel-open.png", fullPage: true });

  // Now move cursor into the hero area directly over the open panel (center of hero, below header)
  // Panel spans full width from y~139 to y~743. Move to center of that band over hero image.
  await page.mouse.move(720, 400);
  await page.waitForTimeout(800);
  console.log("\n=== 3. CURSOR MOVED TO HERO AREA OVER OPEN PANEL (720,400) ===");
  console.log("state:", JSON.stringify(await state()));
  await page.screenshot({ path: "diag-target-cursor-over-hero-panel.png", fullPage: true });

  // Move cursor to empty hero area NOT covered? Panel is full width so all hero y139-743 covered.
  // Test far right edge of panel band
  await page.mouse.move(1400, 300);
  await page.waitForTimeout(800);
  console.log("\n=== 4. CURSOR AT FULL-WIDTH PANEL EDGE (1400,300) ===");
  console.log("state:", JSON.stringify(await state()));
  await page.screenshot({ path: "diag-target-panel-edge.png", fullPage: true });

  // Move cursor far below panel (y 800) - outside panel, should close
  await page.mouse.move(720, 800);
  await page.waitForTimeout(800);
  console.log("\n=== 5. CURSOR BELOW PANEL (720,800) - outside panel ===");
  console.log("state:", JSON.stringify(await state()));
  await page.screenshot({ path: "diag-target-below-panel.png", fullPage: true });

  await browser.close();
  console.log("\nTARGETED DIAGNOSIS COMPLETE.");
})();
