import type { APIRoute } from "astro";
import { performanceProducts } from "@data/allProducts";
import { surfaceEffect, productMoq } from "@data/fabricComparison";
import { applicationTitles } from "@data/applicationClusters";
import { collectionPath, fabricCollections } from "@data/fabricCollections";
import { blogArticles } from "@data/blogArticles";

const guideSlugs = [
  "how-to-choose-hot-stamping-spandex-fabric-for-dancewear-stage-costumes",
  "metallic-vs-iridescent-vs-holographic-fabric",
  "compare-foil-fabric-samples-from-different-suppliers",
  "how-to-test-foil-fabric-after-sewing-stretching",
  "what-to-include-in-a-custom-fabric-rfq",
];

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const link = (name: string, path: string) => `- [${name}](${url(path)})`;
  const lines = [
    "# Nixia Fabric",
    "",
    "> Wholesale foil fabrics with metallic, iridescent and holographic finishes for fashion, stage costumes and dancewear. Bases include stretch knits, chiffon, tulle and denim. Guangzhou, China. Since 2013.",
    "",
    "## Key pages",
    "",
    link("Home", "/"),
    link("Foil fabric guide by garment", "/resources/foil-fabric-guide/"),
    link("Compare three stock finishes", "/blog/metallic-vs-iridescent-vs-holographic-fabric/#finish-swatches"),
    link("Verify the factory and production reference", "/factory/#verify-supplier"),
    link("Product catalog", "/products/"),
    link("Custom Fabric Development", "/custom-fabric/"),
    ...Object.entries(applicationTitles).map(([slug, title]) => link(title, `/applications/${slug}/`)),
    ...fabricCollections.map(group => link(group.name, collectionPath(group))),
    link("Sample policy", "/sample-policy/"),
    link("Sample test checklist", "/resources/sample-test-checklist/"),
    link("Certifications", "/certifications/"),
    link("About Nixia Fabric – Guangzhou factory and Yiwu showroom", "/factory/"),
    link("Contact", "/contact/"),
    "",
    "## Buying decisions",
    "",
    link("Supplier facts and dispatch times", "/factory/#supplier-facts"),
    link("Guangzhou factory and Yiwu showroom", "/factory/#about"),
    link("Compare 160, 180 and 200 GSM stock swatches", "/collections/in-stock-4-way-stretch-fabric/#stock-weights"),
    link("Estimate fabric for 100 costumes with a partial final layout", "/applications/dancewear-fabric-supplier/#hundred-costumes"),
    link("Check quantities by color for a dance team", "/applications/dancewear-fabric-supplier/#dancewear-order"),
    link("Convert cheer uniform yardage to meters", "/applications/cheerleading-performance-costume-fabric/#cheer-yardage"),
    link("H2013120107 hand stretch video and swatch checks", "/collections/iridescent-stretch-fabric/#stretch-demo"),
    link("Check test report coverage by fabric and market", "/certifications/#report-checklist"),
    "",
    "## Buyer guides",
    "",
    ...guideSlugs.map(slug => {
      const guide = blogArticles.find(article => article.slug === slug);
      if (!guide) throw new Error(`Missing llms.txt guide: ${slug}`);
      return link(guide.title, `/blog/${guide.slug}/`);
    }),
    "",
    "## Products",
    "",
    "SKU | Name | URL | Width | Weight | Stretch | MOQ | Stock status | Surface effect",
    "--- | --- | --- | --- | --- | --- | --- | --- | ---",
    ...performanceProducts.map(item => {
      const stretch = item.specTable.find(row => ["Stretch", "Elasticity"].includes(row.label))?.value;
      const fields = [item.sku, item.title, url(`/products/${item.slug}/`), item.specs.width,
        item.specs.weight, stretch, productMoq(item), item.stockStatus, surfaceEffect(item)];
      if (fields.some(value => !value || /[|\r\n]/.test(value))) throw new Error(`Invalid llms.txt row: ${item.sku}`);
      return fields.join(" | ");
    }),
    "",
    "## Ordering and samples",
    "",
    "- Minimum order is 50m for in-stock styles and 200m for made-to-order or custom styles.",
    "- Standard color cards and small swatches are free for all fabrics, including made-to-order styles. Stock swatches take 1–3 working days to prepare.",
    "- Only custom samples (such as changes to the color or base fabric) carry a fee. They take 3–5 calendar days after details are confirmed.",
    "- Buyers pay international shipping. Transit time is separate.",
    "- We reply by email within 24 hours.",
    "- Stock dispatch takes 3–5 days after order and stock confirmation. Made-to-order production takes 7–15 days. Transit is separate.",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
