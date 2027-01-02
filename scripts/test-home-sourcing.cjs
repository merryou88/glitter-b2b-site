// Run after npm run build. Serve only local assets, block submissions and outbound traffic.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const origin = "http://localhost";
async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  page.setDefaultTimeout(8000);
  await page.route("**/*", route => {
    const url=new URL(route.request().url());
    if(url.origin!==origin || route.request().method()!=="GET")return route.abort();
    const file="dist"+url.pathname+(url.pathname.endsWith("/")?"index.html":"");
    return fs.existsSync(file)?route.fulfill({path:file}):route.abort();
  });
  async function verify(){await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,page.url())}
  const home = async () => { await page.goto(origin + "/"); await verify(); };
  const click = location => page.locator('[data-cta-location="' + location + '"]').first().click();
  async function shot(name) {
    if (!process.env.FABRIC_SHOTS || ![390,1440].includes(width)) return;
    await page.screenshot({path:process.env.FABRIC_SHOTS+"/"+name+width+".png"});
  }
  await home();
  const checks = page.locator("#verified-factory .buyer-checks a");
  assert.equal(await checks.count(),4);
  for (const href of await checks.evaluateAll(links => links.map(a => a.href))) {
    await page.goto(href);
    await page.locator(new URL(href).hash).waitFor({state:"visible"});
    await verify();
  }
  await home();
  const hero = page.locator(".home-hero");
  assert.equal(await hero.locator("h1").count(),1);
  assert.equal(await hero.locator("img").count(),1);
  assert(await hero.locator("img").evaluate(img=>img.complete && img.naturalWidth>0));
  const actions = await hero.locator(".home-hero__actions").boundingBox();
  assert(actions.y + actions.height <= 800);
  await shot("home");
  await click("home_hero_rfq");
  await page.locator(".rfq-modal.is-open").waitFor();
  await page.keyboard.press("Escape");
  await click("home_four_way");
  await page.waitForURL("**/products/#catalog");
  await verify();
  const visible=page.locator(".product-card:not(.is-hidden)");
  const all=page.locator(".product-card");
  const total=await all.count();
  async function checkFilter(key,value){
    const expected=await all.evaluateAll((cards,[k,v])=>cards.filter(c=>JSON.parse(c.dataset.facets)[k].includes(v)).map(c=>c.dataset.sku),[key,value]);
    const actual=await visible.evaluateAll(cards=>cards.map(c=>c.dataset.sku));
    assert.deepEqual(actual,expected);
    assert(actual.length && actual.length<total);
    assert((await page.locator("#filter-chips").innerText()).includes(value));
    assert((await page.locator("#catalog-result-status").innerText()).startsWith(actual.length+" "));
    return actual;
  }
  const codes=await checkFilter("stretch","4-way stretch");
  assert(codes.includes("H2013120107"));
  const y=(await page.locator(".catalog-toolbar").boundingBox()).y;
  assert(y>45&&y<160,"toolbar "+y);
  await shot("stretch");
  await page.locator("#catalog-search").fill("H2013120107");
  assert.equal(await visible.count(),1);
  await visible.locator("[data-sample-choice]").check();
  await page.locator("#catalog-search").fill("");
  await visible.locator("[data-sample-choice]:not(:checked)").first().check();
  await page.locator("#compare").click();
  assert((await page.locator("#comparison-table").innerText()).includes("H2013120107"));
  await page.locator("#compare-request").click();
  await page.locator(".rfq-modal.is-open").waitFor();
  assert((await page.locator("#rfq-selected-products").inputValue()).includes("H2013120107"));
  await page.keyboard.press("Escape");
  await page.locator("#catalog-reset").click();
  assert.equal(await visible.count(),total);
  await page.reload();await verify();
  assert.equal(await visible.count(),total);
  await home();await click("home_quick_stock");await page.waitForURL("**/products/#catalog");await verify();
  const stock=await checkFilter("supply","In stock");
  await click("catalog_four_way");await verify();
  await checkFilter("stretch","4-way stretch");
  for (const [location,hash] of [["home_metallic","metallic-warp-knits"],["home_iridescent","compare"],["home_applications","holographic-effects"]]){
    await home();
    await page.locator('[data-cta-location="'+location+'"][href$="#'+hash+'"]').click();
    await page.waitForURL("**/#"+hash);await verify();
    const offset=(await page.locator('#'+hash).boundingBox()).y;
    assert(offset>=45&&offset<190,hash+" "+offset);
  }
  const faq=page.locator('.application-faq details').filter({hasText:"holographic fabric supplier"});
  await faq.locator("summary").click();
  assert(await faq.locator("p").isVisible());
  await home();await click("home_manufacturer");await page.waitForURL("**/factory/");await verify();
  console.log(width,"OK",codes.length,"four-way,",stock.length,"stock,",total,"total");
  await page.close();
}
(async () => {
  const browser = await chromium.launch({channel:"chrome",headless:true});
  try {
    for (const sizes of [[320,390,1440],[375,768,1024]]) await Promise.all(sizes.map(w=>check(browser,w)));
    const plain=await browser.newPage({javaScriptEnabled:false});
    await plain.route("**/*",r=>new URL(r.request().url()).origin===origin && r.request().resourceType()==="document"?r.fulfill({path:"dist/products/index.html"}):r.abort());
    await plain.goto(origin+"/products/#four-way-stretch");
    assert.equal(await plain.locator(".product-card:visible").count(),await plain.locator(".product-card").count());
    console.log("Static catalog OK");
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
