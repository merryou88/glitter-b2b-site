// Run from rfq-worker with node tests/reference-images.mjs. No live mail or network.
import { build } from "esbuild";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const bundle = await build({entryPoints:["src/index.ts"],bundle:true,write:false,format:"esm",platform:"node"});
const {default: worker} = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].contents).toString("base64"));
const payload = {name:"Test",email:"test@example.com",message:"Fabric test",inquiryType:"custom-development"};
const jpg = new File([readFileSync("../public/og-image.jpg")],"original.jpg",{type:"image/jpeg"});
const png = new File([readFileSync("../public/logo.png")],"original.png",{type:"image/png"});
const webp = new File([readFileSync("../public/images/applications/cheer.webp")],"original.webp",{type:"image/webp"});
function upload(files, overrides={}) {
  const data = new FormData();
  data.append("payload",JSON.stringify({...payload,...overrides}));
  for (const file of files) data.append("images",file);
  return data;
}
async function check(body, status, path="/api/rfq", fail=false) {
  const tasks = [];
  const sent = [];
  const env = {EMAIL:{async send(message) {sent.push(message); if (fail) throw Error("mock rejection");}}};
  const response = await worker.fetch(new Request("https://example.test"+path,{method:"POST",body}),env,{waitUntil(task){tasks.push(task);}});
  const result = await response.json();
  assert.equal(response.status,status,JSON.stringify(result));
  assert.equal(result.success,status===200);
  await Promise.all(tasks);
  if (status===400 || status===413) assert.equal(sent.length,0);
  return sent;
}
const [mail] = await check(upload([jpg,png,webp]),200);
assert.deepEqual(mail.attachments.map(a=>a.filename),["reference-1.jpg","reference-2.png","reference-3.webp"]);
for (const [i,file] of [jpg,png,webp].entries()) {
  assert.deepEqual(mail.attachments[i].content,await file.arrayBuffer());
  assert.equal(mail.attachments[i].type,file.type);
}
await check(upload([jpg]),200,"/api/inquiry/rfq");
await check(upload([png]),502,"/api/rfq",true);
await check(upload([jpg,png,webp,jpg]),400);
await check(upload([new File([png],"x.jpg",{type:"image/jpeg"})]),400);
await check(upload([new File(["invalid"],"x.png",{type:"image/png"})]),400);
await check(upload([new File([new Uint8Array(5242881)],"large.jpg",{type:"image/jpeg"})]),413);
await check(upload([jpg],{inquiryType:"sample"}),400);
await check(upload([jpg],{email:""}),400);
assert.equal((await check(upload([jpg],{website:"bot"}),200)).length,0);
for(const path of ["/api/contact","/api/rfq","/api/inquiry/rfq"]) {
  const [plain] = await check(JSON.stringify(payload),200,path);
  assert.equal(plain.attachments,undefined);
}
console.log("Reference image and legacy inquiry checks passed.");

// Optional local workerd check. Miniflare needs permission to listen on loopback.
if (process.argv.includes("--workerd")) {
  const { Miniflare } = await import("miniflare");
  const local = await build({
    stdin: {resolveDir:process.cwd(),contents:`
      import worker from "./src/index";
      export default {fetch(req,env,ctx) {
        const EMAIL = {async send(mail) {
          if (mail.attachments.length !== 3 || mail.attachments.some(a => !a.content.byteLength)) throw Error("Missing images");
        }};
        return worker.fetch(req,{EMAIL},ctx);
      }};
    `},
    bundle:true,write:false,format:"esm",platform:"browser",target:"es2022"
  });
  const mf = new Miniflare({modules:true,script:local.outputFiles[0].text,compatibilityDate:"2024-11-01"});
  try {
    const request = new Request("https://worker.test/api/rfq",{method:"POST",body:upload([jpg,png,webp])});
    const response = await mf.dispatchFetch(request.url,{method:"POST",headers:Object.fromEntries(request.headers),body:await request.arrayBuffer()});
    assert.equal(response.status,200,await response.text());
    console.log("Local workerd multipart check passed.");
  } finally { await mf.dispose(); }
}
