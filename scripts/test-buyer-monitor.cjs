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
    const lead = {id:"demo-inquiry",accepted:new Date().toISOString(),channel:"AI",status:"pending",mail:"mail_sent",form:"rfq",product:"H2013060102"};
    const row = {channel:"AI",sessions:4,filters:2,zero:1,details:2,adds:2,multi:1,compares:1,opens:2,starts:1,completed:1,accepted:1,qualified:0,invalid:0,sent:1,catalog:3,catalogDetails:2};
    const buyer = {since:"2026-12-31",channels:[row],leads:[lead],offset:0,more:false};
    await page.route("**/*",async route=>{
      const req=route.request(), url=new URL(req.url());
      if (url.origin!==base.origin) return route.abort();
      if (url.pathname==="/api/analytics") {
        if (req.method()==="POST") {
          assert.deepEqual(req.postDataJSON(),{id:lead.id,status:"qualified",previous:"pending"});
          lead.status="qualified";
          row.qualified=1;
          return route.fulfill({status:204});
        }
        const history={buyer,days:1,today:buyer.since,since:buyer.since,current:row,channels:[{...row,label:"AI"}],timeline:[{...row,day:buyer.since}]};
        return route.fulfill({json:{history,live_events:[]}});
      }
      if (req.resourceType()==="document") {
        const response=await route.fetch();
        const body=(await response.text()).replace(/https:\/\/nixiafabric.com\/api\/analytics/g,"")
          .replace(/const monitorEndpoint = "[^"]*"/,'const monitorEndpoint = "/api/analytics"');
        return route.fulfill({response,body});
      }
      return route.continue();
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
    for(const width of [375,1440]){
      await page.setViewportSize({width,height:812});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    assert.deepEqual(errors,[]);
    console.log("PASS: catalog events, search privacy, multi-sample comparison, dashboard ratios, channel and review controls");
  } finally { await browser.close(); }
}
verify().catch(e=>{console.error(e);process.exitCode=1;});
