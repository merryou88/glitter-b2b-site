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
let mailBody="";
for(const send of [async message=>{mailBody=message.html},async()=>{throw Error("simulated")},()=>new Promise(()=>{})]){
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
const buyer = async ()=>(await get()).history.buyer;
assert.equal(h.buyer.leads.length,3);
assert.equal(h.buyer.chatgpt.accepted,3);
assert.equal(h.buyer.chatgpt.opens,1);
assert.equal(h.buyer.chatgpt.since,h.today);
assert.equal(h.buyer.channels[0].completed,1);
assert.deepEqual(h.buyer.leads.map(l=>l.mail).sort(),["mail_failed","mail_sent","mail_timeout"]);
const id=h.buyer.leads.find(l=>l.mail==="mail_sent").id;
assert(mailBody.includes("Inquiry ID: "+id));
const review=(status,previous="pending",auth=true)=>post("/api/analytics?action=review",{id,status,previous},
  {Cookie:"nixia_monitor_internal=1",Authorization:auth?"Bearer local-only":""});
assert.equal((await review("qualified","pending",false)).status,401);
assert.equal((await review("nonsense")).status,400);
assert.equal((await review("qualified")).status,204);
assert.equal((await review("invalid")).status,409);
assert.equal((await buyer()).channels[0].qualified,1);
assert.equal((await buyer()).chatgpt.qualified,1);
assert.equal((await review("invalid","qualified")).status,204);
assert.equal((await buyer()).channels[0].qualified,0);
assert.equal((await buyer()).channels[0].invalid,1);
assert.equal((await buyer()).chatgpt.invalid,1);
assert.equal((await buyer()).chatgpt.qualified,0);
assert.equal((await review("pending","invalid")).status,204);
const track=async (type,props={},headers={})=>post("/api/analytics",{...event,id:crypto.randomUUID(),event:type,...props},headers);
const one="H2013060102";
const pair=one+", H2013120101";
for (const name of ["catalog_filter","catalog_empty","catalog_empty"]) {
  const res=await track(name,{id:"repeat-"+name});
  assert.equal(res.status,204);
}
await track("catalog_empty",{},{Cookie:"nixia_ga_optout=true"});
await track("page_view",{page_path:"/products/rainbow-stripe-foil-4-way-stretch-fabric/"});
await track("sample_add",{product:one,selected_count:1});
await track("sample_add",{product:"H2013120101",selected_count:2});
assert.equal((await track("sample_compare",{product:one})).status,400);
assert.equal((await track("sample_compare",{product:pair})).status,204);
const ai=(await buyer()).channels[0];
assert.deepEqual([ai.sessions,ai.catalog,ai.filtered,ai.filters,ai.zero,ai.details,ai.catalogDetails,ai.adds,ai.multi,ai.compares],[1,1,1,2,1,1,1,1,1,1]);
for (const [source,expected] of [["google.com","Search"],["Direct","Direct"],["","Unknown"],["test.example","Other"],["bing.com","Paid"]]){
  await track("page_view",{source,visitor_id:"visitor-"+expected,paid:expected==="Paid"});
  assert((await buyer()).channels.some(row=>row.channel===expected && row.sessions===1));
}
assert.equal((await buyer()).chatgpt.adds,1);
await track("sample_add",{source:"claude.ai",visitor_id:"visitor-claude",product:one,selected_count:1});
await track("page_view",{source:"chatgpt.com",paid:true,visitor_id:"visitor-advert"});
await track("page_view",{source:"chatgpt.com.example",visitor_id:"visitor-fake"});
assert.equal((await buyer()).chatgpt.sessions,1);
await track("page_view",{source:"CHAT.OPENAI.COM",visitor_id:"visitor-legacy"});
const split=await buyer();
assert.equal(split.chatgpt.sessions,2);
assert.equal(split.chatgpt.adds,1);
assert.equal(split.channels.find(r=>r.channel==="AI").sessions,3);
assert.equal(split.channels.length,6);
assert.doesNotMatch(JSON.stringify(await buyer()),/visitor-|test@example|Test Buyer|private test text/);
console.log("PASS: purchase funnel, channel split, opt-out, shared inquiry ID, review permissions and corrections");
const realNow=Date.now;
Date.now=()=>realNow()+15*86400000;
assert.equal((await get(7)).history.previous.sessions,0);
Date.now=()=>realNow()+180*86400000;
assert.equal((await get(90)).history.current.accepted,0);
for (const name of ["buyer_leads","buyer_daily","buyer_chatgpt_leads"]) assert.equal(db.prepare("SELECT COUNT(*) AS n FROM "+name).get().n,0);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM monitor_daily").get().n,0);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM monitor_seen").get().n,0);
assert.equal((await buyer()).chatgpt.sessions,0);
Date.now=realNow;
db.close();
console.log("PASS: trusted outcomes, privacy, distinct sessions, multi-SKU attribution, simulated mail acceptance/failure/timeout, date windows and expiry");
