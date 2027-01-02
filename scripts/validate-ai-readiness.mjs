import { readFileSync, readdirSync } from "node:fs";
import { parse } from "parse5";
import { performanceProducts } from "../src/data/allProducts.js";
import { productMoq } from "../src/data/fabricComparison.js";
import { applicationTitles } from "../src/data/applicationClusters.js";
import { fabricCollections, collectionPath } from "../src/data/fabricCollections.js";

const errors = [];
// Check that buying questions still lead to the relevant rendered content.
const questions = readFileSync("scripts/buyer-questions.tsv", "utf8").trim().split(/\r?\n/).slice(1)
  .map(row => row.split("\t"));
if (questions.length < 50 || new Set(questions.map(row => row[1])).size !== questions.length)
  errors.push("Expected at least 50 distinct buyer questions");
const site = "https://nixiafabric.com";
const brand = "Nixia Fabric";
const phone = "8613616899303";
const checklist = "/resources/sample-test-checklist/";
const counts = { html: 0, answers: 0, tables: 0, dates: 0, products: 0, articles: 0, phones: 0 };
const requiredColumns = ["sku", "effect", "base fabric", "width", "gsm", "stretch", "moq", "stock status"];
const prohibited = [
  /\b(over|more than)\s+15\s+years\b/i, /\b15\+\s*years\b/i,
  /\b(established|founded)\s+in\s+(?!2013)\d{4}\b/i, /\bsince\s+(?!2013)\d{4}\b/i,
  /\b(OEKO[- ]?TEX|ISO\s?9001|ISO\s?14001|GOTS|GRS|bluesign|BSCI|FDA)\b/i,
  /\b(SGS|REACH)\s+(certified|approved)\b/i, /\bcertified\s+by\s+(SGS|REACH|OEKO)\b/i,
];
const commercialOnly = [
  /\$\s?\d/i, /\bUSD\s?\d/i, /\b\d+(\.\d+)?\s*(usd|dollars?)\b/i,
  /\b(lowest|cheapest|best)\s+(price|supplier|factory)\b/i, /\bNo\.?\s?1\b/i,
  /\b24\/7\b/i, /\bfree\s+(worldwide\s+)?shipping\b/i, /\bmoney[- ]back\b/i,
];
const commercial = /^\/(?:(?:products|applications|collections)(?:\/[^/]+)?\/|(?:about|factory|certifications|custom-fabric|sample-policy)\/)?$/;

// Read the public application records without executing Astro frontmatter.
const source = readFileSync("src/pages/applications/[slug].astro", "utf8");
const dates = new Map();
for (const slug of Object.keys(applicationTitles)) {
  const record = source.match(new RegExp('^    slug: "' + slug + '",([\\s\\S]*?)^  },', "m"));
  dates.set("/applications/" + slug + "/", record?.[1].match(/updatedDate:\s*"([^"]+)"/)?.[1]);
}
for (const group of fabricCollections) dates.set(collectionPath(group), group.updatedDate);
const answers = new Set([...dates.keys(), checklist]);
const productRoutes = new Map(performanceProducts.map(p => ["/products/" + p.slug + "/", p]));
for (const route of productRoutes.keys()) answers.add(route);

