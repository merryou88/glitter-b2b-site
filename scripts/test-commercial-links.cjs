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
  async function capture(el,name){
    if(width===320 || !process.env.FABRIC_SHOTS)return;
    await el.evaluate(async e=>{
      e.scrollIntoView({block:"center",behavior:"instant"});
      await Promise.all([...e.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode()}));
    });
    await page.waitForTimeout(400);
    await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(e=>["sticky","fixed"].includes(getComputedStyle(e).position)||e.tagName==="HEADER").forEach(e=>e.setAttribute("data-capture-hide","")));
    await page.addStyleTag({content:"header.header{opacity:0!important;transition:none!important}"});
    await el.screenshot({style:"[data-capture-hide],header *, .header *{visibility:hidden!important}",path:process.env.FABRIC_SHOTS+"/"+name+width+".png"});
  }
  const go=async path=>{await page.goto(origin+path);await verify()};
  const visit=async (selector,hash)=>{
    await page.locator(selector).first().click();
    await page.waitForURL("**/#"+hash);
    await verify();
    const y=(await page.locator('#'+hash).boundingBox()).y;
    console.log(width,hash,Math.round(y));assert(y>45&&y<210,String(y));
  };
  const guide=async(slug,hash)=>{
    await go('/blog/'+slug+'/');
    await visit('.article-section a[href$="#'+hash+'"]',hash)
  };
  await guide('foil-piping-motif-width','holographic-warp-knits');
  await page.locator('#holographic-warp-knits [data-save-fabric="H2017030107"]').click();
  await visit('[data-cta-location="holographic_to_metallic"]','metallic-warp-knits');
  await page.locator('#metallic-warp-knits [data-save-fabric="H2017030109"]').click();
  await capture(page.locator('#metallic-warp-knits'),'metallic');
  await visit('[data-cta-location="metallic_to_holographic"]','holographic-warp-knits');
  await page.locator('#open-list').click();
  const list=await page.locator('#saved-fabrics').innerText();
  assert(list.includes('H2017030107')&&list.includes('H2017030109'),list);
  await page.locator('#list-request').click();
  const request=await page.locator('#rfq-selected-products').inputValue();
  assert(request.includes('H2017030107')&&request.includes('H2017030109'),request);
  await page.keyboard.press('Escape');
  await visit('[data-cta-location="holographic_to_dancewear"]','dancewear-samples');
  await page.locator('[data-dance-choice]').first().check();
  await page.locator('#dance-sample-request').click();
  await page.locator('#rfq-quote-modal[aria-hidden=false]').waitFor();
  await page.keyboard.press('Escape');
  await guide('gradient-foil-placement','compare');
  await guide('pleated-skirt-waistband-attachment','compare');
  await guide('foil-fabric-camera-test','stretch-demo');
  await go('/products/metallic-microdot-foil-warp-knit/');
  await capture(page.locator('.detail-related .container'),'microdot');
  await visit('[data-cta-location="product_sample_comparison"]','holographic-warp-knits');
  await guide('foil-knit-seam-grin','dancewear-samples');
  await guide('stage-skirt-drape','metallic-warp-knits');
  console.log(width,"OK");
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try { await Promise.all([320, 390, 1440].map(width => check(browser, width))); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
