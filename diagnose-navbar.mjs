import { chromium } from "playwright";

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // Collect console errors / warnings for diagnostics
  const consoleMsgs = [];
  page.on("console", (m) => consoleMsgs.push(`${m.type()}: ${m.text()}`));

  let serverReady = false;
  for (let i = 0; i < 40 && !serverReady; i++) {
    try {
      await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 5000 });
      serverReady = true;
    } catch (e) {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  if (!serverReady) {
    console.error("FAIL: could not reach http://localhost:3000");
    await browser.close();
    process.exit(1);
  }

  await page.waitForTimeout(1500); // let hero + hydrate settle

  const BASE = "http://localhost:3000";

  // --- Selectors (from source audit) ---
  const SEL = {
    productsLi: ".vert_nav > li.products-nav-item, .menu-item-has-children.products-nav-item",
    trigger: ".pm-products-trigger",
    panel: ".products-nav-menu",
    header: ".industify_fn_header",
  };

  const isOpen = async () => {
    const li = await page.$(SEL.productsLi);
    if (!li) return false;
    const cls = await li.getAttribute("class") || "";
    const panel = await page.$(SEL.panel);
    let panelVis = null;
    if (panel) {
      panelVis = await panel.evaluate((el) => {
        const cs = getComputedStyle(el);
        return {
          opacity: cs.opacity,
          visibility: cs.visibility,
          pointerEvents: cs.pointerEvents,
          display: cs.display,
          position: cs.position,
          zIndex: cs.zIndex,
          top: cs.top,
          left: cs.left,
          transform: cs.transform,
          width: cs.width,
          height: cs.height,
        };
      });
    }
    return { liOpen: cls.includes("is-open"), panelVis };
  };

  const boxModel = async (sel) => {
    const el = await page.$(sel);
    if (!el) return null;
    return el.evaluate((node) => {
      const r = node.getBoundingClientRect();
      const cs = getComputedStyle(node);
      return {
        x: r.x, y: r.y, w: r.width, h: r.height,
        top: r.top, right: r.right, bottom: r.bottom, left: r.left,
        opacity: cs.opacity, visibility: cs.visibility,
        pointerEvents: cs.pointerEvents, position: cs.position, zIndex: cs.zIndex,
      };
    });
  };

  const log = (label, state) => {
    console.log(
      `[${label}] open=${state.liOpen} panel=`,
      state.panelVis ? JSON.stringify(state.panelVis) : "null"
    );
  };

  // Baseline (no interaction)
  console.log("=== BASELINE (no hover) ===");
  log("baseline", await isOpen());
  await page.screenshot({ path: "diag-baseline.png", fullPage: true });

  // Helper: move cursor to a point, wait, check if dropdown opened, screenshot
  const probe = async (name, x, y) => {
    await page.mouse.move(x, y);
    await page.waitForTimeout(700); // hover-intent / React settle
    const state = await isOpen();
    if (state.liOpen) {
      console.log(`>>> ACTIVATED at ${name} (${x},${y})`);
      log(name, state);
      await page.screenshot({ path: `diag-activated-${name}.png`, fullPage: true });
      // Inspect trigger & panel geometry at activation
      const trig = await boxModel(SEL.trigger);
      const pan = await boxModel(SEL.panel);
      console.log("   trigger:", JSON.stringify(trig));
      console.log("   panel :", JSON.stringify(pan));
    } else {
      console.log(`    no activation at ${name} (${x},${y})`);
    }
  };

  // --- Scan strategy ---
  // Get header & nav geometry first
  const header = await boxModel(SEL.header);
  const triggerBox = await boxModel(SEL.trigger);
  const panelBox = await boxModel(SEL.panel);
  console.log("HEADER:", JSON.stringify(header));
  console.log("TRIGGER:", JSON.stringify(triggerBox));
  console.log("PANEL (closed):", JSON.stringify(panelBox));

  const W = 1440, H = 900;
  const step = 60;

  // 1) Scan the top navbar band (full width, header height + margin)
  console.log("\n=== SCAN: navbar band ===");
  for (let y = Math.max(0, (header ? header.top : 0) - 10); y <= (header ? header.bottom : 120) + 10; y += 20) {
    for (let x = 0; x < W; x += step) {
      await probe(`navbar-${x}-${y}`, x, y);
    }
  }

  // 2) Scan the hero banner area below header
  console.log("\n=== SCAN: hero band ===");
  const heroYStart = (header ? header.bottom : 120);
  for (let y = heroYStart; y <= Math.min(H, heroYStart + 520); y += 30) {
    for (let x = 0; x < W; x += step) {
      await probe(`hero-${x}-${y}`, x, y);
    }
  }

  // 3) Full viewport sweep (catch oversized hitboxes anywhere)
  console.log("\n=== SCAN: full viewport ===");
  for (let y = 0; y < H; y += 40) {
    for (let x = 0; x < W; x += step) {
      await probe(`full-${x}-${y}`, x, y);
    }
  }

  console.log("\n=== CONSOLE MESSAGES ===");
  consoleMsgs.forEach((m) => console.log(m));

  await browser.close();
  console.log("\nDIAGNOSIS COMPLETE. Screenshots saved as diag-*.png");
})();
