import { BuyerFunnel } from "./buyerFunnel";
import { performanceProducts } from "../../src/data/allProducts.js";

const browserEvents = ["catalog_filter", "catalog_empty", "sample_add", "sample_compare", "page_view", "product_intent", "quote_click", "contact_click", "form_open", "form_start"];
const workerEvents = ["inquiry_accepted", "mail_sent", "mail_failed", "mail_timeout"];
const forms = ["contact", "rfq", "home"];
const dayMs = 86_400_000;
const chinaDay = (ms: number) => new Date(ms + 8 * 3600000).toISOString().slice(0, 10);
const validId = (v: unknown) => typeof v === "string" && /^[a-zA-Z0-9_-]{8,120}$/.test(v);
function pathOf(v: unknown) {
  return typeof v === "string" && /^\/[a-z0-9/_-]{0,239}$/i.test(v) && !/^\/(?:\/|monitor)/i.test(v) ? v : "";
}

// Only catalogue entries can become a product dimension, even on free-text forms.
const byName = new Map<string, string>();
const byPath = new Map<string, string>();
for (const {title, sku, slug} of performanceProducts) {
  byName.set(title.toLowerCase(), sku);
  byName.set(sku.toLowerCase(), sku);
  byPath.set("/products/" + slug, sku);
}
function codes(input: unknown, path: string) {
  const value = typeof input === "string" ? input.trim().toLowerCase().slice(0, 200) : "";
  const found = byName.has(value) ? [byName.get(value)] :
    value.split(",").slice(0, 3).map(s => byName.get(s.trim())).filter(Boolean);
  return [...new Set(found.length ? found : [byPath.get(path.replace(/\/$/, ""))].filter(Boolean))].join(", ");
}

function channel(source: string, paid: boolean) {
  if (paid) return "Paid";
  if (/^(unknown|other|none|not set)$/i.test(source)) return "Unknown";
  if (/(^|\.)(chatgpt(\.com)?|chat\.openai\.com|perplexity(\.ai)?|claude(\.ai)?|gemini\.google\.com|copilot\.microsoft\.com|deepseek\.com|grok\.com|you\.com)$/i.test(source)) return "AI";
  if (/(^|\.)(google(\.[a-z]{2,3}){0,2}|bing(\.com)?|duckduckgo(\.com)?|baidu\.com|yahoo\.com|yandex\.(ru|com))$/i.test(source)) return "Search";
  return source === "Direct" ? "Direct" : "Other";
}

function clean(p: any, internal: boolean) {
  if (!p || !validId(p.id) || !validId(p.visitor_id) || !pathOf(p.page_path) ||
      !(internal ? workerEvents : browserEvents).includes(p.event) ||
      !Number.isFinite(Date.parse(p.occurred_at))) return null;
  const source = typeof p.source === "string" && /^[a-z0-9_. -]{1,80}$/i.test(p.source) ? p.source : "Unknown";
  const product = codes(p.product, p.page_path);
  if ((p.event.startsWith("catalog_") || p.event === "sample_compare") && p.page_path.replace(/\/$/, "") !== "/products") return null;
  if (p.event === "sample_compare" && product.split(", ").length < 2) return null;
  if (p.event === "sample_add" && (!codes(p.product, "") || ![1,2,3].includes(p.selected_count))) return null;
  const form = forms.includes(p.form) ? p.form : "";
  if ((internal || p.event.startsWith("form_")) && !form) return null;
  return {
    id: String(p.id), visitor_id: String(p.visitor_id), event: String(p.event),
    occurred_at: new Date().toISOString(), page_path: pathOf(p.page_path),
    landing: pathOf(p.landing) || "Unknown", source, form,
    channel: channel(source, p.paid === true),
    product, selected_count: p.event === "sample_add" ? p.selected_count : 0, device: p.device === "Mobile" ? "Mobile" : "Desktop",
  };
}
type EventRow = NonNullable<ReturnType<typeof clean>>;

export async function reportInquiry(storage: DurableObjectNamespace, meta: any, id: string,
  event: string, form: string, product: unknown) {
  if (!storage || !meta || !validId(meta.visitor_id) || !pathOf(meta.page_path)) return;
  try {
    const stub = storage.get(storage.idFromName("nixia-global-monitor"));
    const result = await stub.fetch("https://analytics.internal/inquiry", {
      method: "POST",
      body: JSON.stringify({
        id: id + "-" + event, occurred_at: new Date().toISOString(), event, form,
        visitor_id: meta.visitor_id, page_path: meta.page_path, landing: pathOf(meta.landing),
        source: typeof meta.source === "string" ? meta.source.slice(0, 80) : "", paid: meta.paid === true,
        device: meta.device === "Mobile" ? "Mobile" : "Desktop", product: codes(product, meta.page_path),
      }),
    });
    if (!result.ok) console.error("[monitor] event rejected", event, result.status);
  } catch { console.error("[monitor] storage unavailable", event); }
}

