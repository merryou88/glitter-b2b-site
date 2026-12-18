import fs from "node:fs";
import path from "node:path";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { performanceProducts } from "./allProducts";

const contentDirectory = path.resolve(process.cwd(), "src/content/blog");
const markdown = await createMarkdownProcessor({ gfm: true });

const articleSettings = {
  "31-foil-fabric-spec-sheet.md": {
    image: "/images/products/H2013060102/detail/rainbow-stripe-foil-4-way-stretch-fabric-detail-2.webp",
    imageAlt: "Folded rainbow stripe foil knit showing its face and reverse",
    category: "Fabric Selection",
    tags: ["Foil Fabric Specification Sheet", "Fabric Specs"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Foil Fabric Specification Sheet | Nixia Fabric",
    metaDesc: "Read a foil fabric spec sheet by separating composition, width, weight, stretch and order route, then verify each field against the offered sample.",
    date: "2026-12-18",
  },
  "32-stretch-direction-across-roll.md": {
    image: "/images/products/H2013090102/detail/plain-iridescent-laser-spandex-4-way-stretch-detail-3.webp",
    imageAlt: "Hands holding a silver stretch fabric sample across its width",
    category: "Fabric Selection",
    tags: ["Stretch Direction in Fabric", "Crosswise Lengthwise Stretch"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Stretch Direction Across the Roll | Nixia Fabric",
    metaDesc: "Mark lengthwise and crosswise directions on a foil knit sample and record the buyer’s test conditions before choosing a garment pattern orientation.",
    date: "2026-12-18",
  },
  "33-dancewear-sleeve-armhole-fit.md": {
    image: "/images/products/H2013090102/application/plain-iridescent-laser-spandex-4-way-stretch-application-2.webp",
    imageAlt: "Long-sleeved metallic dance costume on a performer",
    category: "Applications",
    tags: ["Dancewear Sleeve Fit", "Armhole Mobility Sample"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Dancewear Sleeve Fit at the Armhole | Nixia Fabric",
    metaDesc: "Check a stretch costume sleeve with the real armhole, seam and movement sequence before approving a foil fabric for a full size run.",
    date: "2026-12-18",
  },
  "34-joining-different-stretch-fabrics-costume.md": {
    image: "/images/products/H2013060105/detail/shiny-foil-4-way-stretch-knit-fabric-detail-14.webp",
    imageAlt: "Four metallic fabric surfaces shown side by side",
    category: "Applications",
    tags: ["Joining Stretch Costume Fabrics", "Mixed Fabric Seam Sample"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Join Stretch Fabrics at Costume Seam | Nixia Fabric",
    metaDesc: "Review a seam between two stretch fabrics in the intended direction and movement before combining contrasting foil panels in a costume.",
    date: "2026-12-18",
  },
  "35-pleated-skirt-waistband-attachment.md": {
    image: "/images/products/H2013060104/detail/double-layer-pleated-foil-knit-fabric-detail-1.webp",
    imageAlt: "Close-up of narrow metallic pleats at the fabric edge",
    category: "Applications",
    tags: ["Pleated Foil Skirt Waistband", "Costume Waist Seam Sample"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Pleated Foil Skirt Waistband Sample | Nixia Fabric",
    metaDesc: "Check a pleated foil skirt at the waistband using the finished circumference, gathered bulk, lining and movement sequence before approving the seam.",
    date: "2026-12-18",
  },
  "36-reserve-stock-color-fabric-order.md": {
    image: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-3.webp",
    imageAlt: "Available color references shown as stacked fabric lengths",
    category: "Sourcing Guide",
    tags: ["Reserve Stock Fabric Color", "Fabric Availability Confirmation"],
    application: "custom-foil-fabric-development",
    metaTitle: "Confirm Stock Color Before Bulk Order | Nixia Fabric",
    metaDesc: "Confirm the exact product, color, quantity and reservation terms in writing before planning a production run around listed stock availability.",
    date: "2026-12-18",
  },
  "37-multi-color-costume-colorway-approval.md": {
    image: "/images/products/H2013120104/detail/rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-2.webp",
    imageAlt: "Adjacent lengths of foil fabric in contrasting costume colors",
    category: "Sourcing Guide",
    tags: ["Multi-Color Costume Fabric Approval", "Colorway Sample Set"],
    application: "custom-foil-fabric-development",
    metaTitle: "Multi-Color Costume Sample Approval | Nixia Fabric",
    metaDesc: "Label and approve each fabric color by costume part so the sample room can reproduce a multi-color design and purchasing can tie each approval to the order.",
    date: "2026-12-18",
  },
  "38-relax-stretch-knit-before-spreading.md": {
    image: "/images/products/H2013060102/detail/rainbow-stripe-foil-4-way-stretch-fabric-detail-5.webp",
    imageAlt: "Rainbow stripe foil knit loosely gathered on a flat surface",
    category: "Compliance Guide",
    tags: ["Relax Stretch Knit Before Cutting", "Fabric Spreading Preparation"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Relax Stretch Knit Before Cutting | Nixia Fabric",
    metaDesc: "Compare a stretch knit sample after the actual receiving and spreading conditions rather than assuming one relaxation time fits every fabric and mill.",
    date: "2026-12-18",
  },
  "39-map-fabric-defects-to-marker.md": {
    image: "/images/process/on_line_visual_inspection.webp",
    imageAlt: "Operator visually inspecting material across a production table",
    category: "Compliance Guide",
    tags: ["Fabric Defect Map for Cutting", "Marker Defect Mapping"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Map Fabric Defects to Marker | Nixia Fabric",
    metaDesc: "Record defect location against roll length and width, then check whether the approved marker can avoid or allocate affected fabric before bulk cutting.",
    date: "2026-12-18",
  },
  "40-first-cut-panel-bulk-release.md": {
    image: "/images/products/H2013120103/detail/gradient-rainbow-dot-foil-knit-fabric-detail-11.webp",
    imageAlt: "Folded gradient foil knit showing its edges and color sequence",
    category: "Compliance Guide",
    tags: ["First Cut Panel Approval", "Bulk Cutting Release"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Approve the First Bulk Cut Panel | Nixia Fabric",
    metaDesc: "Inspect a first cut from the actual production roll against the approved marker and sample before authorizing the remaining bulk lay.",
    date: "2026-12-18",
  },
  "21-foil-fabric-camera-test.md": {
    image: "/images/products/H2013090104/main/rainbow-dot-laser-foil-knit-fabric-main-1.webp",
    imageAlt: "Rainbow dot foil rolls viewed under direct light",
    category: "Fabric Selection",
    tags: ["Foil Fabric on Camera", "Stage Lighting"],
    application: "holographic-fabric-wholesale",
    metaTitle: "Foil Fabric on Camera | Nixia Fabric",
    metaDesc: "Compare a dot or all-over foil finish on video under the intended lighting. Use a repeatable camera cue to choose a fabric for a filmed performance.",
  },
  "22-foil-knit-edge-curl-binding.md": {
    image: "/images/products/H2013120104/detail/rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-13.webp",
    imageAlt: "Turned edge of a foil knit exposing its pink reverse",
    category: "Fabric Selection",
    tags: ["Foil Knit Edge Curl", "Binding Allowance"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Foil Knit Edge Curl Before Binding | Nixia Fabric",
    metaDesc: "Evaluate edge curl on a foil knit with the intended binding and seam allowance before approving narrow costume straps or necklines.",
  },
  "23-foil-costume-zipper-opening.md": {
    image: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-4.webp",
    imageAlt: "Folded burgundy foil knit showing the transition across a fold",
    category: "Applications",
    tags: ["Costume Zipper Opening", "Dancewear Construction"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Sewing a Zipper in Foil Costume Fabric | Nixia Fabric",
    metaDesc: "Sample a zipper opening in stretch foil fabric and check rippling, clearance and fit before approving a dancewear back panel.",
  },
  "24-cheer-uniform-applique-backing.md": {
    image: "/images/products/H2013120104/detail/rainbow-fingerprint-dot-foil-ice-silk-fabric-detail-14.webp",
    imageAlt: "Reverse side of a blue foil knit folded back to show the backing",
    category: "Applications",
    tags: ["Cheer Uniform Appliqué", "Embroidery Backing"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Appliqué Backing for Foil Cheer Uniforms | Nixia Fabric",
    metaDesc: "Compare appliqué backing on a fitted foil cheer panel. Check lettering, puckering and movement before approving the decorated uniform.",
  },
  "25-stage-costume-quick-change-fasteners.md": {
    image: "/images/products/H2013060104/detail/double-layer-pleated-foil-knit-fabric-detail-2.webp",
    imageAlt: "Bronze pleated material folded to expose its underside",
    category: "Applications",
    tags: ["Quick-Change Costumes", "Fastener Reinforcement"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Fasteners for Quick-Change Foil Costumes | Nixia Fabric",
    metaDesc: "Review the fabric around a quick-change closure using a reinforced sample, an actual dressing cue and a repairable construction.",
  },
  "26-custom-foil-strike-off-approval.md": {
    image: "/images/process/sample_confirmation.webp",
    imageAlt: "Metallic material being reviewed at the end of a roll",
    category: "Sourcing Guide",
    tags: ["Foil Strike-Off Approval", "Custom Sampling"],
    application: "custom-foil-fabric-development",
    metaTitle: "Foil Strike-Off Approval | Nixia Fabric",
    metaDesc: "Review a custom foil strike-off against artwork, base fabric and color references, then record exactly what the supplier can release.",
  },
  "27-continuous-roll-length-fabric-orders.md": {
    image: "/images/products/H2013060106/detail/dense-dot-foil-suede-look-fabric-detail-11.webp",
    imageAlt: "Multiple metallic fabric rolls laid side by side",
    category: "Sourcing Guide",
    tags: ["Continuous Roll Length", "Fabric Roll Allocation"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Continuous Roll Length for Costume Fabric | Nixia Fabric",
    metaDesc: "Calculate the shortest usable piece for a cutting lay and ask for a roll-by-roll length breakdown before accepting a fabric allocation.",
  },
  "28-fabric-split-delivery-schedule.md": {
    image: "/images/process/final_packing.webp",
    imageAlt: "Exterior loading area of the fabric facility",
    category: "Sourcing Guide",
    tags: ["Split Fabric Delivery", "Team Uniform Orders"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Split Fabric Delivery | Nixia Fabric",
    metaDesc: "Size the first fabric delivery for complete garment sets and confirm lot allocation, dispatch dates and the balance with the supplier.",
  },
  "29-foil-knit-dimensional-change.md": {
    image: "/images/products/H2013120103/detail/gradient-rainbow-dot-foil-knit-fabric-detail-4.webp",
    imageAlt: "Rainbow-gradient knit sample folded into layers",
    category: "Compliance Guide",
    tags: ["Fabric Dimensional Change", "Sample Measurement"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Measuring Dimensional Change in Foil Knit | Nixia Fabric",
    metaDesc: "Use marked distances and a signed percentage to distinguish length change from width change in a buyer's foil knit care trial.",
  },
  "30-foil-fabric-packing-crease-trial.md": {
    image: "/images/products/H2013060105/detail/shiny-foil-4-way-stretch-knit-fabric-detail-13.webp",
    imageAlt: "Folded mint foil fabric with visible crease lines",
    category: "Compliance Guide",
    tags: ["Foil Fabric Packing", "Crease Inspection"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Packing Foil Fabric Without Visible Creases | Nixia Fabric",
    metaDesc: "Trial a proposed fold or interleaf on a finished foil panel and distinguish temporary compression from a visible mark at the dressing deadline.",
  },
  "01-purple-foil-color-matching.md": {
    image: "/images/products/H2013120102/detail/blue-purple-gradient-laser-foil-spandex-fabric-detail-3.webp",
    imageAlt: "Purple and blue reflections on a gathered foil swatch",
    category: "Sourcing Guide",
    tags: ["Purple Foil Fabric", "Dancewear Sourcing", "Color Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Purple Foil Color Matching | Nixia Fabric",
    metaDesc: "Plan purple foil approvals with labeled cuttings, lighting references and repeatable color notes for dancewear orders.",
  },
  "02-holographic-clothing-panel-scale.md": {
    image: "/images/products/H2013120105/main/holographic-mermaid-scale-milk-silk-stretch-fabric-main-1.webp",
    imageAlt: "Multicolor scale-pattern foil fabric with a costume reference",
    category: "Fabric Selection",
    tags: ["Holographic Fabric", "Clothing Panels", "Pattern Placement"],
    application: "holographic-fabric-wholesale",
    metaTitle: "Holographic Fabric Panel Planning | Nixia Fabric",
    metaDesc: "Check holographic repeats against real garment panels, seams and artwork before approving fabric for clothing production.",
  },
  "03-cheer-uniform-stripe-placement.md": {
    image: "/images/products/H2013060102/detail/rainbow-stripe-foil-4-way-stretch-fabric-detail-3.webp",
    imageAlt: "Diagonal bands of color on striped foil stretch fabric",
    category: "Applications",
    tags: ["Cheerleading Fabric", "Uniform Design", "Stripe Placement"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Cheer Uniform Stripe Placement | Nixia Fabric",
    metaDesc: "Plan foil stripe alignment across cheer uniform sizes, logos and seams with a clear sample approval process.",
  },
  "04-stage-skirt-drape.md": {
    image: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-1.webp",
    imageAlt: "Purple pleated foil fabric shown alongside a skirt application",
    category: "Applications",
    tags: ["Stage Costume Fabric", "Skirt Drape", "Performance Wear"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Foil Fabric for Stage Skirts | Nixia Fabric",
    metaDesc: "Compare foil knits for stage skirts with a repeatable movement sample that checks folds, turns and how the skirt settles.",
  },
  "05-dancewear-lining-opacity.md": {
    image: "/images/products/H2013060105/detail/shiny-foil-4-way-stretch-knit-fabric-detail-12.webp",
    imageAlt: "Pale foil fabric with a corner turned back to expose the reverse",
    category: "Applications",
    tags: ["Dancewear Fabric", "Bodysuit Lining", "Opacity Review"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Dancewear Bodysuit Lining Guide | Nixia Fabric",
    metaDesc: "Assess lining coverage for foil dance bodysuits with a three-panel fitting under realistic light and movement.",
  },
  "06-compare-fabric-quotes.md": {
    image: "/images/products/H2013060105/detail/shiny-foil-4-way-stretch-knit-fabric-detail-3.webp",
    imageAlt: "Folded metallic swatches in several finishes for a quote comparison",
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
    image: "/images/products/H2013120106/main/iridescent-gradient-laser-ice-silk-main-5.webp",
    imageAlt: "Gradient foil fabric hanging in vertical folds",
    category: "Fabric Selection",
    tags: ["Gradient Foil Fabric", "Panel Placement", "Custom Fabric"],
    application: "custom-foil-fabric-development",
    metaTitle: "Gradient Foil Panel Placement | Nixia Fabric",
    metaDesc: "Specify where a foil gradient should fall on costume panels using clear landmarks, dimensions and size rules.",
  },
  "08-dancewear-fabric-reorder.md": {
    image: "/images/products/H2013060104/detail/double-layer-pleated-foil-knit-fabric-detail-11.webp",
    imageAlt: "Circular fabric color swatches arranged in rows",
    category: "Sourcing Guide",
    tags: ["Dancewear Fabric", "Repeat Orders", "Lot Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Dancewear Fabric Reorder Checklist | Nixia Fabric",
    metaDesc: "Review a replacement fabric lot against retained dancewear cuttings, appearance and use before approving a reorder.",
  },
  "09-foil-fabric-colorfastness.md": {
    image: "/images/products/H2013120102/detail/blue-purple-gradient-laser-foil-spandex-fabric-detail-4.webp",
    imageAlt: "Blue-purple foil fabric held open to show its surface",
    category: "Compliance Guide",
    tags: ["Foil Fabric Testing", "Colorfastness", "Quality Review"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Foil Fabric Colorfastness Review | Nixia Fabric",
    metaDesc: "Trace marks on white uniform panels with controlled comparisons, then define whether formal colorfastness testing is needed.",
  },
  "10-foil-fabric-care-trial.md": {
    image: "/images/products/H2013060104/main/double-layer-pleated-foil-knit-fabric-main-5.webp",
    imageAlt: "Edge and surface detail of a dark metallic pleated knit",
    category: "Compliance Guide",
    tags: ["Foil Fabric Care", "Stage Costumes", "Sample Trial"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Foil Stage Costume Care Trial | Nixia Fabric",
    metaDesc: "Evaluate a proposed foil costume care routine against garment appearance and the wardrobe team's actual turnaround time.",
  },
  "11-fabric-usable-width-marker-yield.md": {
    image: "/images/products/H2013060102/main/rainbow-stripe-foil-4-way-stretch-fabric-main-2.webp",
    imageAlt: "Striped foil knit spread in a broad triangular drape",
    category: "Sourcing Guide",
    tags: ["Fabric Usable Width", "Marker Yield", "Cost per Garment"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Usable Fabric Width & Marker Yield | Nixia Fabric",
    metaDesc: "Compare listed and usable fabric width with a production marker before estimating dancewear yield or cost per garment.",
  },
  "12-directional-foil-pattern-cutting.md": {
    image: "/images/products/H2013120103/main/gradient-rainbow-dot-foil-knit-fabric-main-1.webp",
    imageAlt: "Parallel bands of color across a directional foil knit",
    category: "Fabric Selection",
    tags: ["Directional Fabric", "Foil Pattern Layout", "Cutting Plan"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Directional Foil Cutting Plan | Nixia Fabric",
    metaDesc: "Plan one-way foil and motif direction across garment panels, sizes and marker layouts before bulk fabric approval.",
  },
  "13-match-fabric-to-costume-panels.md": {
    image: "/images/products/H2013120101/detail/rainbow-iridescent-laser-foil-nylon-spandex-fabric-detail-12.webp",
    imageAlt: "Angular folds in gold foil fabric showing changes in reflection",
    category: "Applications",
    tags: ["Costume Panels", "Fabric Selection", "Performance Wear"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Match Fabric to Costume Panels | Nixia Fabric",
    metaDesc: "Map stretch, opacity, shine and structure requirements by costume panel before choosing a wholesale performance fabric.",
  },
  "14-overlay-vs-fitted-costume-fabric.md": {
    image: "/images/products/H2013060104/detail/double-layer-pleated-foil-knit-fabric-detail-12.webp",
    imageAlt: "Two long metallic skirts showing how pleated fabric hangs",
    category: "Applications",
    tags: ["Stage Costume Fabric", "Overlay Fabric", "Fitted Panels"],
    application: "foil-fabric-for-stage-costumes",
    metaTitle: "Stage Costume Overlay vs Fitted Fabric",
    metaDesc: "Compare stage costume overlay and fitted-panel requirements through drape, stretch, seams and sewn sample review.",
  },
  "15-fabric-moq-stock-custom-order-planning.md": {
    image: "/images/products/H2013060105/main/shiny-foil-4-way-stretch-knit-fabric-main-6.webp",
    imageAlt: "Stacks of folded fabric arranged by color",
    category: "Sourcing Guide",
    tags: ["Fabric MOQ", "Stock vs Custom", "Order Planning"],
    application: "custom-foil-fabric-development",
    metaTitle: "Fabric MOQ Stock vs Custom | Nixia Fabric",
    metaDesc: "Plan wholesale fabric quantities around listed stock and custom routes, color allocation, samples and written confirmation.",
  },
  "16-landed-cost-fabric-quote-comparison.md": {
    image: "/images/products/H2013060106/main/dense-dot-foil-suede-look-fabric-main-1-card.webp",
    imageAlt: "Assorted metallic fabric rolls grouped for order comparison",
    category: "Sourcing Guide",
    tags: ["Fabric Landed Cost", "Quote Comparison", "Freight Scope"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Compare Fabric Quotes by Landed Cost | Nixia Fabric",
    metaDesc: "Compare fabric quotations using matching quantity, freight scope, charges and usable output with responsibilities documented.",
  },
  "17-fabric-purchase-order-spec-revision-control.md": {
    image: "/images/products/H2013120104/main/rainbow-fingerprint-dot-foil-ice-silk-fabric-main-1.webp",
    imageAlt: "Fingerprint-pattern foil knit shown beside a garment application",
    category: "Sourcing Guide",
    tags: ["Fabric Purchase Order", "Specification Control", "Revision Management"],
    application: "custom-foil-fabric-development",
    metaTitle: "Fabric Purchase Order Revision Control",
    metaDesc: "Keep fabric purchase orders aligned with the approved sample, specification revision, color reference and inspection plan.",
  },
  "18-incoming-fabric-roll-inspection-before-cutting.md": {
    image: "/images/process/raw_material_preparation.webp",
    imageAlt: "Fabric rolls stored on racks for material selection",
    category: "Quality Guide",
    tags: ["Incoming Fabric Inspection", "Roll Inspection", "Before Cutting"],
    application: "cheerleading-performance-costume-fabric",
    metaTitle: "Incoming Fabric Roll Inspection | Nixia Fabric",
    metaDesc: "Set a practical incoming roll check for labels, usable width, visible defects, shade and hold decisions before cutting.",
  },
  "19-fabric-shade-continuity-roll-lots.md": {
    image: "/images/products/H2013120101/main/rainbow-iridescent-laser-foil-nylon-spandex-fabric-main-1.webp",
    imageAlt: "Gold iridescent foil draped in folds with varying reflections",
    category: "Quality Guide",
    tags: ["Fabric Shade Continuity", "Roll Lots", "Color Approval"],
    application: "dancewear-fabric-supplier",
    metaTitle: "Shade Continuity Across Fabric Rolls | Nixia Fabric",
    metaDesc: "Compare fabric rolls under controlled light, map shade groups and agree a hold or release decision before garment cutting.",
  },
  "20-fabric-compliance-document-scope.md": {
    image: "/images/products/H2013060101/detail/full-print-hot-stamping-spandex-milk-silk-detail-5.webp",
    imageAlt: "Labeled metallic fabric color references grouped by finish",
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

  if (!settings.image || !settings.imageAlt) throw new Error(`Missing editorial cover for ${filename}`);
  const excerpt = intro.length > 220 ? `${intro.slice(0, 217).replace(/\s+\S*$/, "")}...` : intro;

  return {
    title,
    slug,
    date: settings.date ?? "2026-12-17",
    readTime: `${Math.max(2, Math.ceil(raw.split(/\s+/).length / 220))} min read`,
    tags: settings.tags,
    category: settings.category,
    image: settings.image,
    imageWebp: settings.image,
    imageAlt: settings.imageAlt,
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
