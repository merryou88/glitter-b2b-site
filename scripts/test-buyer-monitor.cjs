// Run against a local Astro preview with Playwright and Chrome available.
// Optional PREVIEW_PORT overrides 4358. Never send a real inquiry or load external assets.
// Set LOCAL_DIST=1 to serve built files entirely through Playwright.
const fs = require("node:fs");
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
    const lead = {id:"demo-inquiry",accepted:new Date().toISOString(),channel:"AI",status:"pending",mail:"mail_sent",form:"rfq",product:"H2013060102"};
    const row = {channel:"AI",sessions:4,filters:2,zero:1,details:2,adds:2,multi:1,compares:1,opens:2,starts:1,completed:1,accepted:1,qualified:0,invalid:0,sent:1,catalog:3,catalogDetails:2};
    const buyer = {since:"2026-12-31",chatgpt:{since:"2027-01-02",sessions:2,adds:1,opens:1,accepted:1,qualified:0,invalid:0},channels:[row],leads:[lead],offset:0,more:false};
    await page.route("**/*",async route=>{
      const req=route.request(), url=new URL(req.url());
      if (url.origin!==base.origin) return route.abort();
      if (url.pathname==="/api/analytics") {
        if (req.method()==="POST") {
          assert.deepEqual(req.postDataJSON(),{id:lead.id,status:"qualified",previous:"pending"});
          lead.status="qualified";
          row.qualified=buyer.chatgpt.qualified=1;
          return route.fulfill({status:204});
        }
        const history={buyer,days:1,today:buyer.since,since:buyer.since,current:row,channels:[{...row,label:"AI"}],timeline:[{...row,day:buyer.since}]};
        return route.fulfill({json:{history,live_events:[]}});
      }
      const file = "dist"+url.pathname+(url.pathname.endsWith("/") ? "index.html" : "");
      if (process.env.LOCAL_DIST && !fs.existsSync(file)) return route.abort();
      if (req.resourceType()==="document") {
        const response=process.env.LOCAL_DIST ? null : await route.fetch();
        const body=(response ? await response.text() : fs.readFileSync(file,"utf8")).replace(/https:\/\/nixiafabric.com\/api\/analytics/g,"")
          .replace(/const monitorEndpoint = "[^"]*"/,'const monitorEndpoint = "/api/analytics"');
        return route.fulfill(response ? {response,body} : {contentType:"text/html",body});
      }
      return process.env.LOCAL_DIST ? route.fulfill({path:file}) : route.continue();
    });
    await page.goto(new URL("/products/?utm_source=chatgpt.com",base).href);
    const search=page.locator("#catalog-search");
    await search.fill("private-unmatched-test-value");
    await page.waitForTimeout(650);
    await search.fill("foil");
    await page.waitForTimeout(650);
    for (const index of [0,1]) await page.locator("[data-sample-choice]:visible").nth(index).check();
    await page.locator("#compare").click();
    const events=await page.evaluate(()=>JSON.parse(localStorage.getItem("nixia_monitor_events_v1")));
    assert.doesNotMatch(JSON.stringify(events),/private-unmatched/);
    assert.deepEqual(events.filter(e=>/^(catalog_|sample_|page_view)/.test(e.event)).map(e=>e.event),["page_view","catalog_empty","catalog_filter","sample_add","sample_add","sample_compare"]);
    assert(events.every(e=>e.source==="chatgpt.com"));
    await page.goto(new URL("/monitor/",base).href);
    await page.locator("[data-buyer]").waitFor();
    await page.locator("#geo-report summary").click();
    assert.match(await page.locator("[data-geo-traffic]").innerText(), /4\s+2\s+1\s+1\s+0/);
    const subset = page.locator("[data-geo-chatgpt]");
    assert.match(await subset.innerText(),/2\s+1\s+1\s+1\s+1\s+0/);
    const template = decodeURIComponent((await page.locator("#geo-report a").getAttribute("href")).split(",")[1]);
    assert.equal(template.split("\n").length,fs.readFileSync("scripts/buyer-questions.tsv","utf8").trim().split("\n").length);
    const upload = rows => page.locator("#geo-report input").setInputFiles({
      name:"geo.tsv",mimeType:"text/tab-separated-values",buffer:Buffer.from(template.split("\n")[0]+"\n"+rows)
    });
    const record="2027-01-02\tTest\tA\t1\t1\t1\thttps://nixiafabric.com/";
    await upload(record+"\n2027-01-02\tTest\tB\t0\t\t\t0");
    await page.locator("[data-results] tr").nth(1).waitFor();
    assert.match(await page.locator("[data-results]").innerText(),/1\/2 .*1\/1 .*1\/1 .*1\/2 /);
    await upload(record+"\n"+record);
    await page.locator("#geo-report [role=status]").filter({hasText:"重复"}).waitFor();
    const rates=page.locator("[data-buyer-rates]");
    assert.equal(await rates.locator("strong").count(),9);
    assert.match(await rates.innerText(),/66.67%/);
    await page.selectOption("[data-buyer-channel]","Unknown");
    assert.doesNotMatch(await rates.innerText(),/%/);
    await page.selectOption("[data-buyer-channel]","AI");
    await page.locator("[data-buyer] summary").last().click();
    await page.selectOption("[data-leads] select","qualified");
    await page.getByText(/已保存 demo-inquiry/).waitFor();
    await rates.getByText("25.00",{exact:true}).waitFor();
    assert.match(await subset.innerText(),/2\s+1\s+1\s+1\s+0\s+1/);
    for(const width of [375,1440]){
      await page.setViewportSize({width,height:812});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    for (const width of [375,390,768,1440]) {
      await page.setViewportSize({width,height:840});
      await page.goto(base.href);
      assert.match(await page.locator("h1").innerText(),/Fashion & Stage/);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if (process.env.FASHION_SHOTS && [375,1440].includes(width)) {
        await page.screenshot({path:process.env.FASHION_SHOTS+"/home-"+width+".png"});
      }
      await page.locator('#applications a[href="/applications/fashion-fabrics/"]').click();
      const cards = page.locator(".fashion-picks article");
      await cards.first().waitFor();
      assert.equal(await cards.count(),6);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      for (const card of await cards.all()) {
        await card.scrollIntoViewIfNeeded();
        await card.locator("img").evaluate(img=>img.decode());
      }
      if (process.env.FASHION_SHOTS) {
        await page.evaluate(()=>document.querySelectorAll("body *").forEach(el=>{
          if (getComputedStyle(el).position==="fixed") el.setAttribute("data-capture-hide","");
        }));
        await page.locator(".fashion-picks").screenshot({path:process.env.FASHION_SHOTS+"/fashion-"+width+".png",style:"[data-capture-hide], header {visibility:hidden!important}"});
      }
      // The catalog interaction above leaves two swatches in the shared list.
      const clearSamples = page.locator("#dance-sample-clear");
      if (await clearSamples.isEnabled()) await clearSamples.click();
      const codes=["H2013120107","H2015030120","H2015030134"];
      for (const sku of codes) await page.locator('[data-sample-choice][value="'+sku+'"]').check();
      await page.locator("#dance-sample-request").click();
      await page.locator("#rfq-quote-modal:visible").waitFor();
      assert.deepEqual(JSON.parse(await page.locator("#rfq-selected-products").inputValue()).map(p=>p.sku),codes);
      await page.goto(new URL("/applications/dancewear-fabric-supplier/#supplier-quotes",base).href);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.locator('[data-cta-location="dancewear_stock_pair"]').click();
      await page.locator("#rfq-quote-modal:visible").waitFor();
      assert.deepEqual(JSON.parse(await page.locator("#rfq-selected-products").inputValue()).map(p=>p.sku),["H2013060101","H2013120101"]);
      for (const [path,selector,n] of [
        ["/collections/metallic-spandex-fabric/#metallic-stock","#metallic-stock a[data-cta-location]",2],
        ["/applications/holographic-fabric-wholesale/#supplier-swatch","#supplier-swatch + p + p a",3],
        ["/applications/foil-fabric-for-stage-costumes/","#concert-costumes a",4],
        ["/applications/","a.scene[href='/applications/fashion-fabrics/']",1],
        ["/factory/","#supplier-facts dt",6],
        ["/factory/","#verify-supplier a",6],
        ["/products/iridescent-laser-hot-stamping-stretch-ice-silk/","#fabric-checks",1],
        ["/collections/in-stock-4-way-stretch-fabric/","[data-style]",7]
      ]) {
        await page.goto(new URL(path,base).href);
        assert.equal(await page.locator(selector).count(),n);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path);
      }
      await page.locator("#stock-weight-request").click();
      await page.locator("#rfq-quote-modal:visible").waitFor();
      assert.deepEqual(JSON.parse(await page.locator("#rfq-selected-products").inputValue()).map(p=>p.sku),["H2013120107","H2013120101","H2015030102"]);
      assert.equal(await page.locator("#rfq-inquiry-select").inputValue(),"sample");
      await page.keyboard.press("Escape");
      await page.locator("[data-style] .request").first().click();
      await page.locator("#rfq-quote-modal:visible").waitFor();
    }
    assert.deepEqual(errors,[]);
    console.log("PASS: catalog events, search privacy, multi-sample comparison, dashboard ratios, channel and review controls");
  } finally { await browser.close(); }
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
