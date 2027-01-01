import { readProjectUpload, UploadError, type ReferenceImage } from "./referenceImages";
import { performanceProducts } from "../../src/data/allProducts.js";
import { reportInquiry } from "./monitor";
export { AnalyticsDurableObject } from "./monitor";
import { onRequest as protectMonitorPage } from "../../functions/_middleware.js";

/**
 * ============================================================
 * Nixia Fabric — Inquiry Worker
 * ============================================================
 * Single Cloudflare Worker serving TWO inquiry routes:
 *   POST /api/contact         → general contact form
 *   POST /api/rfq             → fabric RFQ form
 *   POST /api/inquiry/contact → legacy alias for contact
 *   POST /api/inquiry/rfq     → legacy alias for RFQ
 *
 * Email delivery uses Cloudflare's native send_email binding
 * (env.EMAIL.send). No third-party email provider.
 *
 * Business logic (validation + email templates) is isolated in
 * pure functions so it can be ported to a self-hosted runtime
 * later without touching request/response payload shapes.
 * ============================================================
 */

export interface Env {
  /** Cloudflare native send_email binding */
  EMAIL: {
    send(message: EmailMessage): Promise<unknown>;
  };
  /** Turnstile secret (set via `wrangler secret put TURNSTILE_SECRET`) */
  TURNSTILE_SECRET: string;
  /** Recipient inbox for all inquiry notifications */
  RECIPIENT_EMAIL: string;
  /** Comma-separated allowed CORS origins */
  ALLOWED_ORIGINS?: string;
  /** Reserved: future Service Binding transport (self-host migration) */
  INQUIRY_API?: Fetcher;
  /** Durable Object used by the first-party anonymous visitor monitor. */
  ANALYTICS: DurableObjectNamespace;
  /** Secret bearer token required to read monitor summaries. */
  MONITOR_ACCESS_TOKEN?: string;
}

export interface EmailMessage {
  from: string;
  to: string;
  subject: string;
  attachments?: ReferenceImage[];
  html?: string;
  text?: string;
  headers?: Record<string, string>;
}

/** Unified API response shape — kept fixed for frontend compatibility */
interface ApiResponse {
  success: boolean;
  message?: string;
}