function checkProductAnswer(product, answer, fail) {
  const { sku, specs, applications, inStock } = product;
  const fibers = specs.baseMaterial.match(/\d+% [a-z]+(?: face)?/gi) ?? [];
  const required = [brand, sku, "MOQ", ...fibers];
  if (specs.weight !== "To be confirmed") required.push(specs.weight);
  else required.push("confirm", "weight");
  if (!specs.baseMaterial.includes("%")) required.push("confirm", "fiber content");
  const width = specs.width.replace(/("| in)$/, " inches");
  const normalized = answer.toLowerCase().replace(/-inch\b/g, " inches").replace(/(\d)m\b/g, "$1 meters");
  required.push(width, "standard color cards and small swatches are free", "only custom samples");
  if (inStock) {
    required.push("50 meters", "stock");
    if (normalized.includes("200 meters")) fail("Stock answer must use only the stock MOQ");
  }
  else {
    required.push("made-to-order", "200 meters");
    if (normalized.includes("50 meters") || normalized.includes("stock")) fail("Unexpected stock terms");
  }
  if (productMoq(product) !== (inStock ? "50m" : "200m")) fail("Review MOQ against the product answer");
  for (const fact of required) if (!normalized.includes(fact.toLowerCase())) fail("Missing product fact " + fact);
  if (!applications.some(use => normalized.includes(use.toLowerCase()))) fail("Missing product application");
}

const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const normalize = text => text.replace(/\s+/g, " ").trim();
function text(node) {
  if (node.nodeName === "#text") return node.value;
  if (["script", "style", "#comment"].includes(node.nodeName)) return "";
  return (node.childNodes ?? []).map(text).join(" ");
}
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
function* objects(value) {
  if (!value || typeof value !== "object") return;
  if (!Array.isArray(value)) yield value;
  for (const child of Object.values(value)) yield* objects(child);
}

function checkSchema(nodes, route, fail) {
  const entities = [];
  const roots = [];
  for (const script of nodes.filter(n => n.tagName === "script" && /^application\/ld\+json\b/i.test(attr(n, "type")))) {
    try {
      const data = JSON.parse(script.childNodes.map(n => n.value).join(""));
      entities.push(...objects(data));
      for (const item of [data].flat()) roots.push(...(item?.["@graph"] ?? [item]));
    } catch (error) {
      fail("Invalid JSON-LD: " + error.message);
    }
  }
  const hasType = (node, type) => [node?.["@type"]].flat().includes(type);
  function one(type) {
    const matches = roots.filter(n => hasType(n, type));
    if (matches.length !== 1) fail("Expected one " + type + ", found " + matches.length);
    return matches[0];
  }
  for (const entity of entities) {
    for (const key of Object.keys(entity)) {
      if (/^(aggregateRating|reviewCount|ratingValue|offers)$/i.test(key)) fail("Forbidden JSON-LD property " + key);
    }
    if (hasType(entity, "Product")) {
      counts.products++;
      if (entity.brand?.name !== brand) fail("Invalid Product.brand.name");
      if ("dateModified" in entity) fail("Unexpected Product.dateModified");
    }
    if (hasType(entity, "Article")) {
      counts.articles++;
      for (const key of ["author", "publisher"]) {
        if (entity[key]?.name !== brand) fail("Invalid Article." + key + ".name");
      }
    }
  }
  if (route === "/") {
    const org = one("Organization");
    if (org?.name !== brand || org?.legalName !== "Guangzhou Jiahong Fabric Co., Ltd." || String(org?.foundingDate) !== "2013")
      fail("Invalid Organization name, legalName or foundingDate");
    const address = Object.values(org?.address ?? {}).join(" ");
    if (!address.includes("No. 63 Chuangqi Road") || !address.includes("Panyu District")) fail("Invalid Organization.address");
    if (![org?.contactPoint].flat().some(p => p?.email === "info@nixiafabric.com" && String(p.telephone).replace(/\D/g, "") === phone))
      fail("Invalid Organization.contactPoint");
  }
  if (dates.has(route)) {
    const expected = dates.get(route);
    const actual = one("CollectionPage")?.dateModified;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(expected) || actual !== expected)
      fail("CollectionPage.dateModified must match updatedDate (" + expected + ")");
    else counts.dates++;
  }
  if (route === checklist) {
    one("BreadcrumbList");
    if (one("WebPage")?.url !== site + checklist) fail("Incorrect checklist WebPage URL");
    for (const type of ["FAQPage", "HowTo", "Product"]) {
      if (entities.some(n => hasType(n, type))) fail("Unexpected " + type);
    }
  }
}

const seen = new Set();
for (const file of readdirSync("dist", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  counts.html++;
  const route = "/" + file.replaceAll("\\", "/").replace(/(^|\/)index\.html$/, "$1");
  seen.add(route);
  const fail = message => errors.push("dist/" + file + ": " + message);
  const html = readFileSync("dist/" + file, "utf8");
  const doc = parse(html);
  const nodes = [...elements(doc)];
  for (const [, question, target, terms] of questions) {
    const [path, id] = target.split("#");
    if (path !== route) continue;
    const section = nodes.find(n => id ? attr(n, "id") === id : n.tagName === "main");
    const body = section ? normalize(text(section)).toLowerCase() : "";
    for (const term of terms.split(",")) {
      if (!term || !body.includes(term.toLowerCase())) fail(question + " Missing " + term + " at " + target);
    }
  }
  const labels = nodes.flatMap(n => n.attrs.filter(a =>
    ["alt", "title", "aria-label", "placeholder"].includes(a.name) ||
    (n.tagName === "meta" && a.name === "content")).map(a => a.value));
  const visible = [normalize(text(doc)), ...labels].join("\n");
  const rules = commercial.test(route) ? [...prohibited, ...commercialOnly] : prohibited;
  for (const pattern of rules) {
    const match = visible.match(pattern);
    if (match) fail("Prohibited wording: " + match[0]);
  }
  // Numeric IDs such as the site's 14-digit Facebook profile are not phone numbers.
  for (const [number] of html.matchAll(/(?<!\d)(?:\+?86[\s-]?)?1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}(?!\d)/g)) {
    counts.phones++;
    if (number.replace(/\D/g, "") !== phone) fail("Unexpected telephone number");
  }

  if (/^\/products\/[^/]+\/$/.test(route) && nodes.filter(n => attr(n,"id") === "fabric-checks").length !== 1)
    fail("Expected one fabric checks section");
  if (route === "/factory/" && !nodes.some(n => attr(n,"id") === "supplier-facts"))
    fail("Missing supplier facts");
  const direct = nodes.filter(n => attr(n, "data-answer") === "direct");
  if (answers.has(route)) {
    if (direct.length !== 1) fail("Expected one direct answer, found " + direct.length);
    else {
      counts.answers++;
      if (productRoutes.has(route)) {
        checkProductAnswer(productRoutes.get(route), normalize(text(direct[0])), fail);
        const overview = nodes.find(n => attr(n, "id") === "fabric-overview");
        const descriptions = overview && [...elements(overview)].filter(n =>
          n.tagName === "p" && !attr(n.parentNode, "class")?.split(/\s+/).includes("detail-pricing"));
        if (descriptions?.length !== 1 || descriptions[0] !== direct[0])
          fail("Expected the direct answer to be the only product overview description");
      }
      const words = normalize(text(direct[0])).split(/\s+/).filter(Boolean).length;
      if (words < 40 || words > 60) fail("Direct answer has " + words + " words, expected 40–60");
      const index = nodes.indexOf(direct[0]);
      const h1 = nodes.findIndex(n => n.tagName === "h1");
      if (h1 < 0 || index <= h1 || index >= nodes.findIndex(n => n.tagName === "h2"))
        fail("Direct answer must follow H1 and precede the first H2");
    }
  } else if (direct.length && route.startsWith("/products/")) fail("Unexpected product direct answer");

  const tables = nodes.filter(n => n.tagName === "table" &&
    (dates.has(route) || attr(n, "class")?.split(/\s+/).includes("fabric-comparison")));
  if (dates.has(route) && !tables.length) fail("Missing comparison table");
  for (const [index, table] of tables.entries()) {
    counts.tables++;
    const headers = [...elements(table)].filter(n => n.tagName === "th" && attr(n, "scope") === "col")
      .map(n => normalize(text(n)).toLowerCase());
    const missing = requiredColumns.filter(label => !headers.includes(label));
    if (missing.length) fail("Table " + (index + 1) + " missing column(s): " + missing.join(", "));
  }
  checkSchema(nodes, route, fail);
}
for (const route of ["/", ...answers]) {
  if (!seen.has(route)) errors.push("Missing dist" + route + "index.html");
}

let llms = "";
try {
  llms = readFileSync("dist/llms.txt", "utf8");
} catch (error) {
  errors.push(error.message);
}
if (!llms.includes("Since 2013")) errors.push("dist/llms.txt: missing Since 2013");
const skus = new Set(llms.split(/\r?\n/).filter(line => line.includes("|")).map(line => line.split("|")[0].trim()));
for (const { sku } of performanceProducts) {
  if (!skus.has(sku)) errors.push("dist/llms.txt: missing SKU " + sku);
}
for (const route of [...dates.keys(), checklist]) {
  if (!llms.includes("(" + site + route + ")")) errors.push("dist/llms.txt: missing " + route);
}
for (const [, question, target] of questions) {
  if (!seen.has(target.split("#")[0])) errors.push(question + " Missing target " + target);
}
if (errors.length) {
  console.error("AI readiness validation failed:\n" + errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("AI readiness passed: " + counts.html + " HTML pages, " + counts.answers + " direct answers, " +
    counts.tables + " comparison tables, " + counts.dates + " collection dates, " + counts.products +
    " products, " + counts.articles + " articles, " + counts.phones + " phone references, " +
    performanceProducts.length + " SKUs in llms.txt, " + questions.length + " buyer questions checked.");
}
