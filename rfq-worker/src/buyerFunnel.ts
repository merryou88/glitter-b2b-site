// Buyer cohorts start at rollout. Never fill gaps in the legacy report with inferred actions.
const metrics = ["sessions","catalog","filtered","filters","zero","details","catalogDetails","adds","multi","compares","opens","starts","completed"];
const sum = metrics.map(key => "SUM("+key+") AS "+key).join(",");
const flags = { catalog:2, filtered:4, details:8, adds:16, multi:32, compares:64, opens:128, starts:256, accepted:512 };
type BuyerEvent = { id:string; event:string; visitor_id:string; source:string; channel:string; occurred_at:string; form:string; product:string; selected_count:number };

export class BuyerFunnel {
  constructor(private sql: SqlStorage) {
    sql.exec("CREATE TABLE IF NOT EXISTS buyer_daily(day TEXT, channel TEXT," +
      metrics.map(key => key+" INTEGER NOT NULL DEFAULT 0").join(",") + ",PRIMARY KEY(day,channel))");
    sql.exec("CREATE TABLE IF NOT EXISTS buyer_leads(id TEXT PRIMARY KEY, day TEXT, accepted TEXT, channel TEXT, form TEXT, product TEXT, mail TEXT, status TEXT DEFAULT 'pending')");
    sql.exec("CREATE INDEX IF NOT EXISTS buyer_date ON buyer_leads(day,accepted)");
    sql.exec("CREATE TABLE IF NOT EXISTS buyer_chatgpt_daily(day TEXT PRIMARY KEY, sessions INTEGER DEFAULT 0, adds INTEGER DEFAULT 0, opens INTEGER DEFAULT 0)");
    sql.exec("CREATE TABLE IF NOT EXISTS buyer_chatgpt_leads(id TEXT PRIMARY KEY, day TEXT)");
    sql.exec("CREATE TABLE IF NOT EXISTS buyer_start(day TEXT PRIMARY KEY)");
  }
  maintain(today:string, cutoff:string) {
    this.sql.exec("INSERT INTO buyer_start SELECT ? WHERE NOT EXISTS (SELECT 1 FROM buyer_start)",today);
    // Keep a zero row from rollout so unmeasured history is distinguishable from zero traffic.
    this.sql.exec("INSERT OR IGNORE INTO buyer_chatgpt_daily(day) VALUES(?)",today);
    this.sql.exec("DELETE FROM buyer_chatgpt_daily WHERE day < ?",cutoff);
    this.sql.exec("DELETE FROM buyer_chatgpt_leads WHERE day < ?",cutoff);
    this.sql.exec("DELETE FROM buyer_daily WHERE day < ?",cutoff);
    this.sql.exec("DELETE FROM buyer_leads WHERE day < ?",cutoff);
  }
  add(e:BuyerEvent, day:string, catalog:boolean, detail:boolean) {
    const {event,channel} = e;
    // Email completion may arrive before the acceptance event, or on the next day.
    const id = e.id.slice(0,-event.length-1);
    if (event.startsWith("mail_")) {
      this.sql.exec("INSERT INTO buyer_leads(id,day,mail) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET mail=excluded.mail",id,day,event);
      return;
    }
    if (event === "inquiry_accepted") {
      this.sql.exec("INSERT INTO buyer_leads(id,day,accepted,channel,form,product) VALUES(?,?,?,?,?,?) " +
        "ON CONFLICT(id) DO UPDATE SET day=excluded.day,accepted=excluded.accepted,channel=excluded.channel,form=excluded.form,product=excluded.product",
        id,day,e.occurred_at,channel,e.form,e.product);
    }
    if (channel === "AI" && /^(?:chatgpt|(?:[a-z0-9-]+\.)*chatgpt\.com|chat\.openai\.com)$/i.test(e.source)) {
      if (event === "inquiry_accepted") this.sql.exec("INSERT OR IGNORE INTO buyer_chatgpt_leads VALUES(?,?)",id,day);
      const key = [day,"chatgpt","*",e.visitor_id];
      const old = this.sql.exec<{flags:number}>("SELECT flags FROM monitor_seen WHERE day=? AND kind=? AND label=? AND visitor=?",...key).toArray()[0]?.flags || 0;
      const next = old | 1 | (event === "sample_add" ? flags.adds : event === "form_open" ? flags.opens : 0);
      if (old !== next) {
        this.sql.exec("INSERT OR REPLACE INTO monitor_seen VALUES(?,?,?,?,?)",...key,next);
        const delta = next ^ old;
        this.sql.exec("UPDATE buyer_chatgpt_daily SET sessions=sessions+?,adds=adds+?,opens=opens+? WHERE day=?",
          delta & 1, Number(Boolean(delta & flags.adds)), Number(Boolean(delta & flags.opens)), day);
      }
    }
    const key = [day,"buyer",channel,e.visitor_id];
    const old = this.sql.exec<{flags:number}>("SELECT flags FROM monitor_seen WHERE day=? AND kind=? AND label=? AND visitor=?",...key).toArray()[0]?.flags || 0;
    let next = old | 1;
    const inc = old ? [] : ["sessions"];
    function mark(name:keyof typeof flags) {
      if (!(old & flags[name]) && name !== "accepted") inc.push(name);
      next |= flags[name];
    }
    if (catalog) mark("catalog");
    if (detail) mark("details");
    if (event === "catalog_filter" || event === "catalog_empty") {
      mark("filtered");
      inc.push("filters");
      if (event === "catalog_empty") inc.push("zero");
    }
    if (event === "sample_add") {
      mark("adds");
      if (e.selected_count >= 2) mark("multi");
    }
    if (event === "sample_compare") mark("compares");
    if (event === "form_open") mark("opens");
    if (event === "form_start") mark("starts");
    if (event === "inquiry_accepted") mark("accepted");
    // Track intersections independently of beacon delivery order.
    for (const [mask,name] of [[flags.catalog|flags.details,"catalogDetails"],[flags.starts|flags.accepted,"completed"]] as const) {
      if ((next & mask) === mask && (old & mask) !== mask) inc.push(name);
    }
    if (next !== old) this.sql.exec("INSERT OR REPLACE INTO monitor_seen VALUES(?,?,?,?,?)",...key,next);
    if (inc.length) this.sql.exec("INSERT INTO buyer_daily(day,channel,"+inc.join(",")+") VALUES(?,?,"+inc.map(()=>"1").join(",")+
      ") ON CONFLICT(day,channel) DO UPDATE SET "+inc.map(k=>k+"="+k+"+1").join(","),day,channel);
  }
  review(input:any) {
    if (!input || typeof input.id !== "string" || input.id.length>120 ||
        !["pending","qualified","invalid"].includes(input.status) || typeof input.previous !== "string") return new Response(null,{status:400});
    const updated = this.sql.exec("UPDATE buyer_leads SET status=? WHERE id=? AND status=? AND accepted IS NOT NULL RETURNING id",input.status,input.id,input.previous).toArray();
    return new Response(null,{status:updated.length ? 204 : 409});
  }
  report(start:string, offset:number) {
    const rows = this.sql.exec("SELECT channel,"+sum+" FROM buyer_daily WHERE day>=? GROUP BY channel",start).toArray();
    const outcomes = this.sql.exec("SELECT channel,COUNT(*) accepted,SUM(mail IS 'mail_sent') sent,SUM(mail IS 'mail_failed') failed,"+
      "SUM(mail IS 'mail_timeout') timeouts,SUM(status='qualified') qualified,SUM(status='invalid') invalid FROM buyer_leads WHERE day>=? AND accepted IS NOT NULL GROUP BY channel",start).toArray();
    const channels = rows.map(row=>({...row,...outcomes.find(o=>o.channel===row.channel)}));
    const leads = this.sql.exec("SELECT id,accepted,channel,form,product,status,mail FROM buyer_leads WHERE day>=? AND accepted IS NOT NULL ORDER BY accepted DESC,id LIMIT 26 OFFSET ?",start,offset).toArray();
    const chatgpt = {
      since:this.sql.exec("SELECT MIN(day) AS day FROM buyer_chatgpt_daily").one().day,
      ...this.sql.exec("SELECT SUM(sessions) sessions,SUM(adds) adds,SUM(opens) opens FROM buyer_chatgpt_daily WHERE day>=?",start).one(),
      ...this.sql.exec("SELECT COUNT(*) accepted,COUNT(CASE WHEN status='qualified' THEN 1 END) qualified,COUNT(CASE WHEN status='invalid' THEN 1 END) invalid " +
        "FROM buyer_chatgpt_leads JOIN buyer_leads USING(id,day) WHERE day>=? AND accepted IS NOT NULL",start).one()
    };
    return { chatgpt, since:this.sql.exec("SELECT day FROM buyer_start").one().day, channels, leads:leads.slice(0,25), offset, more:leads.length>25 };
  }
}
