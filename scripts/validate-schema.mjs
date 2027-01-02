import fs from "node:fs";
import path from "node:path";
import { performanceProducts } from "../src/data/allProducts.js";
import { applicationTitles } from "../src/data/applicationClusters.js";
import { fabricCollections } from "../src/data/fabricCollections.js";

import { factory, showroom, legalName, brand, factoryAddress, showroomAddress } from "../src/data/companyLocations.js";
import { fabricVideoGuide } from "../src/data/fabricVideoGuide.js";

const errors = [];
const pages = new Map();
let blocks = 0;

function entities(value) {
  if (Array.isArray(value)) return value.flatMap(entities);
  if (!value || typeof value !== "object") return [];
  return [value, ...entities(value["@graph"])];
}

for (const file of fs.readdirSync("dist", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = fs.readFileSync(path.join("dist", file), "utf8");
  const nodes = [];
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (!/\stype\s*=\s*["']?application\/ld\+json(?=["'\s;]|$)/i.test(attrs)) continue;
    blocks++;
    try {
      nodes.push(...entities(JSON.parse(body)));
    } catch (error) {
      errors.push(file + ": invalid JSON-LD (" + error.message + ")");
    }
  }
  pages.set(file.split(path.sep).join("/"), nodes);
}

function requireOne(file, type) {
  const nodes = pages.get(file);
  if (!nodes) {
    errors.push("Missing dist/" + file);
    return;
  }
  const matches = nodes.filter(node => [node["@type"]].flat().includes(type));
  if (matches.length !== 1) {
    errors.push(file + ": expected one " + type + ", found " + matches.length);
    return;
  }
  return matches[0];
}

const apps = Object.keys(applicationTitles);
for (const [name, list, expected] of [
  ["products", performanceProducts, 65],
  ["applications", apps, 4],
  ["collections", fabricCollections, 2],
]) {
  if (list.length !== expected) errors.push(name + ": expected " + expected + " entries, found " + list.length);
}

const catalog = "dist/llms.txt";
const skus = fs.existsSync(catalog)
  ? new Set(fs.readFileSync(catalog, "utf8").split(/\r?\n/).map(line => line.split("|", 1)[0].trim()))
  : null;
if (!skus) errors.push("Missing " + catalog);
if (new Set(performanceProducts.map(item => item.sku)).size !== 65) errors.push("Expected 65 distinct SKUs");
const companyId = "https://nixiafabric.com/#organization";
for (const [file, nodes] of pages) {
  for (const org of nodes.filter(node => node["@type"] === "Organization")) {
    if (org["@id"] !== companyId || org.legalName !== legalName || org.brand?.["@id"] !== brand["@id"] ||
        JSON.stringify(org.location) !== JSON.stringify([factory, showroom]))
      errors.push(file + ": inconsistent company, brand or production/showroom addresses");
  }
}
for (const file of ["factory/index.html", "contact/index.html"]) {
  const main = fs.readFileSync("dist/" + file, "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || "";
  for (const value of [legalName, factoryAddress, showroomAddress])
    if (!main.includes(value)) errors.push(file + ": missing visible company information " + value);
}
for (const { slug, sku, video } of performanceProducts) {
  const file = "products/" + slug + "/index.html";
  const product = requireOne(file, "Product");
  if (product && (!sku?.trim() || product.sku !== sku)) {
    errors.push(file + ": missing or incorrect Product.sku, expected " + sku);
  }
  if (product?.brand?.["@id"] !== brand["@id"] || product?.manufacturer?.["@id"] !== companyId)
    errors.push(file + ": missing product brand or manufacturer link");
  if (video) {
    const guide = fabricVideoGuide[sku];
    const html = fs.readFileSync("dist/" + file, "utf8");
    const seconds = Number(video.duration.match(/^PT([\d.]+)S$/)?.[1]);
    if (!guide?.scenes.length || !fs.existsSync("dist" + video.src) ||
      guide.scenes.some(([time, label]) => !(time >= 0 && time < seconds) ||
        !html.includes(video.src + "#t=" + time + '"') || !html.includes(label)))
      errors.push(file + ": invalid fabric scene guide");
  }
  if (skus && !skus.has(sku)) errors.push(catalog + ": missing SKU " + sku);
}
requireOne("custom-fabric/index.html", "Service");
requireOne("custom-fabric/index.html", "FAQPage");
for (const slug of apps) requireOne("applications/" + slug + "/index.html", "FAQPage");
for (const { slug } of fabricCollections) requireOne("collections/" + slug + "/index.html", "FAQPage");

const org = requireOne("index.html", "Organization");
if (org) {
  // Pinterest may also be present. It cannot replace any of the four required profiles.
  for (const url of [
    "https://www.linkedin.com/company/nixia-fabric/",
    "https://www.youtube.com/channel/UC4QJQjpX5iBIM8AilP6Dq-Q",
    "https://www.facebook.com/people/Nixia-Textiles/61591112512342/",
    "https://www.instagram.com/ali20260603merry/",
  ]) {
    if (!Array.isArray(org.sameAs) || !org.sameAs.includes(url)) errors.push("index.html: missing sameAs " + url);
  }
  if (![org.contactPoint].flat().some(point => point?.["@type"] === "ContactPoint" && point.email && point.telephone)) {
    errors.push("index.html: missing Organization.contactPoint with email and telephone");
  }
}

if (errors.length) {
  console.error("Schema validation failed:\n" + errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Schema validation passed: " + pages.size + " HTML pages, " + blocks +
    " JSON-LD blocks, 65 products and SKUs in llms.txt, 7 FAQ pages and homepage Organization.");
}
