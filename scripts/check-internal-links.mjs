// Run after npm run build. Count distinct sitemap sources, excluding self-links.
import { readdirSync, readFileSync } from "node:fs";

const origin = "https://nixiafabric.com";
const paths = readdirSync("dist").filter(file => /^sitemap-\d+\.xml$/.test(file))
  .flatMap(file => [...readFileSync("dist/" + file, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname));
if (!paths.length) throw new Error("No sitemap pages found in dist/");

const inbound = new Map(paths.map(path => [path, new Set()]));
const failures = [];
const collectionCoverage = new Set();
for (const path of paths) {
  const html = readFileSync("dist" + path + "index.html", "utf8")
    .replace(/<!--.*?-->|<(script|style|template)\b[^>]*>.*?<\/\1>/gis, "");
  const links = new Set();
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref=["']([^"']+)["']/gi)) {
    const url = new URL(href, origin + path);
    if (url.origin !== origin) continue;
    const target = url.pathname.replace(/\/?$/, "/");
    if (target === path || !inbound.has(target)) continue;
    inbound.get(target).add(path);
    links.add(target);
  }

  const count = section => [...links].filter(link => link.startsWith("/" + section + "/") && link !== "/" + section + "/").length;
  if (/^\/(products|collections)\/[^/]+\/$/.test(path) && count("applications") < 2)
    failures.push(path + " needs two application guides");
  if (/^\/products\/[^/]+\/$/.test(path) && !count("collections"))
    failures.push(path + " needs a collection");
  if (/^\/applications\/[^/]+\/$/.test(path) || path === "/products/") {
    const both = ["iridescent-stretch-fabric", "metallic-spandex-fabric"]
      .every(slug => links.has("/collections/" + slug + "/"));
    if (!both) failures.push(path + " needs both collections");
    else collectionCoverage.add(path);
  }
}

for (const [path, sources] of inbound) {
  console.log(sources.size + "\t" + path + (collectionCoverage.has(path) ? "  [both collections]" : ""));
  if (path !== "/" && sources.size < 2) failures.push(path + " has " + sources.size + " inbound source(s)");
  if (/^\/applications\/[^/]+\/$/.test(path)) {
    for (const source of sources) {
      if (source.startsWith("/collections/") && !inbound.get(source).has(path))
        failures.push(path + " needs a link back to " + source);
    }
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
