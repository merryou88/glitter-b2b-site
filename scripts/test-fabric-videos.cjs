// Run after npm run build. Serve only local assets, mock RFQs and block outbound traffic.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const origin = "http://localhost";
const cases = [
  ["H2013120107", "/products/iridescent-laser-hot-stamping-stretch-ice-silk/"],
  ["H2013090101", "/products/holographic-snakeskin-stretch-fabric/"],
  ["H2013120106", "/products/iridescent-gradient-laser-ice-silk/"],
  ["H2013120106", "/applications/foil-fabric-for-stage-costumes/"],
  ["H2013120107", "/applications/holographic-fabric-wholesale/"],
  ["H2013120107", "/collections/iridescent-stretch-fabric/"],
];
async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  page.setDefaultTimeout(8000);
  let requests = 0, payload;
  await page.route("**/*", route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.pathname === "/api/rfq" && req.method() === "POST") {
      payload = req.postDataJSON();
      return route.fulfill({ json: { success: true }, headers: { "Access-Control-Allow-Origin": "*" } });
    }
    if (url.pathname === "/api/rfq" && req.method() === "OPTIONS") {
      return route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "POST" } });
    }
    if (url.origin !== origin || req.method() !== "GET") return route.abort();
    if (url.pathname.endsWith(".mp4")) {
      requests++;
      const bytes = fs.readFileSync("dist" + url.pathname);
      const start = Number(req.headers().range?.match(/^bytes=(\d+)-/)?.[1] ?? 0);
      return route.fulfill({status:206,contentType:"video/mp4",body:bytes.subarray(start),
        headers:{"Accept-Ranges":"bytes","Content-Range":"bytes "+start+"-"+(bytes.length-1)+"/"+bytes.length}});
    }
    const file = "dist" + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    return fs.existsSync(file) ? route.fulfill({ path: file }) : route.abort();
  });
  const events = name => page.evaluate(n => window.dataLayer.filter(x => x[1] === n).map(x => x[2]), name);
  for (const [sku, path] of cases) {
    requests = 0;
    await page.goto(origin + path);
    const video = page.locator("video[data-video-sku]");
    assert.equal(await video.getAttribute("data-video-sku"), sku);
    assert.equal(requests, 0);
    if (path.startsWith("/collections/")) {
      await page.locator('[data-cta-location="collection_stretch_demo"]').click();
      await page.waitForURL("**/#stretch-demo");
      const demo = page.locator("#stretch-demo");
      const photos = demo.locator("img");
      assert.equal(await photos.count(), 2);
      await photos.evaluateAll(images => Promise.all(images.map(image => image.decode())));
      assert.equal(requests, 0);
      assert.equal(await demo.locator(".video-sample a:first-child").getAttribute("data-rfq-sku"), sku);
    }
    const gallery = path.startsWith("/products/");
    if (gallery) {
      const thumbs = page.locator(".p-hero-gallery__thumb");
      assert.equal(await thumbs.nth(1).getAttribute("data-type"), "video");
      const scenes = page.locator("#fabric-scenes [data-scene]");
      assert.equal(await scenes.count(), sku === "H2013090101" ? 4 : 3);
      if (process.env.VIDEO_SHOTS && sku === "H2013120107") {
        await page.locator("#fabric-scenes").screenshot({path:process.env.VIDEO_SHOTS+"/guide"+width+".png",
          style:"header, [class*=floating], .mobile-inquiry-bar {visibility:hidden!important}"});
      }
      for (const scene of (await scenes.all()).reverse()) {
        const time = Number(await scene.getAttribute("data-scene"));
        await scene.click();
        await page.waitForFunction(t => {
          const v = document.querySelector("video[data-video-sku]");
          return !v.paused && !v.seeking && v.currentTime >= t && v.currentTime < t + 1;
        }, time);
        assert(await video.isVisible());
        if (sku === "H2013090101" && time === 13) {
          await video.evaluate(v => new Promise(resolve => {
            v.onended = () => { v.onended = null; v.playbackRate = 1; resolve(); };
            v.playbackRate = 8;
          }));
          assert.equal((await events("fabric_video_complete")).length, 0);
        }
      }
      await video.evaluate(v => { v.pause(); v.currentTime = 0; });
      await thumbs.nth(1).click();
    } else await video.evaluate(v => v.play());
    await page.waitForFunction(() => document.querySelector("video[data-video-sku]").currentTime > 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    await video.evaluate(v => new Promise((resolve,reject) => {
      v.addEventListener("ended", () => resolve(), {once:true});
      v.playbackRate = 8;
      v.play().catch(reject);
    }));
    await page.waitForFunction(() => document.querySelector("video[data-video-sku]").ended);
    assert.deepEqual((await events("fabric_video_start")).map(e => e.fabric_sku), [sku]);
    assert.deepEqual((await events("fabric_video_complete")).map(e => e.fabric_sku), [sku]);
    const button = page.locator(".video-sample [data-rfq-open]");
    await button.click();
    assert.equal(await page.locator("#rfq-sku").getAttribute("data-code"), sku);
    assert.equal(await page.locator("#rfq-inquiry-select").inputValue(), "sample");
    assert.equal((await events("rfq_open")).at(-1).video_status, "completed");
    await page.keyboard.press("Escape");
    if (gallery) {
      await page.locator(".p-hero-gallery__thumb").first().click();
      assert(!await video.isVisible() && !await button.isVisible());
    }
    console.log(width, path, "OK");
  }
  await page.locator(".video-sample [data-rfq-open]").click();
  await page.fill("#rfq-full-name", "Local Test");
  await page.fill("#rfq-email", "test@example.invalid");
  await page.locator("#rfq-form").evaluate(form => form.requestSubmit());
  await page.waitForURL(origin + "/thank-you/");
  assert.equal(payload.productSku, "H2013120107");
  await page.waitForFunction(() => window.dataLayer.some(x => x[1] === "generate_lead"));
  const [lead] = await events("generate_lead");
  assert.equal(lead.fabric_sku, payload.productSku);
  assert.equal(lead.video_status, "completed");
  await page.goto(origin + "/blog/how-much-fabric-needed-dancewear-costumes/");
  await page.evaluate(() => {
    const link = document.querySelector('main a[href^="/products/"]:not([href="/products/"])');
    link.addEventListener("click", e => e.preventDefault());
    link.click();
  });
  assert.equal((await events("guide_product_click")).length, 1);
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
