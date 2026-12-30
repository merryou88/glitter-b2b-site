// Exercise the real Worker and a local SQLite store. No external network or mail delivery.
import { DatabaseSync } from "node:sqlite";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(new URL("../rfq-worker/package.json", import.meta.url));
const {build} = require("esbuild");
const bundle = await build({entryPoints:[new URL("../rfq-worker/src/index.ts",import.meta.url).pathname],bundle:true,write:false,format:"esm",platform:"browser",target:"es2022"});
const {default:worker, AnalyticsDurableObject} = await import("data:text/javascript;base64,"+Buffer.from(bundle.outputFiles[0].contents).toString("base64"));
const db = new DatabaseSync(":memory:");
const sql = {exec(query,...args) {
  const rows = db.prepare(query).all(...args);
  return {toArray:()=>rows, one:()=>rows[0], [Symbol.iterator]:()=>rows.values()};
}};
const store = new AnalyticsDurableObject({storage:{sql,transactionSync:fn=>fn()}});
const origin = "https://nixiafabric.com";
const env = {
  EMAIL:{send:async()=>{}},
  ANALYTICS:{idFromName:key=>key,get:()=>({fetch:(url,init)=>store.fetch(new Request(url,init))})},
  MONITOR_ACCESS_TOKEN:"local-only",
};
const pending = [];
const ctx = {waitUntil:promise=>pending.push(promise)};
const post = (path,body,headers={}) => worker.fetch(new Request(origin+path,{method:"POST",headers:{Origin:origin,...headers},body:JSON.stringify(body)}),env,ctx);
const get = async (days=7)=>(await worker.fetch(new Request(origin+"/api/analytics?days="+days,{headers:{Authorization:"Bearer local-only"}}),env,ctx)).json();
const monitor={visitor_id:"one-session-1",form:"rfq",landing:"/blog/article/",page_path:"/products/",source:"chatgpt.com",device:"Mobile"};
const data={name:"Test Buyer",email:"test@example.com",message:"private test text",productSku:"H2013060102, H2013120101",monitor};
let sent=0;
env.EMAIL.send=async()=>{sent++};
for(const route of ["/api/contact","/api/rfq"]){
  const res=await post(route,data,{Cookie:"nixia_monitor_internal=1"});
  assert.deepEqual(await res.json(),{success:true});
}
await Promise.all(pending.splice(0));
assert.equal(sent,2);
assert.equal((await get()).retained,0);
const event={...monitor,id:"test-browser-event",occurred_at:new Date().toISOString()};
for(const type of ["inquiry_accepted","mail_sent","mail_failed","mail_timeout"]) assert.equal((await post("/api/analytics",{...event,event:type})).status,400);
for(const type of ["form_open","form_start","form_start"]) assert.equal((await post("/api/analytics",{...event,event:type,id:crypto.randomUUID()})).status,204);
await post("/api/contact",{...data,website:"honeypot"});
await post("/api/rfq",{...data,email:""});
await post("/api/rfq",{...data,monitor:undefined});
await Promise.all(pending.splice(0));
assert.equal((await get()).history.current.accepted,0);
for(const send of [async()=>{},async()=>{throw Error("simulated")},()=>new Promise(()=>{})]){
  env.EMAIL.send=send;
  const res=await post("/api/rfq",data);
  assert.deepEqual(await res.json(),{success:true});
}
const before=await get();
assert.equal(before.history.current.accepted,3);
await Promise.all(pending.splice(0));
const result=await get(90);
const h=result.history;
assert.deepEqual([h.current.starts,h.current.opens,h.current.converted,h.current.accepted,h.current.sent,h.current.failed,h.current.timeouts],[1,1,1,3,1,1,1]);
assert.equal(h.channels[0].label,"AI");
assert.equal(h.landings[0].label,monitor.landing);
assert.equal(h.products.length,2);
assert(h.products.every(p=>p.accepted===3));
assert.equal(h.timeline.filter(row=>row.missing).length,89);
assert.equal(h.previous,null);
assert.doesNotMatch(JSON.stringify(result),/test@example|Test Buyer|private test text/);
const realNow=Date.now;
Date.now=()=>realNow()+15*86400000;
assert.equal((await get(7)).history.previous.sessions,0);
Date.now=()=>realNow()+180*86400000;
assert.equal((await get(90)).history.current.accepted,0);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM monitor_daily").get().n,0);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM monitor_seen").get().n,0);
Date.now=realNow;
db.close();
console.log("PASS: trusted outcomes, privacy, distinct sessions, multi-SKU attribution, simulated mail acceptance/failure/timeout, date windows and expiry");