const metrics = ["sessions", "views", "opens", "starts", "converted", "accepted", "sent", "failed", "timeouts", "intent", "quotes", "contacts"];
const sums = metrics.map(name => "SUM(" + name + ") AS " + name).join(", ");
const empty = () => Object.fromEntries(metrics.map(name => [name, 0]));

export class AnalyticsDurableObject {
  private sql: SqlStorage;
  private buyer: BuyerFunnel;
  constructor(private readonly state: DurableObjectState) {
    this.sql = state.storage.sql;
    this.buyer = new BuyerFunnel(this.sql);
    this.sql.exec("CREATE TABLE IF NOT EXISTS monitor_events (seq INTEGER PRIMARY KEY AUTOINCREMENT, event_id TEXT UNIQUE NOT NULL, payload TEXT NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS monitor_seen (day TEXT, kind TEXT, label TEXT, visitor TEXT, flags INTEGER, PRIMARY KEY(day,kind,label,visitor))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS monitor_daily (day TEXT, kind TEXT, label TEXT, " +
      metrics.map(name => name + " INTEGER NOT NULL DEFAULT 0").join(", ") + ", PRIMARY KEY(day,kind,label))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS monitor_start (day TEXT PRIMARY KEY)");
  }
  private add(e: EventRow) {
    const day = chinaDay(Date.parse(e.occurred_at));
    const dimensions = [["total","*"], ["source",e.source], ["channel",e.channel], ["landing",e.landing]];
    if (e.event === "page_view") dimensions.push(["page", e.page_path]);
    if (e.form) dimensions.push(["form",e.form]);
    if (e.product) for (const sku of e.product.split(", ")) dimensions.push(["product",sku]);
    const phase = ({ form_open:2, form_start:4, inquiry_accepted:8 } as Record<string, number>)[e.event] || 0;
    const counter = ({ page_view:"views", inquiry_accepted:"accepted", mail_sent:"sent", mail_failed:"failed",
      mail_timeout:"timeouts", product_intent:"intent", quote_click:"quotes", contact_click:"contacts" } as Record<string,string>)[e.event];
    for (const [kind,label] of dimensions) {
      const key = [day,kind,label,e.visitor_id];
      const increment: string[] = counter ? [counter] : [];
      if (!e.event.startsWith("mail_")) {
        const old = this.sql.exec<{flags:number}>("SELECT flags FROM monitor_seen WHERE day=? AND kind=? AND label=? AND visitor=?", ...key).toArray()[0]?.flags || 0;
        if (!old) increment.push("sessions");
        if (phase && !(old & phase)) increment.push(phase === 2 ? "opens" : phase === 4 ? "starts" : "converted");
        if (!old || (phase && !(old & phase))) this.sql.exec("INSERT OR REPLACE INTO monitor_seen VALUES (?,?,?,?,?)", ...key, old | 1 | phase);
      }
      if (increment.length) this.sql.exec(
        "INSERT INTO monitor_daily(day,kind,label," + increment.join(",") + ") VALUES(?,?,?," + increment.map(() => "1").join(",") +
        ") ON CONFLICT(day,kind,label) DO UPDATE SET " + increment.map(name => name + "=" + name + "+1").join(","),
        day, kind, label);
    }
  }

  private maintain(now: number) {
    const today = chinaDay(now);
    if (this.sql.exec("SELECT day FROM monitor_start").toArray().length === 0) {
      // Preserve only today's available visits. No retrofit of historical conversions.
      this.sql.exec("INSERT INTO monitor_start VALUES (?)", today);
      for (const row of this.sql.exec<{payload:string}>("SELECT payload FROM monitor_events WHERE json_extract(payload,'$.occurred_at') >= ?", new Date(today + "T00:00:00+08:00").toISOString())) {
        const old = JSON.parse(row.payload);
        if (chinaDay(Date.parse(old.occurred_at)) !== today) continue;
        const event = clean(old,false);
        if (event) this.add({...event, occurred_at: old.occurred_at});
      }
    }
    this.buyer.maintain(today,chinaDay(now - 179 * dayMs));
    this.sql.exec("DELETE FROM monitor_seen WHERE day < ?", today);
    this.sql.exec("DELETE FROM monitor_daily WHERE day < ?", chinaDay(now - 179 * dayMs));
  }

