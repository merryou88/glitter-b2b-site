import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { applicationBuying } from "../src/data/applicationBuying.js";
import { guideFabricNotes } from "../src/data/guideFabricNotes.js";

const pages = section => readdirSync("dist/" + section, { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name);
const read = (section, slug) => readFileSync(`dist/${section}/${slug}/index.html`, "utf8");
const applications = pages("applications");
assert.deepEqual(applications.sort(), Object.keys(applicationBuying).sort());
for (const slug of applications) {
  const html = read("applications", slug);
  const { comparison, routes } = applicationBuying[slug];
  let last = -1;
  for (const id of ["buyer-scenario", "recommended-materials", "fabric-routes", comparison, "sample-checks", "order-terms"]) {
    const offset = html.indexOf(`id="${id}"`);
    assert(offset > last && html.includes(`href="#${id}"`), slug + " " + id);
    last = offset;
  }
  const picks = html.split('id="fabric-routes"')[1].split("</section>")[0];
  for (const [sku] of routes) assert(picks.includes(sku), slug + " " + sku);
}

const guides = pages("blog");
const fabrics = new Set();
let total = 0;
for (const slug of Object.keys(guideFabricNotes)) assert(guides.includes(slug), slug);
for (const slug of guides) {
  const html = read("blog", slug);
  assert(html.includes('href="#guide-fabrics"'), slug);
  const cards = html.split('id="guide-fabrics"')[1].split("</section>")[0].split('class="related-product"').slice(1);
  assert(cards.length >= 2 && cards.length <= 4, slug);
  const seen = new Set();
  for (const card of cards) {
    const sku = card.match(/data-save-fabric="([^"]+)"/)?.[1];
    const product = card.match(/href="\/products\/([^/"]+)\/"/)?.[1];
    assert(sku && product && !seen.has(sku) && read("products", product).includes(`data-save-fabric="${sku}"`), slug + " " + sku);
    assert(/class="guide-product-reason"[^>]*>[^<]*\S[^<]*<\/span>/.test(card), slug + " " + sku);
    seen.add(sku);
    fabrics.add(sku);
    total++;
  }
}
console.log(`${applications.length} application paths, ${guides.length} guides, ${total} recommendations, ${fabrics.size} fabrics`);
