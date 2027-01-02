// Run after npm run build. Serve only local GET requests.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const origin = "http://localhost";
async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  page.setDefaultTimeout(8000);
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    const file = "dist" + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    return url.origin === origin && route.request().method() === "GET" && fs.existsSync(file)
      ? route.fulfill({ path: file }) : route.abort();
  });
  await page.goto(origin + "/products/");
  const cards = await page.locator(".product-card").evaluateAll(nodes => nodes.map(({ dataset: d }) =>
    ({ sku: d.sku, ...JSON.parse(d.facets), weight: JSON.parse(d.compare).Weight })));
  const search = page.locator("#catalog-search");
  const visible = () => page.locator(".product-card:not(.is-hidden)").evaluateAll(nodes => nodes.map(n => n.dataset.sku).sort());
  const expected = test => cards.filter(test).map(c => c.sku).sort();
  const has = (field, value) => c => c[field].includes(value);
  const four = has("stretch","4-way stretch");
  const stock = has("supply","In stock");
  const metal = has("effect","Metallic");
  const queries = {
    "metallic fabric": metal, "metallic fabric wholesale": metal,
    "metallic spandex fabric": c => metal(c) && c.fiber.includes("Spandex"),
    "iridescent fabric": has("effect","Iridescent"),
    "holographic fabric": has("effect","Holographic"),
    "holographic fabric supplier": has("effect","Holographic"),
    "foil fabric": has("effect","Foil"),
    "4 way stretch fabric": four, "four way stretch": four, "4-way stretch": four,
    "non stretch fabric": has("stretch","Non-stretch"),
    "in stock": stock, "in-stock four-way stretch": c => stock(c) && four(c),
    "160gsm": c => c.weight === "160 GSM", "160 GSM": c => c.weight === "160 GSM",
    "20 GSM": c => c.weight === "20 GSM",
    "evening dress fabric": has("application","Evening Dresses"),
    "fabric for stage costumes": has("application","Stage costumes"),
    "fashion fabrics": has("application","Fashion & dresses"),
    "dancewear fabric": has("application","Dancewear"),
    "H2013120107": c => c.sku === "H2013120107",
    "unknown-99999": () => false,
  };
  for (const [query,test] of Object.entries(queries)) {
    await search.fill(query);
    const result = await visible();
    assert.deepEqual(result, expected(test), query);
    if (width === 390) console.log(query, result.length);
  }
  await page.locator("#empty-reset").click();
  assert.equal((await visible()).length,cards.length);
  for (const effect of ["Metallic","Iridescent","Holographic"]) {
    await page.goto(origin + "/resources/foil-fabric-guide/");
    const link = page.locator('#finish a[href="/products/#'+effect.toLowerCase()+'-styles"]');
    const ids = expected(has("effect",effect));
    assert.equal(await link.innerText(), effect+" fabric ("+ids.length+" styles)");
    await link.click();
    await page.waitForURL(origin+"/products/#catalog");
    assert.deepEqual(await visible(),ids);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if (process.env.CATALOG_SHOTS && effect === "Metallic")
      await page.screenshot({path:process.env.CATALOG_SHOTS+"/catalog-"+width+".png"});
    await search.fill("in stock");
    assert.deepEqual(await visible(),expected(c=>stock(c)&&ids.includes(c.sku)));
    await page.locator("#catalog-reset").click();
    assert.equal((await visible()).length,cards.length);
  }
  for (const id of ["in-stock","four-way-stretch"]) {
    await page.goto(origin+"/products/#"+id);
    await page.waitForURL(origin+"/products/#catalog");
    assert.deepEqual(await visible(),expected(id==="in-stock"?stock:four));
  }
  await search.fill("H2013120107");
  await page.locator("[data-sample-choice]:visible").check();
  await page.locator("#catalog-reset").click();
  await page.locator("#compare").click();
  assert.match(await page.locator("#comparison-table").innerText(), /H2013120107/);
  console.log(width,"catalog OK");
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