  private report(now: number, days: number, offset:number) {
    const today = chinaDay(now);
    const since = this.sql.exec<{day:string}>("SELECT day FROM monitor_start").one().day;
    const start = chinaDay(now - (days - 1) * dayMs);
    const previous = chinaDay(now - (2 * days - 1) * dayMs);
    const daily = new Map(this.sql.exec("SELECT * FROM monitor_daily WHERE kind='total' AND day >= ? ORDER BY day",previous)
      .toArray().map(row => [row.day,row]));
    const timeline = Array.from({length:days},(_,i) => {
      const day = chinaDay(now - (days - 1 - i) * dayMs);
      return day < since ? {day, missing:true} : daily.get(day) || {day,...empty()};
    });
    const totals = (a:string,b:string) => this.sql.exec("SELECT " + sums + " FROM monitor_daily WHERE kind='total' AND day BETWEEN ? AND ? HAVING COUNT(*)>0",a,b).toArray()[0] || empty();
    const ranks = (kind:string) => this.sql.exec("SELECT label," + sums + " FROM monitor_daily WHERE kind=? AND day>=? GROUP BY label ORDER BY accepted DESC, sessions DESC, label LIMIT 25",kind,start).toArray();
    const current = daily.get(today) || empty();
    const recent = this.sql.exec<{payload:string}>("SELECT payload FROM monitor_events ORDER BY seq DESC LIMIT 50").toArray().map(row=>JSON.parse(row.payload));
    const counts = this.sql.exec("SELECT COUNT(*) retained, COUNT(DISTINCT json_extract(payload,'$.visitor_id')) sessions, SUM(json_extract(payload,'$.event')='product_intent') intent, SUM(json_extract(payload,'$.event')='quote_click') quotes FROM monitor_events").one();
    return {
      generated_at: new Date(now).toISOString(), unique_visitors_today: current.sessions,
      unique_visitors_all_time: counts.sessions, page_views_today: current.views,
      product_intent_today: current.intent, product_intent_all_time: counts.intent || 0,
      quote_clicks_today: current.quotes, quote_clicks_all_time: counts.quotes || 0,
      contact_clicks_today: current.contacts, retained: counts.retained, live_events: recent,
      pages: Object.fromEntries(this.sql.exec("SELECT label,views FROM monitor_daily WHERE day=? AND kind='page' ORDER BY views DESC LIMIT 10",today).toArray().map(r=>[r.label,r.views])),
      sources: Object.fromEntries(this.sql.exec("SELECT label,views FROM monitor_daily WHERE day=? AND kind='source' AND views>0 ORDER BY views DESC LIMIT 10",today).toArray().map(r=>[r.label,r.views])),
      history: {buyer:this.buyer.report(start,offset), since, days, today, timeline, current:totals(start,today),
        previous:previous > since ? totals(previous,chinaDay(now - days * dayMs)) : null,
        products:ranks("product"), forms:ranks("form"), sources:ranks("source"), landings:ranks("landing"), channels:ranks("channel")},
    };
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "GET") {
      const days = Number(url.searchParams.get("days"));
      const now = Date.now();
      this.state.storage.transactionSync(() => this.maintain(now));
      return Response.json(this.report(now, [1,7,28,90].includes(days) ? days : 7, Math.max(0,Number(url.searchParams.get("offset")) | 0)), {headers:{"Cache-Control":"no-store"}});
    }
    if (request.method !== "POST") return new Response(null,{status:405});
    const payload = await request.json().catch(()=>null);
    if (url.pathname === "/review") return this.buyer.review(payload);
    const event = clean(payload,url.pathname === "/inquiry");
    if (!event) return new Response("Invalid analytics event.", {status:400});
    this.state.storage.transactionSync(() => {
      this.maintain(Date.parse(event.occurred_at));
      const inserted = this.sql.exec("INSERT OR IGNORE INTO monitor_events(event_id,payload) VALUES(?,?) RETURNING seq", event.id, JSON.stringify(event)).toArray();
      if (!inserted.length) return;
      this.add(event);
      const path = event.page_path.replace(/\/$/, "");
      this.buyer.add(event, chinaDay(Date.parse(event.occurred_at)), path === "/products",
        event.event === "page_view" && byPath.has(path));
      this.sql.exec("DELETE FROM monitor_events WHERE seq <= (SELECT seq FROM monitor_events ORDER BY seq DESC LIMIT 1 OFFSET 5000)");
    });
    return new Response(null,{status:204});
  }
}
