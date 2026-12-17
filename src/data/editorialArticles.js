import fs from "node:fs";
import path from "node:path";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { performanceProducts } from "./allProducts";

const contentDirectory = path.resolve(process.cwd(), "src/content/blog");
const markdown = await createMarkdownProcessor({ gfm: true });

const articleSettings = {
  "01-purple-foil-color-matching.md": {
    category: "Sourcing Guide",
    tags: ["Purple Foil Fabric", "Dancewear Sourcing", "Color Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Purple Foil Color Matching | Nixia Fabric",
    metaDesc: "Plan purple foil approvals with labeled cuttings, lighting references and repeatable color notes for dancewear orders.",
  },
  "02-holographic-clothing-panel-scale.md": {
    category: "Fabric Selection",
    tags: ["Holographic Fabric", "Clothing Panels", "Pattern Placement"],
    application: "holographic-fabric-wholesale",
    metaTitle: "Holographic Fabric Panel Planning | Nixia Fabric",
    metaDesc: "Check holographic repeats against real garment panels, seams and artwork before approving fabric for clothing production.",
  },
  "03-cheer-uniform-stripe-placement.md": {
    category: "Applications",
    tags: ["Cheerleading Fabric", "Uniform Design", "Stripe Placement"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Cheer Uniform Stripe Placement | Nixia Fabric",
    metaDesc: "Plan foil stripe alignment across cheer uniform sizes, logos and seams with a clear sample approval process.",
  },
  "04-stage-skirt-drape.md": {
    category: "Applications",
    tags: ["Stage Costume Fabric", "Skirt Drape", "Performance Wear"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Foil Fabric for Stage Skirts | Nixia Fabric",
    metaDesc: "Compare foil knits for stage skirts with a repeatable movement sample that checks folds, turns and how the skirt settles.",
  },
  "05-dancewear-lining-opacity.md": {
    category: "Applications",
    tags: ["Dancewear Fabric", "Bodysuit Lining", "Opacity Review"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Dancewear Bodysuit Lining Guide | Nixia Fabric",
    metaDesc: "Assess lining coverage for foil dance bodysuits with a three-panel fitting under realistic light and movement.",
  },
  "06-compare-fabric-quotes.md": {
    category: "Sourcing Guide",
    tags: ["Wholesale Fabric", "Quote Comparison", "Cost per Garment"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Compare Fabric Quotes by Usable Cost | Nixia Fabric",
    metaDesc: "Compare wholesale fabric offers by total order cost and usable costume sets, not price per meter alone.",
    faqs: [{
      question: "How should I compare quotes when order quantities differ?",
      answer: "Compare the same delivery scope and divide each comparable order total by the complete sets you expect to use. Confirm surplus, split-order and reservation terms before counting unused fabric as value.",
    }],
  },
  "07-gradient-foil-placement.md": {
    category: "Fabric Selection",
    tags: ["Gradient Foil Fabric", "Panel Placement", "Custom Fabric"],
    application: "custom-foil-fabric-development",
    metaTitle: "Gradient Foil Panel Placement | Nixia Fabric",
    metaDesc: "Specify where a foil gradient should fall on costume panels using clear landmarks, dimensions and size rules.",
  },
  "08-dancewear-fabric-reorder.md": {
    category: "Sourcing Guide",
    tags: ["Dancewear Fabric", "Repeat Orders", "Lot Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Dancewear Fabric Reorder Checklist | Nixia Fabric",
    metaDesc: "Review a replacement fabric lot against retained dancewear cuttings, appearance and use before approving a reorder.",
  },
  "09-foil-fabric-colorfastness.md": {
    category: "Compliance Guide",
    tags: ["Foil Fabric Testing", "Colorfastness", "Quality Review"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Foil Fabric Colorfastness Review | Nixia Fabric",
    metaDesc: "Trace marks on white uniform panels with controlled comparisons, then define whether formal colorfastness testing is needed.",
  },
  "10-foil-fabric-care-trial.md": {
    category: "Compliance Guide",
    tags: ["Foil Fabric Care", "Stage Costumes", "Sample Trial"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Foil Stage Costume Care Trial | Nixia Fabric",
    metaDesc: "Evaluate a proposed foil costume care routine against garment appearance and the wardrobe team's actual turnaround time.",
  },
  "11-fabric-usable-width-marker-yield.md": {
    category: "Sourcing Guide",
    tags: ["Fabric Usable Width", "Marker Yield", "Cost per Garment"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Usable Fabric Width & Marker Yield | Nixia",
    metaDesc: "Compare listed and usable fabric width with a production marker before estimating dancewear yield or cost per garment.",
  },
  "12-directional-foil-pattern-cutting.md": {
    category: "Fabric Selection",
    tags: ["Directional Fabric", "Foil Pattern Layout", "Cutting Plan"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Directional Foil Cutting Plan | Nixia Fabric",
    metaDesc: "Plan one-way foil and motif direction across garment panels, sizes and marker layouts before bulk fabric approval.",
  },
  "13-match-fabric-to-costume-panels.md": {
    category: "Applications",
    tags: ["Costume Panels", "Fabric Selection", "Performance Wear"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Match Fabric to Costume Panels | Nixia",
    metaDesc: "Map stretch, opacity, shine and structure requirements by costume panel before choosing a wholesale performance fabric.",
  },
  "14-overlay-vs-fitted-costume-fabric.md": {
    category: "Applications",
    tags: ["Stage Costume Fabric", "Overlay Fabric", "Fitted Panels"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Stage Costume Overlay vs Fitted Fabric",
    metaDesc: "Compare stage costume overlay and fitted-panel requirements through drape, stretch, seams and sewn sample review.",
  },
  "15-fabric-moq-stock-custom-order-planning.md": {
    category: "Sourcing Guide",
    tags: ["Fabric MOQ", "Stock vs Custom", "Order Planning"],
    application: "custom-foil-fabric-development",
    metaTitle: "Fabric MOQ Stock vs Custom | Nixia Fabric",
    metaDesc: "Plan wholesale fabric quantities around listed stock and custom routes, color allocation, samples and written confirmation.",
  },
  "16-landed-cost-fabric-quote-comparison.md": {
    category: "Sourcing Guide",
    tags: ["Fabric Landed Cost", "Quote Comparison", "Freight Scope"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Compare Fabric Quotes by Landed Cost | Nixia",
    metaDesc: "Compare fabric quotations using matching quantity, freight scope, charges and usable output with responsibilities documented.",
  },
  "17-fabric-purchase-order-spec-revision-control.md": {
    category: "Sourcing Guide",
    tags: ["Fabric Purchase Order", "Specification Control", "Revision Management"],
    application: "custom-foil-fabric-development",
    metaTitle: "Fabric Purchase Order Revision Control",
    metaDesc: "Keep fabric purchase orders aligned with the approved sample, specification revision, color reference and inspection plan.",
  },
  "18-incoming-fabric-roll-inspection-before-cutting.md": {
    category: "Quality Guide",
    tags: ["Incoming Fabric Inspection", "Roll Inspection", "Before Cutting"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Incoming Fabric Roll Inspection | Nixia",
    metaDesc: "Set a practical incoming roll check for labels, usable width, visible defects, shade and hold decisions before cutting.",
  },
  "19-fabric-shade-continuity-roll-lots.md": {
    category: "Quality Guide",
    tags: ["Fabric Shade Continuity", "Roll Lots", "Color Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Shade Continuity Across Fabric Rolls | Nixia",
    metaDesc: "Compare fabric rolls under controlled light, map shade groups and agree a hold or release decision before garment cutting.",
  },
  "20-fabric-compliance-document-scope.md": {
    category: "Compliance Guide",
    tags: ["Fabric Compliance Documents", "Report Scope", "Order Verification"],
    application: "custom-foil-fabric-development",
    metaTitle: "Fabric Compliance Document Scope",
    metaDesc: "Match a fabric test report or certificate to the named material, supplier, process, requirement and purchase batch.",
  },
};

const stripMarkdown = (value) => value
  .replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1")
  .replace(/[*_`#>|]/g, "")
  .replace(/\s+/g, " ")
  .trim();

const makeArticle = async (filename) => {
  const raw = fs.readFileSync(path.join(contentDirectory, filename), "utf8").trim();
  const title = raw.match(/^#\s+(.+)$/m)?.[1];
  if (!title) throw new Error(`Missing article title in ${filename}`);

  const slug = filename.replace(/^\d+-/, "").replace(/\.md$/, "");
  const settings = articleSettings[filename];
  if (!settings) throw new Error(`Missing article settings for ${filename}`);
  const blocks = raw.split(/(?=^##\s)/m).filter((block) => block.startsWith("## "));
  const sections = await Promise.all(blocks.map(async (block) => {
    const heading = block.match(/^##\s+(.+)$/m)?.[1];
    const body = block.replace(/^##\s+.+\n?/, "").trim();
    const rendered = await markdown.render(body);
    return { heading, bodyHtml: rendered.code };
  }));
  const intro = stripMarkdown(raw.split(/\n\s*\n/).find((block) => !block.startsWith("#")) ?? "");
  const productSlugs = [...raw.matchAll(/https:\/\/nixiafabric\.com\/products\/([^/]+)\//g)]
    .map((match) => match[1]);
  const focusProducts = [...new Set(productSlugs)].filter((slug) =>
    performanceProducts.some((product) => product.slug === slug),
  );
  if (focusProducts.length < 2) throw new Error(`Expected two real product links in ${filename}`);

  const imageProduct = performanceProducts.find((product) => product.slug === focusProducts[0]);
  const faqMatches = [...raw.matchAll(/^\*\*([^*?]+\?)\*\*\s*(.+)$/gm)];
  const excerpt = intro.length > 220 ? `${intro.slice(0, 217).replace(/\s+\S*$/, "")}...` : intro;

  return {
    title,
    slug,
    date: "2026-12-17",
    readTime: `${Math.max(2, Math.ceil(raw.split(/\s+/).length / 220))} min read`,
    tags: settings.tags,
    category: settings.category,
    image: imageProduct.mainImageUrl,
    imageWebp: imageProduct.mainImageWebp || imageProduct.mainImageUrl,
    imageAlt: imageProduct.mainImageAlt,
    excerpt,
    metaTitle: settings.metaTitle,
    metaDesc: settings.metaDesc,
    focusProducts,
    quoteAngle: `Share your application, selected fabric references, quantity, destination and approval requirements for ${title.toLowerCase()}.`,
    intro,
    takeaways: sections.slice(0, 4).map(({ heading }) => heading),
    sections,
    decisionChecklist: sections.map(({ heading }) => heading),
    faqs: faqMatches.length
      ? faqMatches.map(([, question, answer]) => ({ question, answer: stripMarkdown(answer) }))
      : (settings.faqs ?? []),
    ctaHeading: "Need help shortlisting a fabric for your project?",
    ctaText: `Send the garment details, target effect, quantity and delivery timing. The team can review the request and confirm the next sampling or quotation step for ${title.toLowerCase()}.`,
    primaryApplication: settings.application,
  };
};

const filenames = Object.keys(articleSettings);
export const editorialArticles = await Promise.all(filenames.map(makeArticle));
