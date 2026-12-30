import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const require = createRequire(new URL('../rfq-worker/package.json', import.meta.url));
const { build } = require('esbuild');
const { Miniflare } = require('miniflare');
const { outputFiles } = await build({entryPoints:[new URL('../rfq-worker/src/index.ts',import.meta.url).pathname],bundle:true,write:false,format:'esm',platform:'browser',target:'es2022'});
const mf=new Miniflare({modules:true,script:outputFiles[0].text,compatibilityDate:'2024-11-01',durableObjects:{ANALYTICS:{className:'AnalyticsDurableObject',useSQLite:true}},bindings:{ALLOWED_ORIGINS:'https://nixiafabric.com',MONITOR_ACCESS_TOKEN:'local-test-key-not-for-production'}});
const origin='https://nixiafabric.com';
const base='https://worker.test/api/analytics';
const read=()=>mf.dispatchFetch(base,{headers:{Origin:origin,Authorization:'Bearer local-test-key-not-for-production'}});
const makeEvent=(i,event='page_view')=>({id:`test-event-${i}`,visitor_id:'test-visitor-1',event,occurred_at:new Date().toISOString(),page_path:'/products/',product:'Fabric',source:'Google',device:'Desktop'});
const post=(data,extra={})=>mf.dispatchFetch(base,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...extra},body:JSON.stringify(data)});
try{
 assert.equal((await mf.dispatchFetch('https://nixiafabric.com/monitor/')).status,401);
 assert.equal((await mf.dispatchFetch('https://www.nixiafabric.com/monitor/')).status,401);
 assert.equal((await mf.dispatchFetch(base)).status,401);
 assert.equal((await mf.dispatchFetch(base,{headers:{Authorization:'Bearer wrong'}})).status,401);
 let pre=await mf.dispatchFetch(base,{method:'OPTIONS',headers:{Origin:origin,'Access-Control-Request-Method':'GET','Access-Control-Request-Headers':'authorization'}});
 assert.equal(pre.status,204); assert.match(pre.headers.get('Access-Control-Allow-Methods'),/GET/);assert.match(pre.headers.get('Access-Control-Allow-Headers'),/Authorization/);
 assert.equal((await post(makeEvent(0),{Origin:'https://invalid.example'})).status,403);
 assert.equal((await post(null)).status,400);
 assert.equal((await post({event:'invalid'})).status,400);
 assert.equal((await post({...makeEvent(0),product:'x'.repeat(9000)})).status,413);
 assert.equal((await post({...makeEvent(0),page_path:'/monitor/'})).status,400);
 const excluded = {Cookie:'other=value; nixia_monitor_internal=1; extra=1'};
 const locked = await mf.dispatchFetch(base,{headers:excluded});
 assert.equal(locked.status,401);
 assert.equal(locked.headers.get('X-Monitor-Excluded'),'1');
 assert.equal((await read()).headers.get('X-Monitor-Excluded'),'0');
 for (const cookie of [excluded.Cookie,'nixia_ga_optout=true']) {
   for (const name of ['page_view','product_intent','quote_click','contact_click','form_open','form_start']) {
     assert.equal((await post({...makeEvent(name,name),form:'rfq'},{Cookie:cookie})).status,204);
   }
 }
 assert.equal((await (await read()).json()).retained,0);
 let response=await post(makeEvent(1),{Cookie:'not_nixia_monitor_internal=1; nixia_monitor_internal=10'});assert.equal(response.status,204);assert.equal(await response.text(),'');
 assert.equal(response.headers.get('Access-Control-Allow-Origin'),origin);
 assert.equal((await (await read()).json()).retained,1);
 await post(makeEvent(1));
 let summary=await (await read()).json();assert.equal(summary.page_views_today,1);assert.equal(summary.unique_visitors_today,1);
 await post(makeEvent(2,'quote_click'));
 summary=await (await read()).json();assert.equal(summary.quote_clicks_today,1);assert.equal(summary.sources.Google,1);
 // Exceed the old single-value storage limit and then the rolling retention limit.
 for(let start=3;start<=5020;start+=100){
   const codes=await Promise.all(Array.from({length:Math.min(100,5021-start)},(_,j)=>post(makeEvent(start+j)).then(r=>r.status)));
   assert(codes.every(c=>c===204));
 }
 summary=await (await read()).json();assert.equal(summary.page_views_today,5019);assert.equal(summary.retained,5000);assert.equal(summary.unique_visitors_today,1);assert.equal(summary.live_events.length,50);
 assert(!JSON.stringify(summary).includes('raw_ip'));
 for(const route of ['/api/rfq','/api/contact','/api/inquiry/rfq','/api/inquiry/contact']){
  const r=await mf.dispatchFetch(`https://worker.test${route}`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{}'});assert.equal(r.status,400);
 }
 console.log('PASS: authentication, CORS, invalid payloads, 204 forwarding, deduplication, concurrent inserts, 5,000-event retention, source counts and inquiry route validation.');
}finally{await mf.dispose();}
// Execute the actual inline tracker with controlled browser stubs.
const layout=readFileSync(new URL('../src/layouts/Layout.astro',import.meta.url),'utf8');
const script=layout.match(/<script is:inline data-load-immediately[^>]*>([\s\S]*?)<\/script>/)[1];
function tracker({optout=false,standalone=false,internal=false,cookie=''}={}){
 const items=new Map();let sends=0;
 if(internal) items.set('nixia_monitor_internal','1');
 const storage={getItem:k=>items.get(k)||null,setItem:(k,v)=>items.set(k,v),removeItem:k=>items.delete(k)};
 const document={cookie:optout?'nixia_ga_optout=true':'',currentScript:{getAttribute:k=>k==='data-standalone'&&standalone?'true':k==='data-monitor-endpoint'?'https://worker.test/api/analytics':null},referrer:'https://www.google.com/search?q=fabric',title:'Fabric',addEventListener(){},querySelectorAll:()=>[]};
 if(cookie) document.cookie=cookie;
 const location={pathname:'/products/',hostname:'nixiafabric.com',search:'',href:origin+'/products/'};
 const context={document,location,URL,URLSearchParams,Date,Math,Element:class{},navigator:{userAgent:'Desktop'},fetch:()=>{sends++;return Promise.resolve({ok:true})},sessionStorage:storage,localStorage:storage,addEventListener(){},setTimeout(){}};context.window=context;
 vm.runInNewContext(script,context);
 if(!standalone)context.__nixiaMonitorTrack('quote_click');
 return {sends,items,meta:context.__nixiaMonitorContext?.('rfq')};
}
for(const settings of [{internal:true},{cookie:'other=x; nixia_monitor_internal=1'}]){
 const result=tracker(settings);
 assert.equal(result.sends,0);
 assert.equal(result.items.has('nixia_monitor_events_v1'),false);
 assert.equal(result.meta,undefined);
}
assert.equal(tracker({optout:true}).sends,0);assert.equal(tracker({standalone:true}).sends,0);
const active=tracker();assert.equal(active.sends,2);assert.equal(JSON.parse(active.items.get('nixia_monitor_events_v1'))[0].source,'google.com');
console.log('PASS: actual tracker page/click reporting, opt-out, monitor exclusion and referral normalization.');
