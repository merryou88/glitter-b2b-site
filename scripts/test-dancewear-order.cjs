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
  const target = "/applications/dancewear-fabric-supplier/";
  await page.goto(origin + target);
  await page.locator('[data-cta-location="dancewear_hero_estimate"]').click();
  await page.waitForURL("**/#dancewear-order");
  const section = page.locator("#dancewear-order");
  const quote = section.locator("[data-rfq-open]");
  const fabric = section.locator("#plan-fabric");
  const [length, copies, extra] = await section.locator(".inputs input").all();
  const result = section.locator("output");
  assert(await quote.isDisabled());
  await length.fill("4.2");
  await copies.fill("3");
  await extra.fill("2");
  assert.match(await result.innerText(), /14.6 m needed. 35.4 m below/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  if(process.env.PLANNER_SHOTS){
    await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(e=>getComputedStyle(e).position==="fixed").forEach(e=>e.setAttribute("data-capture-hide","")));
    await section.locator(".inputs input").last().blur();
    await section.screenshot({style:"[data-capture-hide]{display:none!important}",path:process.env.PLANNER_SHOTS+"/order"+width+".png"});
  }
  const remainder = section.locator(".remainder input");
  await copies.fill("12");
  await remainder.fill("2.4");
  assert.match(await result.innerText(), /54.8 m needed. Meets/);
  await quote.click();
  assert.equal(await page.locator("#rfq-quantity").inputValue(),"54.8 m (stock estimate)");
  await page.keyboard.press("Escape");
  for (const invalid of ["-1","2.123",""]) {
    await remainder.fill(invalid);
    assert(await quote.isDisabled());
    assert.equal(await quote.getAttribute("data-rfq-quantity"),null);
  }
  await remainder.fill("0");
  for(const bad of ["0","-1","1.5",""]) {
    await copies.fill(bad);
    assert(await quote.isDisabled());
    assert.equal(await quote.getAttribute("data-rfq-quantity"),null);
  }
  await copies.fill("3");
  await extra.fill("-1");
  assert(await quote.isDisabled());
  await extra.fill("2");
  await length.fill("16");
  assert.match(await result.innerText(), /50 m needed. Meets/);
  await fabric.selectOption({index:1});
  assert.match(await result.innerText(), /150 m below/);
  await fabric.selectOption({index:4});
  assert.match(await section.locator("[data-terms]").innerText(), /H2013060102 · made to order · 200 m/);
  await quote.click();
  assert.equal(await page.locator("#rfq-sku").getAttribute("data-code"),"H2013060102");
  assert.equal(await page.locator("#rfq-inquiry-select").inputValue(),"quote");
  assert.equal(await page.locator("#rfq-quantity").inputValue(),"50 m (made to order estimate)");
  await page.keyboard.press("Escape");
  await page.locator("[data-dance-choice]").first().check();
  await page.locator("#dance-sample-request").click();
  assert.equal(await page.locator("#rfq-quantity").inputValue(),"");
  await page.keyboard.press("Escape");
  await fabric.selectOption({index:2});
  await length.fill("4.2");
  await quote.click();
  assert.equal(await page.locator("#rfq-quantity").inputValue(),"14.6 m (stock estimate)");
  await page.fill("#rfq-full-name", "Local Test");
  await page.fill("#rfq-email", "test@example.invalid");
  await page.locator("#rfq-form").evaluate(form=>form.requestSubmit());
  await page.waitForURL(origin+"/thank-you/");
  assert.equal(payload.productSku,"H2013120101");
  assert.equal(payload.estimatedQuantity,"14.6 m (stock estimate)");
  await page.goto(origin + target);
  const mode = section.locator("#plan-mode");
  await mode.selectOption("colors");
  const [blue, first, silver, second, third, last] = await section.locator(".shade input").all();
  await blue.fill("Blue");
  await first.fill("60");
  await silver.fill(" blue ");
  await second.fill("40");
  assert(await quote.isDisabled());
  await silver.fill("Silver");
  for (const bad of ["", "-1", "0", "0.001"]) {
    await second.fill(bad);
    assert(await quote.isDisabled());
    assert.equal(await quote.getAttribute("data-rfq-quantity"),null);
  }
  await second.fill("40");
  await third.fill("Red");
  assert(await quote.isDisabled());
  await last.fill("50.12");
  assert.match(await result.innerText(), /150.12 m total/);
  await third.fill("");
  await last.fill("");
  await fabric.selectOption({index:1});
  assert.match(await result.innerText(), /2 colors fall/);
  await mode.selectOption("layout");
  assert(await quote.isDisabled());
  await mode.selectOption("colors");
  await fabric.selectOption({index:0});
  assert.match(await result.innerText(), /100 m total. 1 color falls/);
  assert.match(await section.locator(".shade small").nth(1).innerText(), /10 m below/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  if(process.env.PLANNER_SHOTS){
    await mode.blur();
    await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(e=>["fixed","sticky"].includes(getComputedStyle(e).position)).forEach(e=>e.setAttribute("data-capture-hide","")));
    await section.screenshot({style:"[data-capture-hide]{visibility:hidden!important}",path:process.env.PLANNER_SHOTS+"/colors"+width+".png"});
  }
  const summary = "100 m (stock estimate) | Blue 60 m | Silver 40 m";
  await quote.click();
  assert.equal(await page.locator("#rfq-quantity").inputValue(),summary);
  await page.fill("#rfq-full-name", "Local Test");
  await page.fill("#rfq-email", "test@example.invalid");
  await page.locator("#rfq-form").evaluate(form=>form.requestSubmit());
  await page.waitForURL(origin+"/thank-you/");
  assert.equal(payload.productSku,"H2013060101");
  assert.equal(payload.estimatedQuantity,summary);
  await page.goto(origin+"/blog/how-much-fabric-needed-dancewear-costumes/");
  await page.locator('a[href="'+target+'#dancewear-order"]').first().click();
  await page.waitForURL("**/#dancewear-order");
  await page.waitForTimeout(400);
  const y = (await section.boundingBox()).y;
  console.log(width,y,"OK");
  assert(y>55 && y<200);
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