/* ------------------------------------------------------------------
 * Business logic — pure, Cloudflare-runtime-independent.
 * Kept in one place so a self-hosted migration only swaps the
 * transport layer (the fetch handler) not these functions.
 * ------------------------------------------------------------------ */

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function notEmpty(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function validEmail(value: unknown): boolean {
  if (typeof value !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Shared HTML email shell */
function emailShell(bodyHtml: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Nixia Fabric Inquiry</title>
</head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:24px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:640px;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e4e7ec;">
          <tr>
            <td style="background:#16294d;padding:20px 28px;">
              <span style="color:#c4a035;font-size:14px;font-weight:700;letter-spacing:2px;">NIXIA FABRIC</span>
              <h2 style="color:#ffffff;margin:4px 0 0;font-size:18px;">New Inquiry Notification</h2>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;border-top:1px solid #e4e7ec;color:#8a9098;font-size:12px;">
              Sent via nixiafabric.com inquiry form &middot; Nixia Fabric Co.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/** Simple key/value table for email body */
function kvTable(rows: Array<[string, unknown]>): string {
  const body = rows
    .map(([label, value]) => {
      const val = escapeHtml(value);
      return `<tr>
        <td style="padding:8px 12px;background:#f7f8fa;color:#5d6470;font-size:13px;font-weight:600;width:180px;border:1px solid #e4e7ec;">${label}</td>
        <td style="padding:8px 12px;color:#1a1f36;font-size:13px;border:1px solid #e4e7ec;">${val}</td>
      </tr>`;
    })
    .join("\n");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:20px;">${body}</table>`;
}

/** Contact form email template */
export function buildContactEmail(payload: Record<string, unknown>): EmailMessage {
  const company = payload.company ? String(payload.company).trim() : "";
  const subject = payload.subject ? String(payload.subject).trim() : "";
  const rows: Array<[string, unknown]> = [
    ["Name", payload.name],
    ["Email", payload.email],
    ["Phone / WhatsApp", payload.phone || "(not provided)"],
    ["Company", company || "(not provided)"],
    ["Subject", subject || "(not provided)"],
    ["Product / SKU", payload.productSku || "(not provided)"],
    ["Estimated Quantity", payload.estimatedQuantity || "(not provided)"],
    ["UTM Source", payload.utmSource],
    ["UTM Medium", payload.utmMedium],
    ["UTM Campaign", payload.utmCampaign],
    ["UTM Content", payload.utmContent],
    ["UTM Term", payload.utmTerm],
    ["GCLID", payload.gclid],
    ["First Landing Page", payload.landingPage],
    ["Inquiry Page", payload.inquiryPage],
    ["Message", payload.message],
  ];
  return {
    from: "info@nixiafabric.com",
    to: "",
    subject: "New Contact Inquiry From NixiaFabric",
    html: emailShell(`
      <p style="margin:0 0 16px;color:#1a1f36;font-size:14px;">
        A new contact inquiry was submitted through the NixiaFabric website.
      </p>
      ${kvTable(rows)}
    `),
  };
}

/** RFQ form email template */
export function buildRfqEmail(payload: Record<string, unknown>): EmailMessage {
  const company = payload.company ? String(payload.company).trim() : "";
  const rows: Array<[string, unknown]> = [
    ["Name", payload.name],
    ["Email", payload.email],
    ["Phone / WhatsApp", payload.phone || "(not provided)"],
    ["Company", company || "(not provided)"],
    ["Inquiry Type", payload.inquiryType || "(not provided)"],
    ["Destination Country", payload.destinationCountry],
    ["Product SKU / Fabric Code", payload.productSku],
    ["Product name", payload.productName],
    ["Application / End Product", payload.application],
    ["Buyer Identity", payload.buyerIdentity],
    ["Estimated Quantity", payload.estimatedQuantity],
    ["Logo Artwork", payload.logoArtwork],
    ["Packaging", payload.packaging],
    ["Target Timeline", payload.targetTimeline],
    ["UTM Source", payload.utmSource],
    ["UTM Medium", payload.utmMedium],
    ["UTM Campaign", payload.utmCampaign],
    ["UTM Content", payload.utmContent],
    ["UTM Term", payload.utmTerm],
    ["GCLID", payload.gclid],
    ["First Landing Page", payload.landingPage],
    ["Inquiry Page", payload.inquiryPage],
    ["Message", payload.message],
  ];
  return {
    from: "info@nixiafabric.com",
    to: "",
    subject: "New RFQ Inquiry From NixiaFabric",
    html: emailShell(`
      <p style="margin:0 0 16px;color:#1a1f36;font-size:14px;">
        A new RFQ (Request for Quotation) was submitted through the NixiaFabric website.
      </p>
      ${kvTable(rows)}
    `),
  };
}

/* ------------------------------------------------------------------
 * Transport — Cloudflare runtime adapter.
 * This is the ONLY layer that talks to CF APIs (fetch, ctx, env.EMAIL).
 * Swapping to a self-hosted HTTP server only requires reimplementing
 * the handleRequest function below.
 * ------------------------------------------------------------------ */

function corsHeaders(origin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function isAllowedOrigin(origin: string | null, env: Env): string | null {
  if (!origin) return null;
  const allowed = (env.ALLOWED_ORIGINS ?? "https://nixiafabric.com")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  if (allowed.includes(origin)) return origin;
  return null;
}

/** Validate contact payload. Returns error string or null when valid. */
function validateContact(payload: Record<string, unknown>): string | null {
  if (!notEmpty(payload.name)) return "Name is required.";
  if (!notEmpty(payload.email)) return "Email is required.";
  if (!validEmail(payload.email)) return "A valid email address is required.";
  if (!notEmpty(payload.message)) return "Message is required.";
  return null;
}

/** Validate RFQ payload. Returns error string or null when valid. */
const sampleNames = new Map<string, string>(performanceProducts.map((p: { sku: string; title: string }) => [p.sku, p.title]));

function validateRfq(payload: Record<string, unknown>): string | null {
  if (!notEmpty(payload.name)) return "Name is required.";
  if (!notEmpty(payload.email)) return "Email is required.";
  if (!validEmail(payload.email)) return "A valid email address is required.";
  if (!notEmpty(payload.message)) return "Message is required.";
  // Older RFQ clients and general inquiries do not send a structured selection.
  const codes = payload.sampleSkus;
  if (codes !== undefined) {
    if (!Array.isArray(codes) || codes.length < 1 || codes.length > 3 ||
        new Set(codes).size !== codes.length || !codes.every(code => sampleNames.has(code)) ||
        codes.join(", ") !== payload.productSku) {
      return "Please review your selection and choose up to three current fabric codes.";
    }
    payload.productName = codes.map(code => sampleNames.get(code)).join("; ");
  }
  return null;
}

const CONTACT_ROUTES = new Set(["/api/contact", "/api/inquiry/contact"]);
const RFQ_ROUTES = new Set(["/api/rfq", "/api/inquiry/rfq"]);
const ANALYTICS_ROUTE = "/api/analytics";

function monitorExcluded(request: Request): boolean {
  return (request.headers.get("Cookie") || "").split(";").some(part =>
    part.trim() === "nixia_monitor_internal=1" || part.trim() === "nixia_ga_optout=true"
  );
}

async function handleAnalyticsRequest(request: Request, env: Env, origin: string | null): Promise<Response> {
  if (!env.ANALYTICS) return jsonBody(503, { success: false, message: "Analytics storage is not configured." }, origin);
  if (request.method !== "GET" && request.method !== "POST") {
    return jsonBody(405, { success: false, message: "Method not allowed." }, origin);
  }
  const review = request.method === "POST" && new URL(request.url).searchParams.get("action") === "review";
  if (request.method === "GET" || review) {
    const expected = env.MONITOR_ACCESS_TOKEN;
    const supplied = request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") ?? "";
    if (!expected || supplied.length !== expected.length || supplied !== expected) {
      return jsonBody(401, { success: false, message: "Monitor access is not authorized." }, origin);
    }
  }
  let body: string | undefined;
  if (request.method === "POST") {
    if (!origin || new URL(origin).hostname !== "nixiafabric.com") return jsonBody(403, { success: false, message: "Origin required." }, null);
    if (Number(request.headers.get("Content-Length")) > 8192) return jsonBody(413, { success: false }, origin);
    body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 8192) return jsonBody(413, { success: false }, origin);
    // Even a page loaded before opt-out can still POST. Never forward these events to storage.
    if (!review && monitorExcluded(request)) {
      return new Response(null, { status: 204, headers: { ...corsHeaders(origin), "Cache-Control": "no-store" } });
    }
  }
  const id = env.ANALYTICS.idFromName("nixia-global-monitor");
  const stub = env.ANALYTICS.get(id);
  const target = new URL(review ? "https://analytics.internal/review" : "https://analytics.internal/");
  target.searchParams.set("offset",new URL(request.url).searchParams.get("offset") || "0");
  target.searchParams.set("days", new URL(request.url).searchParams.get("days") || "7");
  const response = await stub.fetch(target.href, request.method === "POST"
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body }
    : { method: "GET" });
  const responseBody = response.status === 204 ? null : await response.text();
  const headers: Record<string, string> = { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
  if (origin) Object.assign(headers, corsHeaders(origin));
  return new Response(responseBody, { status: response.status, headers });
}

async function handleRequest(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  const origin = isAllowedOrigin(request.headers.get("Origin"), env);

  // Keep the primary dashboard private even if a future Pages deployment omits Functions.
  if (["nixiafabric.com", "www.nixiafabric.com"].includes(url.hostname) && /^\/monitor(?:\/|\.|$)/i.test(url.pathname)) {
    return protectMonitorPage({ request, env: { MONITOR_PAGE_PASSWORD: env.MONITOR_ACCESS_TOKEN }, next: () => fetch(request) });
  }

  // CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: origin ? corsHeaders(origin) : { "Access-Control-Allow-Origin": "null" },
    });
  }

  if (url.pathname === ANALYTICS_ROUTE) {
    if (!origin && request.headers.get("Origin")) {
      return jsonBody(403, { success: false, message: "Origin not allowed." }, null);
    }
    const response = await handleAnalyticsRequest(request, env, origin);
    if (request.method === "GET" && (response.ok || response.status === 401)) {
      // Confirm only this request's preference. Summary data still requires authentication.
      response.headers.set("X-Monitor-Excluded", monitorExcluded(request) ? "1" : "0");
      response.headers.set("Cache-Control", "no-store");
    }
    return response;
  }

  if (request.method !== "POST") {
    return json(405, { success: false, message: "Method not allowed." }, origin);
  }

  // Reject cross-origin requests from non-allowed origins
  if (!origin && request.headers.get("Origin")) {
    return json(403, { success: false, message: "Origin not allowed." }, null);
  }

  let payload: Record<string, unknown>;
  let attachments: ReferenceImage[] | undefined;
  const multipart = /^multipart\/form-data\s*;/i.test(request.headers.get("Content-Type") || "");
  try {
    if (multipart && RFQ_ROUTES.has(url.pathname)) {
      ({ payload, attachments } = await readProjectUpload(request));
    } else {
      payload = await request.json() as Record<string, unknown>;
    }
  } catch (error) {
    if (error instanceof UploadError) return json(error.status, { success: false, message: error.message }, origin);
    return json(400, { success: false, message: multipart ? "Invalid image upload." : "Invalid JSON payload." }, origin);
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return json(400, { success: false, message: "Invalid payload." }, origin);
  }

  // Honeypot check — bots fill the hidden "website" field, humans never see it.
  // Silently drop: respond with fake success so bots don't retry with a new strategy.
  if (typeof payload["website"] === "string" && payload["website"].trim().length > 0) {
    console.log("[inquiry-worker] honeypot triggered, dropped submission");
    return json(200, { success: true }, origin);
  }

  // Route dispatch
  let email: EmailMessage | null = null;
  let validationError: string | null = null;

  if (CONTACT_ROUTES.has(url.pathname)) {
    validationError = validateContact(payload);
    if (!validationError) email = buildContactEmail(payload);
  } else if (RFQ_ROUTES.has(url.pathname)) {
    if (!payload.company) payload.company = "";
    validationError = validateRfq(payload);
    if (!validationError) email = buildRfqEmail(payload);
  } else {
    return json(404, { success: false, message: "Route not found." }, origin);
  }

  if (validationError || !email) {
    return json(400, { success: false, message: validationError ?? "Invalid payload." }, origin);
  }

  // Finalize email recipient
  email.to = env.RECIPIENT_EMAIL || "info@nixiafabric.com";

  if (attachments) email.attachments = attachments;
  const successResponse = json(200, { success: true }, origin);

  const meta = origin === "https://nixiafabric.com" && !monitorExcluded(request)
    ? payload.monitor as Record<string,unknown> | undefined : undefined;
  const form = CONTACT_ROUTES.has(url.pathname) ? "contact" : meta?.form === "home" ? "home" : "rfq";
  const id = crypto.randomUUID();
  if (meta?.visitor_id && env.ANALYTICS && email.html) email.html = email.html.replace("</body>", "<p>Inquiry ID: " + id + "</p></body>");
  const record = (event: string) => reportInquiry(env.ANALYTICS, meta, id, event, form, payload.productSku);
  ctx.waitUntil(record("inquiry_accepted"));
  // Give image submissions an actionable error if the provider rejects the message.
  if (attachments) {
    const result = await sendEmailWithTimeout(env, email, 25_000).catch(() => "failed");
    if (result !== "ok") {
      const timeout = result === "timeout";
      ctx.waitUntil(record(timeout ? "mail_timeout" : "mail_failed"));
      return json(timeout ? 504 : 502, { success: false, message: timeout
        ? "We couldn’t confirm delivery. Contact info@nixiafabric.com before resending."
        : "We couldn’t send your images. Try smaller images or email info@nixiafabric.com." }, origin);
    }
    ctx.waitUntil(record("mail_sent"));
    return successResponse;
  }
  ctx.waitUntil(sendEmailWithTimeout(env, email, 10_000).then(
    result => record(result === "ok" ? "mail_sent" : "mail_timeout"),
    () => {
      console.error("[inquiry-worker] email send failed");
      return record("mail_failed");
    },
  ));

  return successResponse;
}

/**
 * Email transport abstraction with timeout guard.
 * Prevents the Worker from hanging if EMAIL.send never resolves.
 */
async function sendEmailWithTimeout(env: Env, email: EmailMessage, ms: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      env.EMAIL.send(email).then(() => "ok" as const),
      new Promise<"timeout">(resolve => { timer = setTimeout(() => resolve("timeout"), ms); }),
    ]);
    if (result === "timeout") console.error("[inquiry-worker] email send timed out");
    return result;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

function json(status: number, body: ApiResponse, origin: string | null): Response {
  return jsonBody(status, body, origin);
}

function jsonBody(status: number, body: unknown, origin: string | null): Response {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (origin) Object.assign(headers, corsHeaders(origin));
  return new Response(JSON.stringify(body), { status, headers });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      return await handleRequest(request, env, ctx);
    } catch (err) {
      console.error("[inquiry-worker] unhandled error:", err);
      return json(500, { success: false, message: "Internal server error. Please try again later." }, null);
    }
  },
};
