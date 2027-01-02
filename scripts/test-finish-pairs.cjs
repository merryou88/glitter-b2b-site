// Run after npm run build. Serve only local assets, mock RFQs and block outbound traffic.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const origin = "http://localhost";
async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  page.setDefaultTimeout(8000);
  let payload;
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
    const file = "dist" + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    return fs.existsSync(file) ? route.fulfill({ path: file }) : route.abort();
  });
  for (const [article, slug, id, codes] of [
    ["foil-coverage-on-stretched-knit","metallic-spandex-fabric","metallic-fabric-pair",["H2015030102","H2015030103"]],
    ["purple-foil-color-matching","iridescent-stretch-fabric","iridescent-fabric-pair",["H2013120107","H2013120106"]]
  ]) {
    await page.goto(origin+"/blog/"+article+"/");
    const target = "/collections/"+slug+"/#"+id;
    await page.locator('a[href="'+target+'"]').click();
    await page.waitForURL(origin+target);
    const section = page.locator("#"+id);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await section.locator("img").evaluateAll(els=>Promise.all(els.map(img=>img.decode())));
    assert.equal(await section.locator("img").count(),2);
    if (process.env.FINISH_SHOTS) {
      await page.evaluate(()=>document.querySelectorAll("body *").forEach(el=>{
        if (getComputedStyle(el).position==="fixed") el.setAttribute("data-capture-hide","");
      }));
      await section.screenshot({style:"[data-capture-hide]{visibility:hidden!important}",path:process.env.FINISH_SHOTS+"/"+id+"-"+width+".png"});
    }
    await section.locator("[data-rfq-open]").click();
    await page.locator("#rfq-quote-modal:visible").waitFor();
    assert.equal(await page.locator("#rfq-inquiry-select").inputValue(),"sample");
    assert.deepEqual(JSON.parse(await page.locator("#rfq-selected-products").inputValue()).map(p=>p.sku),codes);
    await page.fill("#rfq-full-name","Local Test");
    await page.fill("#rfq-email","test@example.invalid");
    payload=undefined;
    await page.locator("#rfq-form").evaluate(form=>form.requestSubmit());
    await page.waitForURL(origin+"/thank-you/");
    assert.deepEqual(payload.sampleSkus,codes);
    assert.equal(payload.productSku,codes.join(", "));
  }
  await page.goto(origin+"/resources/foil-fabric-guide/");
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await page.locator("#by-garment img").count(),4);
  await page.locator('#finish a[href$="#finish-swatches"]').click();
  await page.waitForURL("**/#finish-swatches");
  const trio = page.locator("#finish-swatches");
  assert.equal(await trio.locator("img").count(),3);
  await trio.locator("img").evaluateAll(els=>Promise.all(els.map(img=>img.decode())));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await trio.locator("[data-rfq-open]").click();
  await page.locator("#rfq-quote-modal:visible").waitFor();
  const expected = ["H2013060101","H2013120107","H2015030110"];
  assert.deepEqual(JSON.parse(await page.locator("#rfq-selected-products").inputValue()).map(p=>p.sku),expected);
  await page.fill("#rfq-full-name","Local Test");
  await page.fill("#rfq-email","test@example.invalid");
  payload=undefined;
  await page.locator("#rfq-form").evaluate(form=>form.requestSubmit());
  await page.waitForURL(origin+"/thank-you/");
  assert.deepEqual(payload.sampleSkus,expected);
  await page.goto(origin+"/products/#foil-fabric");
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await page.locator(".product-card:visible").count(),65);
  await page.locator("#foil-fabric a[href*='holographic-panels']").click();
  await page.waitForURL("**/#holographic-panels");
  console.log(width,"paired samples and catalog OK");
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
