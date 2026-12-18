import fs from "node:fs";
import path from "node:path";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { performanceProducts } from "./allProducts";

const contentDirectory = path.resolve(process.cwd(), "src/content/blog");
const markdown = await createMarkdownProcessor({ gfm: true });

const articleSettings = {
  "31-foil-fabric-spec-sheet.md": {
    category: "Fabric Selection",
    tags: ["Foil Fabric Specification Sheet", "Fabric Specs"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Foil Fabric Specification Sheet | Nixia Fabric",
    metaDesc: "Read a foil fabric spec sheet by separating composition, width, weight, stretch and order route, then verify each field against the offered sample.",
    date: "2026-12-18",
  },
  "32-stretch-direction-across-roll.md": {
    category: "Fabric Selection",
    tags: ["Stretch Direction in Fabric", "Crosswise Lengthwise Stretch"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Stretch Direction Across the Roll | Nixia Fabric",
    metaDesc: "Mark lengthwise and crosswise directions on a foil knit sample and record the buyer’s test conditions before choosing a garment pattern orientation.",
    date: "2026-12-18",
  },
  "33-dancewear-sleeve-armhole-fit.md": {
    category: "Applications",
    tags: ["Dancewear Sleeve Fit", "Armhole Mobility Sample"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Dancewear Sleeve Fit at the Armhole | Nixia Fabric",
    metaDesc: "Check a stretch costume sleeve with the real armhole, seam and movement sequence before approving a foil fabric for a full size run.",
    date: "2026-12-18",
  },
  "34-joining-different-stretch-fabrics-costume.md": {
    category: "Applications",
    tags: ["Joining Stretch Costume Fabrics", "Mixed Fabric Seam Sample"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Join Stretch Fabrics at Costume Seam | Nixia Fabric",
    metaDesc: "Review a seam between two stretch fabrics in the intended direction and movement before combining contrasting foil panels in a costume.",
    date: "2026-12-18",
  },
  "35-pleated-skirt-waistband-attachment.md": {
    category: "Applications",
    tags: ["Pleated Foil Skirt Waistband", "Costume Waist Seam Sample"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Pleated Foil Skirt Waistband Sample | Nixia Fabric",
    metaDesc: "Check a pleated foil skirt at the waistband using the finished circumference, gathered bulk, lining and movement sequence before approving the seam.",
    date: "2026-12-18",
  },
  "36-reserve-stock-color-fabric-order.md": {
    category: "Sourcing Guide",
    tags: ["Reserve Stock Fabric Color", "Fabric Availability Confirmation"],
    application: "custom-foil-fabric-development",
    metaTitle: "Confirm Stock Color Before Bulk Order | Nixia Fabric",
    metaDesc: "Confirm the exact product, color, quantity and reservation terms in writing before planning a production run around listed stock availability.",
    date: "2026-12-18",
  },
  "37-multi-color-costume-colorway-approval.md": {
    category: "Sourcing Guide",
    tags: ["Multi-Color Costume Fabric Approval", "Colorway Sample Set"],
    application: "custom-foil-fabric-development",
    metaTitle: "Multi-Color Costume Sample Approval | Nixia Fabric",
    metaDesc: "Label and approve each fabric color by costume part so the sample room can reproduce a multi-color design and purchasing can tie each approval to the order.",
    date: "2026-12-18",
  },
  "38-relax-stretch-knit-before-spreading.md": {
    category: "Compliance Guide",
    tags: ["Relax Stretch Knit Before Cutting", "Fabric Spreading Preparation"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Relax Stretch Knit Before Cutting | Nixia Fabric",
    metaDesc: "Compare a stretch knit sample after the actual receiving and spreading conditions rather than assuming one relaxation time fits every fabric and mill.",
    date: "2026-12-18",
  },
  "39-map-fabric-defects-to-marker.md": {
    category: "Compliance Guide",
    tags: ["Fabric Defect Map for Cutting", "Marker Defect Mapping"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Map Fabric Defects to Marker | Nixia Fabric",
    metaDesc: "Record defect location against roll length and width, then check whether the approved marker can avoid or allocate affected fabric before bulk cutting.",
    date: "2026-12-18",
  },
  "40-first-cut-panel-bulk-release.md": {
    category: "Compliance Guide",
    tags: ["First Cut Panel Approval", "Bulk Cutting Release"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Approve the First Bulk Cut Panel | Nixia Fabric",
    metaDesc: "Inspect a first cut from the actual production roll against the approved marker and sample before authorizing the remaining bulk lay.",
    date: "2026-12-18",
  },
  "21-foil-fabric-camera-test.md": {
    category: "Fabric Selection",
    tags: ["Foil Fabric on Camera", "Stage Lighting"],
    application: "holographic-fabric-wholesale",
    metaTitle: "Foil Fabric on Camera | Nixia Fabric",
    metaDesc: "Compare a dot or all-over foil finish on video under the intended lighting. Use a repeatable camera cue to choose a fabric for a filmed performance.",
  },
  "22-foil-knit-edge-curl-binding.md": {
    category: "Fabric Selection",
    tags: ["Foil Knit Edge Curl", "Binding Allowance"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Foil Knit Edge Curl Before Binding | Nixia Fabric",
    metaDesc: "Evaluate edge curl on a foil knit with the intended binding and seam allowance before approving narrow costume straps or necklines.",
  },
  "23-foil-costume-zipper-opening.md": {
    category: "Applications",
    tags: ["Costume Zipper Opening", "Dancewear Construction"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Sewing a Zipper in Foil Costume Fabric | Nixia Fabric",
    metaDesc: "Sample a zipper opening in stretch foil fabric and check rippling, clearance and fit before approving a dancewear back panel.",
  },
  "24-cheer-uniform-applique-backing.md": {
    category: "Applications",
    tags: ["Cheer Uniform Appliqué", "Embroidery Backing"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Appliqué Backing for Foil Cheer Uniforms | Nixia Fabric",
    metaDesc: "Compare appliqué backing on a fitted foil cheer panel. Check lettering, puckering and movement before approving the decorated uniform.",
  },
  "25-stage-costume-quick-change-fasteners.md": {
    category: "Applications",
    tags: ["Quick-Change Costumes", "Fastener Reinforcement"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Fasteners for Quick-Change Foil Costumes | Nixia Fabric",
    metaDesc: "Review the fabric around a quick-change closure using a reinforced sample, an actual dressing cue and a repairable construction.",
  },
  "26-custom-foil-strike-off-approval.md": {
    category: "Sourcing Guide",
    tags: ["Foil Strike-Off Approval", "Custom Sampling"],
    application: "custom-foil-fabric-development",
    metaTitle: "Foil Strike-Off Approval | Nixia Fabric",
    metaDesc: "Review a custom foil strike-off against artwork, base fabric and color references, then record exactly what the supplier can release.",
  },
  "27-continuous-roll-length-fabric-orders.md": {
    category: "Sourcing Guide",
    tags: ["Continuous Roll Length", "Fabric Roll Allocation"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Continuous Roll Length for Costume Fabric | Nixia Fabric",
    metaDesc: "Calculate the shortest usable piece for a cutting lay and ask for a roll-by-roll length breakdown before accepting a fabric allocation.",
  },
  "28-fabric-split-delivery-schedule.md": {
    category: "Sourcing Guide",
    tags: ["Split Fabric Delivery", "Team Uniform Orders"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Split Fabric Delivery | Nixia Fabric",
    metaDesc: "Size the first fabric delivery for complete garment sets and confirm lot allocation, dispatch dates and the balance with the supplier.",
  },
  "29-foil-knit-dimensional-change.md": {
    category: "Compliance Guide",
    tags: ["Fabric Dimensional Change", "Sample Measurement"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Measuring Dimensional Change in Foil Knit | Nixia Fabric",
    metaDesc: "Use marked distances and a signed percentage to distinguish length change from width change in a buyer's foil knit care trial.",
  },
  "30-foil-fabric-packing-crease-trial.md": {
    category: "Compliance Guide",
    tags: ["Foil Fabric Packing", "Crease Inspection"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Packing Foil Fabric Without Visible Creases | Nixia Fabric",
    metaDesc: "Trial a proposed fold or interleaf on a finished foil panel and distinguish temporary compression from a visible mark at the dressing deadline.",
  },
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
    metaTitle: "Usable Fabric Width & Marker Yield | Nixia Fabric",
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
    metaTitle: "Match Fabric to Costume Panels | Nixia Fabric",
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
    metaTitle: "Compare Fabric Quotes by Landed Cost | Nixia Fabric",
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
    metaTitle: "Incoming Fabric Roll Inspection | Nixia Fabric",
    metaDesc: "Set a practical incoming roll check for labels, usable width, visible defects, shade and hold decisions before cutting.",
  },
  "19-fabric-shade-continuity-roll-lots.md": {
    category: "Quality Guide",
    tags: ["Fabric Shade Continuity", "Roll Lots", "Color Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Shade Continuity Across Fabric Rolls | Nixia Fabric",
    metaDesc: "Compare fabric rolls under controlled light, map shade groups and agree a hold or release decision before garment cutting.",
  },
  "20-fabric-compliance-document-scope.md": {
    category: "Compliance Guide",
    tags: ["Fabric Test Reports", "Report Scope", "Batch Traceability"],
    application: "custom-foil-fabric-development",
    metaTitle: "Fabric Test Report Scope | Nixia Fabric",
    metaDesc: "Check whether a fabric test report covers the ordered product, color, finish and production lot before bulk approval.",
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
  const faqPattern = /^\*\*([^*?]+\?)\*\*\s*(.+)$/gm;
  const faqMatches = [...raw.matchAll(faqPattern)];
  const blocks = raw.replace(faqPattern, "").split(/(?=^##\s)/m).filter((block) => block.startsWith("## "));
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
  const excerpt = intro.length > 220 ? `${intro.slice(0, 217).replace(/\s+\S*$/, "")}...` : intro;

  return {
    title,
    slug,
    date: settings.date ?? "2026-12-17",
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
    sections,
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
