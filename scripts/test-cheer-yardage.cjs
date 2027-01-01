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
  const target = "/applications/cheerleading-performance-costume-fabric/";
  await page.goto(origin + target);
  const calc=page.locator("#cheer-yardage");
  const yards=calc.locator("input"), fabric=calc.locator("select"), quote=calc.locator("button");
  const table=page.locator(".cheer-table");
  assert.equal(await table.locator("tbody tr").count(),4);
  const capture=async (el,name)=>{
    if(!process.env.CHEER_SHOTS) return;
    await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(e=>getComputedStyle(e).position==="fixed").forEach(e=>e.setAttribute("data-capture-hide","")));
    await el.screenshot({style:"[data-capture-hide]{display:none!important}",path:process.env.CHEER_SHOTS+"/"+name+width+".png"});
  };
  if(width<901){
    assert(await table.evaluate(t=>t.scrollWidth<=t.clientWidth+1),"table overflow");
    await capture(table.locator("tbody tr").first(),"table");
  }
  await page.locator('[data-cta-location="cheer_hero_yardage"]').click();
  await page.waitForURL("**/#cheer-yardage");
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  for(const bad of ["","0","-2","0.001"]) {
    await yards.fill(bad);
    assert(await quote.isDisabled());
  }
  const result=calc.locator("output");
  await yards.fill("54.68");
  assert.match(await result.innerText(),/49.999392 m. Below/);
  await yards.fill("55");
  await yards.blur();
  assert.match(await result.innerText(),/50.292 m. Meets/);
  await capture(calc,"yardage");
  await fabric.selectOption({index:1});
  assert.match(await result.innerText(),/Below the 200 m/);
  await fabric.selectOption({index:4});
  await yards.fill("218.72");
  assert.match(await result.innerText(),/Below the 200 m/);
  await yards.fill("219");
  assert.match(await result.innerText(),/200.2536 m. Meets/);
  await quote.click();
  assert.equal(await page.locator("#rfq-sku").getAttribute("data-code"),"H2013060102");
  assert.equal(await page.locator("#rfq-quantity").inputValue(),"219 yd = 200.2536 m (Made to order)");
  assert((await page.locator("#rfq-message").inputValue()).includes("H2013060102"));
  await page.locator("#rfq-message").fill("My team details");
  await page.keyboard.press("Escape");
  await page.locator("#sample-H2013090102 [data-rfq-intent=sample]").click();
  assert.equal(await page.locator("#rfq-message").inputValue(),"My team details");
  assert.equal(await page.locator("#rfq-quantity").inputValue(),"");
  await page.keyboard.press("Escape");
  for(const slug of ["how-to-calculate-fabric-moq-yards-meters","best-fabric-for-cheerleading-and-performance-costumes"]){
    await page.goto(origin+"/blog/"+slug+"/");
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    await page.locator('a[href="'+target+'#cheer-yardage"]').first().click();
    await page.waitForURL("**/#cheer-yardage");
    await page.waitForTimeout(400);
    const y=(await calc.boundingBox()).y;
    assert(y>50&&y<200,"Anchor "+y);
  }
  await fabric.selectOption({index:2});
  await yards.fill("55");
  await quote.click();
  await page.fill("#rfq-full-name","Local Test");
  await page.fill("#rfq-email","test@example.invalid");
  await page.locator("#rfq-form").evaluate(form=>form.requestSubmit());
  await page.waitForURL(origin+"/thank-you/");
  assert.equal(payload.productSku,"H2013060101");
  assert.equal(payload.estimatedQuantity,"55 yd = 50.292 m (Stock)");
  console.log(width,"OK");
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
