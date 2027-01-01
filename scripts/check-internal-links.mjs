// Run after npm run build. Count distinct sitemap sources, excluding self-links.
import { parse } from "parse5";
import { readdirSync, readFileSync } from "node:fs";

const origin = "https://nixiafabric.com";
const paths = readdirSync("dist").filter(file => /^sitemap-\d+\.xml$/.test(file))
  .flatMap(file => [...readFileSync("dist/" + file, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname));
if (!paths.length) throw new Error("No sitemap pages found in dist/");

const inbound = new Map(paths.map(path => [path, new Set()]));
// Keep global navigation checks separate from editorial links inside <main>.
const mainInbound = new Map(paths.map(path => [path, new Set()]));
const ids = new Map(paths.map(path => [path, new Set()]));
const fragments = [];
const failures = [];
const collectionCoverage = new Set();
for (const path of paths) {
  const html = readFileSync("dist" + path + "index.html", "utf8");
  const links = new Set();
  function visit(node, inMain = false) {
    if (node.tagName === "main") inMain = true;
    const attr = key => node.attrs?.find(item => item.name === key)?.value;
    const id = attr("id");
    if (id) ids.get(path).add(id);
    const href = node.tagName === "a" && attr("href");
    if (href) {
      const url = new URL(href, origin + path);
      const target = url.pathname.replace(/\/?$/, "/");
      if (url.origin === origin && inbound.has(target)) {
        if (url.hash && !url.hash.startsWith("#:~:text=")) {
          fragments.push([path, target, decodeURIComponent(url.hash.slice(1).split(":~:")[0])]);
        }
        if (target !== path) {
          inbound.get(target).add(path);
          if (inMain) mainInbound.get(target).add(path);
          links.add(target);
        }
      }
    }
    node.childNodes?.forEach(child => visit(child, inMain));
  }
  visit(parse(html));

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

for (const [source, target, id] of fragments) {
  if (!ids.get(target).has(id)) failures.push(source + " missing target " + target + "#" + id);
}
const reportMain = process.argv.includes("--main");
for (const [path, sources] of inbound) {
  console.log((reportMain ? mainInbound.get(path).size : sources.size) + "\t" + path + (collectionCoverage.has(path) ? "  [both collections]" : ""));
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
