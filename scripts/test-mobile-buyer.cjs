// Run against a local Astro preview with Playwright and Chrome available.
// Optional PREVIEW_PORT overrides 4358. Never send a real inquiry or load external assets.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = new URL("http://127.0.0.1:" + (process.env.PREVIEW_PORT || 4358));

async function verify() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(6000);
    let payload, accepted = false;
    await page.route("**/*", route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.pathname === "/api/rfq" && request.method() === "POST") {
        payload = request.postDataJSON();
        return route.fulfill({ json: { success: accepted } });
      }
      return url.origin === base.origin && request.method() === "GET" ? route.continue() : route.abort();
    });
    const visit = path => page.goto(new URL(path, base).href);
    const article = "/blog/adjustable-dancewear-strap-slider/";
    await visit(article + "?utm_source=search-test&utm_medium=organic");
    for (const [width, height] of [[320,568], [375,812], [667,320], [768,1024], [1440,900]]) {
      await page.setViewportSize({ width, height });
      assert.equal(await page.isVisible(".mobile-rfq-bar"), width <= 768);
      assert(!await page.isVisible(".rfq-floating-trigger"));
      if (width > 768) continue;
      const primary = await page.locator(".mobile-rfq-bar__primary").boundingBox();
      const whatsapp = await page.locator(".mobile-rfq-bar__whatsapp").boundingBox();
      const more = await page.locator("#float-contact-trigger").boundingBox();
      assert(primary.x + primary.width <= whatsapp.x && whatsapp.x + whatsapp.width <= more.x);
      assert(primary.height >= 44 && more.y + more.height <= height);
      await page.click("#float-contact-trigger");
      await page.click("#float-contact-wechat-toggle");
      await page.locator("#float-contact-copy").scrollIntoViewIfNeeded();
      const box = await page.locator("#float-contact-popup").boundingBox();
      assert(box.y >= 0 && box.y + box.height <= height);
      await page.keyboard.press("Escape");
      await page.click(".mobile-rfq-bar__primary");
      await page.waitForSelector(".rfq-modal.is-open");
      await page.waitForFunction(() => document.activeElement.matches(".rfq-modal__close"));
      await page.keyboard.press("Shift+Tab");
      assert.equal(await page.evaluate(() => document.activeElement.id), "rfq-form-submit");
      await page.keyboard.press("Tab");
      assert(await page.evaluate(() => document.activeElement.matches(".rfq-modal__close")));
      await page.keyboard.press("Escape");
    }
    await page.setViewportSize({ width: 375, height: 812 });
    await page.click(".guide-jump");
    await page.locator('[data-cta-location="blog_recommended_product"]').first().click();
    await page.waitForURL("**/products/*/");
    const sku = await page.locator("[data-save-fabric]").first().getAttribute("data-save-fabric");
    await page.click(".mobile-inquiry-bar__primary");
    assert.equal(await page.getAttribute("#rfq-sku","data-code"), sku);
    await page.fill("#rfq-full-name","Local Test");
    await page.fill("#rfq-email","test@example.com");
    await page.click("#rfq-form-submit");
    await page.waitForSelector("#rfq-form-error:visible");
    assert.equal(payload.productSku, sku);
    assert.equal(payload.utmSource, "search-test");
    assert.equal(new URL(payload.landingPage).pathname, article);
    assert.equal(payload.inquiryPage, page.url());
    accepted = true;
    await page.click("#rfq-form-submit");
    await page.waitForURL("**/thank-you/");
    for (const [path, field] of [["/", "#rfq-inline-email"], ["/contact/", "#email"]]) {
      await visit(path);
      await page.focus(field);
      assert(!await page.isVisible("#float-contact-trigger"));
      await page.locator(field).blur();
      assert(await page.isVisible("#float-contact-trigger"));
    }
    assert.deepEqual(errors, []);
    console.log("PASS: mobile actions, contact popup, keyboard, article to SKU, attribution and simulated RFQ retry");
  } finally {
    await browser.close();
  }
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
