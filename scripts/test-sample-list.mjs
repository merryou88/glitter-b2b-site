// Run after npm run build. No network or live mail.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { performanceProducts } from "../src/data/allProducts.js";

for (const { slug, sku } of performanceProducts) {
  const html = readFileSync("dist/products/" + slug + "/index.html", "utf8");
  assert(html.includes('data-save-fabric="' + sku + '"'), slug);
  const jumps = html.split('class="detail-jumps"')[1].split("</nav>")[0];
  const anchors = [...jumps.matchAll(/href="#([^"]+)"/g)];
  assert(anchors.length >= 4, slug);
  for (const [, id] of anchors) assert.equal(html.split('id="' + id + '"').length, 2, slug + "#" + id);
}
const require = createRequire(new URL("../rfq-worker/package.json", import.meta.url));
const { build } = require("esbuild");
const bundle = await build({entryPoints:["rfq-worker/src/index.ts"],bundle:true,write:false,format:"esm",platform:"browser",target:"es2022"});
const {default:worker} = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].contents).toString("base64"));
const origin = "https://nixiafabric.com";
const mail = [];
const env = {EMAIL:{send:async message => mail.push(message)}};
const pending = [];
async function post(sampleSkus, productSku = sampleSkus?.join(", ")) {
  const body = {name:"Test",email:"test@example.com",message:"Check samples",sampleSkus,productSku};
  const response = await worker.fetch(new Request(origin+"/api/rfq", {
    method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:JSON.stringify(body),
  }),env,{waitUntil:promise=>pending.push(promise)});
  await Promise.all(pending);
  return response.status;
}
const codes = performanceProducts.slice(0,4).map(p => p.sku);
for (const bad of [[], codes, ["UNKNOWN"], [codes[0],codes[0]]]) assert.equal(await post(bad),400);
assert.equal(await post(codes.slice(0,1),codes[1]),400);
assert.equal(mail.length,0);
assert.equal(await post(codes.slice(0,3)),200);
assert(mail[0].html.includes(codes.slice(0,3).join(", ")));
assert(mail[0].html.includes(performanceProducts[0].title));
assert.equal(await post(undefined,"Legacy product"),200);
assert.equal(mail.length,2);
console.log("Product anchors, sample validation, email content and legacy RFQ passed.");
