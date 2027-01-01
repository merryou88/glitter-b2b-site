// Run after a build. Structural checks supplement the editorial review.
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { parse } from "parse5";

const pages = readdirSync("dist/blog", { withFileTypes: true }).filter(entry => entry.isDirectory());
const seen = new Map();
const norm = value => value.replace(/\s+/g, " ").trim();
const text = node => node.value ?? (node.childNodes ?? []).map(text).join("");
const attr = (node, key) => node.attrs?.find(a => a.name === key)?.value;
const hasClass = (node, key) => attr(node, "class")?.split(/\s+/).includes(key);
let questions = 0;
assert(pages.length, "No built guides");
for (const { name } of pages) {
  const doc = parse(readFileSync("dist/blog/" + name + "/index.html", "utf8"));
  const nodes = [];
  function visit(node) {
    if (node.tagName) nodes.push(node);
    node.childNodes?.forEach(visit);
  }
  visit(doc);
  const byClass = key => nodes.filter(n => hasClass(n, key));
  const field = key => norm(text(byClass(key)[0] ?? {}));
  const headings = nodes.filter(n => n.tagName === "h1");
  assert.equal(headings.length, 1, name);
  const fields = {
    h1: norm(text(headings[0])),
    title: norm(text(nodes.find(n => n.tagName === "title" && n.namespaceURI.includes("xhtml")) ?? {})),
    description: norm(attr(nodes.find(n => n.tagName === "meta" && attr(n,"name") === "description") ?? {}, "content") || ""),
    intro: field("article-hero__intro"),
    aside: field("article-aside__block--cta"),
    closing: field("article-final-cta"),
    body: byClass("article-section").map(n => norm(text(n))).join(" "),
  };
  for (const [key, value] of Object.entries(fields)) {
    assert(value, name + " missing " + key);
    assert(!/\?\.|\\n|\[object Object\]|\uFFFD|next sampling or quotation step for |share your application, selected fabric references/i.test(value), name + " check " + key);
    const id = key + "|" + value.toLowerCase();
    assert(!seen.has(id), name + " duplicates " + key + " of " + seen.get(id));
    seen.set(id, name);
  }
  const schemas = nodes.filter(n => attr(n, "type") === "application/ld+json").flatMap(n => JSON.parse(text(n)));
  const faq = schemas.find(s => s["@type"] === "FAQPage");
  const visible = byClass("article-faq")[0];
  assert(visible && faq?.mainEntity?.length, name + " missing FAQ");
  const rows = [];
  function readFaq(n) {
    if (n.tagName === "details") {
      const part = tag => norm(text(n.childNodes.find(c => c.tagName === tag) ?? {}));
      rows.push([part("summary"),part("p")]);
    } else n.childNodes?.forEach(readFaq);
  }
  readFaq(visible);
  assert.deepEqual(rows, faq.mainEntity.map(q => [norm(q.name),norm(q.acceptedAnswer.text)]), name + " FAQ mismatch");
  questions += rows.length;
}
console.log(pages.length + " guides checked, " + questions + " FAQ pairs match rendered text.");
