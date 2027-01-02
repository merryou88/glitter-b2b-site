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
  const target = "/applications/holographic-fabric-wholesale/";
  await page.goto(origin+"/blog/metallic-vs-iridescent-vs-holographic-fabric/");
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  const table = page.locator(".fabric-comparison").first();
  for (const sku of ["H2013060101","H2013120107"]) {
    const row = table.locator("tr").filter({hasText:sku});
    assert.match(await row.innerText(),/160 GSM/);
  }
  await page.locator('a[href="'+target+'#holographic-panels"]').first().click();
  await page.waitForURL("**/#holographic-panels");
  await page.locator('#holographic-spandex a[href$="#fabric-scenes"]').click();
  await page.waitForURL("**/#fabric-scenes");
  assert.match(await page.locator("#fabric-scenes").innerText(),/H2013090101/);
  await page.goto(origin + target);
  const laserRows = page.locator('main tr:has(td[data-label="Base fabric"])').filter({hasText:"H2013090102"});
  assert(await laserRows.count() >= 2);
  for (const row of await laserRows.all()) assert.equal((await row.locator('td[data-label="Base fabric"]').textContent()).trim(), "92% Polyester, 8% Spandex");
  const codes = await page.locator("[data-sample-choice]").evaluateAll(els => els.map(el => el.value));
  assert.equal(new Set(codes).size, 7);
  await page.locator('[data-cta-location="holographic_hero_pairs"]').click();
  await page.waitForURL("**/#fabric-routes");
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  const pairs = page.locator("#fabric-routes");
  const stretch = await pairs.locator("#holographic-spandex").innerText();
  assert.match(stretch,/Stock from 50 m/);
  assert.match(stretch,/Made to order from 200 m/);
  assert(!stretch.includes("8%"));
  await pairs.locator("img").evaluateAll(els=>Promise.all(els.map(el=>el.decode())));
  if(process.env.PAIR_SHOTS){
    await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(e=>getComputedStyle(e).position==="fixed").forEach(e=>e.setAttribute("data-capture-hide","")));
    await pairs.screenshot({style:"[data-capture-hide]{display:none!important}",path:process.env.PAIR_SHOTS+"/pair"+width+".png"});
  }
  const selected = async () => JSON.parse(await page.locator("#rfq-selected-products").inputValue()).map(x=>x.sku);
  const saved = page.locator('[data-sample-choice][value="H2013120107"]');
  await saved.check();
  await pairs.locator("#holographic-spandex [data-rfq-open]").click();
  assert.deepEqual(await selected(),["H2013090102","H2013090101"]);
  assert.equal(await page.locator("#rfq-inquiry-select").inputValue(),"sample");
  await page.locator("#rfq-edit-samples").click();
  assert(await saved.isChecked());
  await page.locator('[data-sample-choice][value="H2013090101"]').check();
  await page.locator("#dance-sample-request").click();
  assert.deepEqual(await selected(),["H2013120107","H2013090101"]);
  await page.keyboard.press("Escape");
  await page.goto(origin+"/blog/overlay-vs-fitted-costume-fabric/");
  await page.locator('a[href="'+target+'#holographic-panels"]').click();
  await page.waitForURL("**/#holographic-panels");
  await page.waitForTimeout(400);
  const y=(await page.locator("#holographic-panels").boundingBox()).y;
  assert(y>50 && y<200,"Anchor top "+y);
  await pairs.locator("#holographic-panels [data-rfq-open]").click();
  const skirt=["H2013120102","H2013120105"];
  assert.deepEqual(await selected(),skirt);
  await page.fill("#rfq-full-name","Local Test");
  await page.fill("#rfq-email","test@example.invalid");
  await page.locator("#rfq-form").evaluate(form=>form.requestSubmit());
  await page.waitForURL(origin+"/thank-you/");
  assert.deepEqual(payload.sampleSkus,skirt);
  assert.equal(payload.productSku,skirt.join(", "));
  console.log(width,y,"OK");
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
