import { stockFourWay } from "./stockFourWay.js";
// Curated buying decisions only. Commercial facts come from the public catalog.
const orderingFaqs = (fabric) => [
  [`What is the MOQ for ${fabric}?`, "The minimum order is 50m for in-stock styles and 200m for made-to-order or custom styles. Confirm stock in your chosen color before ordering."],
  ["Are samples free?", "Standard color cards and small swatches are free for all styles. Stock swatches take 1–3 working days to prepare. You pay for international shipping. Custom samples carry a fee."],
];

const fashion = { slug: "fashion-fabrics", label: "Compare party dress fabrics and evening overlays", fragment: "#fabric-routes" };
const dancewear = { slug: "dancewear-fabric-supplier", label: "Select samples for dancewear", fragment: "#dancewear-samples" };
const cheerleading = { slug: "cheerleading-performance-costume-fabric", label: "Estimate fabric for a cheerleading team order", fragment: "#team-order" };

export const fabricCollections = [
  {
    slug: "metallic-spandex-fabric",
    updatedDate: "2027-01-02",
    name: "Metallic Spandex Fabric",
    h1: "Metallic Spandex Fabric for Fashion & Stage Costumes",
    compareFrom: ["H2013060104", "H2013060105", "H2013060106", "H2015030105", "H2015030106", "H2015030107", "H2015030108", "H2015030110", "H2015030112", "H2015030113", "H2015030114", "H2015030115", "H2015030118", "H2015030120", "H2015030122", "H2015030123", "H2015030124", "H2015030125", "H2015030126", "H2015030127", "H2015030131", "H2015030136", "H2015030137", "H2017030102", "H2017030103", "H2017030104", "H2017030105", "H2017030106", "H2017030109", "H2017030111", "H2017030112", "H2017030113"],
    title: "Metallic Spandex Fabric Wholesale | Nixia Fabric",
    description: "Compare metallic spandex fabric from 50 m in stock. Choose 160 GSM full-print foil or a 200 GSM gold gradient, check color availability and request swatches.",
    intro: "For an even reflection across a jacket panel, start with full-print foil. Choose a gradient for a band of color or shattered glass dots for separate points of light.",
    introExtra: "Compare metallic foil fabric on a 160 GSM polyester-spandex base with three 200 GSM nylon-spandex options. Pin each swatch over the same curved panel to see how the reflection changes at the seam.",
    directAnswer: "Nixia Fabric supplies metallic spandex fabric wholesale for fashion, dancewear and stage costumes. Compare full-print, gradient, iridescent and shattered glass finishes on polyester-spandex or nylon-spandex bases. Stock styles start at 50m and made-to-order styles at 200m. Standard color cards and small swatches are free. Only custom samples carry a fee.",
    heading: "Compare metallic fabric by base and finish",
    pair: {
      id: "metallic-fabric-pair", codes: ["H2015030102", "H2015030103"], stock: [true, false],
      weight: "200 GSM", base: "80% nylon, 20% spandex",
      title: "Which metallic fabric works for a fitted skirt?",
      checks: ["Pin the gold band at the waist. Check where it falls on the shortest and longest skirts.", "Cut a window the size of the side panel. Check whether the dots still read as separate highlights from a distance."],
      test: "For a 100 m order in one color, the gold gradient meets the stock minimum if enough of your shade is available. The dot finish requires a 200 m purchase. Ask for the roll length before choosing.",
      action: "Request gradient and dot swatches",
    },
    styles: [
      { sku: "H2013060101", name: "Full-print metallic", check: "Check how the solid reflection changes across a stretched seam." },
      { sku: "H2015030102", name: "Gold rainbow gradient", check: "Mark the gold band on a full-width cutting before placing mirrored panels." },
      { sku: "H2015030101", name: "Mystic iridescent", check: "Tilt the swatch under stage lighting to judge the color shift against the trim." },
      { sku: "H2015030103", name: "Shattered glass dots", check: "Use a sleeve-sized window to check how much of the dot pattern remains visible." },
    ],
    stockHeading: "Stock and custom routes for metallic spandex fabric",
    stockParagraphs: [
      "To order metallic fabrics in bulk, check stock by fabric code and color. In-stock styles start at 50 m and made-to-order styles start at 200 m. Custom development also starts at 200 m and depends on the base, foil effect, color and design.",
      "Standard color cards and small swatches are free. Stock swatches take 1–3 working days to prepare. Buyers pay international shipping. Custom samples carry a fee and take 3–5 calendar days to prepare.",
    ],
    faqs: [
      ["Does metallic fabric always stretch?", "No. Metallic describes the appearance of the surface. All four spandex fabrics here stretch in four directions. For a structured jacket, compare H2015030107, a non-stretch gold or silver foil denim. Check the pattern allowance before switching bases."],
      ["Which base should I sample first?", "Start with the 160 GSM polyester blend if you need an all-over finish. For a heavier panel, compare the three 200 GSM nylon blends. Sew the same seam in both weights and check bulk at the binding."],
      ["Will a metallic finish change under tension?", "Pin a relaxed swatch beside a panel stretched to the pattern’s working width. Look for gaps in the reflection and exposed base yarn. Release the panel and check recovery before approving a color."],
      ...orderingFaqs("metallic spandex fabric"),
      ["Is metallic spandex fabric the same as metallic foil?", "Metallic foil describes the surface finish. Spandex is a fiber in the stretch base. If your brief says “metallic lycra fabric,” specify the base and finish separately and confirm any fiber brand requirement by code. For an even reflection, try the 160 GSM polyester blend H2013060101. For scattered highlights, compare the 200 GSM nylon blend H2015030103."],
      ["Which metallic spandex fabric should I sample for a stage costume?", "Compare the four finishes under the lighting used on stage and request a swatch by fabric code. H2013060101 is a 160 GSM polyester-spandex with an all-over finish. H2015030102, H2015030101 and H2015030103 are 200 GSM nylon-spandex options with different surface effects."],
    ],
    guide: "nylon-spandex-vs-polyester-spandex-foil-fabric",
    guideLabel: "Compare nylon and polyester spandex bases",
    applications: [
      fashion,
      dancewear,
      cheerleading,
      { slug: "foil-fabric-for-stage-costumes", label: "Choose finishes for stage costumes" },
    ],
  },
  {
    slug: "iridescent-stretch-fabric",
    updatedDate: "2027-01-02",
    name: "Iridescent Stretch Fabric",
    h1: "Iridescent Stretch Fabric for Costumes & Fashion",
    compareFrom: ["H2013060102", "H2013120103", "H2013120104", "H2013120105", "H2013090104", "H2013120102", "H2013090101", "H2015030109", "H2015030111", "H2015030116", "H2015030117", "H2015030119", "H2015030121", "H2015030128", "H2015030129", "H2015030130", "H2015030132", "H2015030133", "H2015030134", "H2015030135", "H2015030138", "H2017030101", "H2017030107", "H2017030108", "H2017030110"],
    title: "Iridescent Stretch Fabric Wholesale | Nixia Fabric",
    description: "Compare iridescent foil fabric for dresses and stage costumes. Watch a laser foil stretch demo, check weights and wholesale minimums, and request swatches.",
    intro: "Choose how color moves across the garment. Compare angle-dependent reflections on a plain surface with a gradient that changes across the width of the roll.",
    introExtra: "Turn a swatch of laser foil fabric under one light to see how the reflection moves across a fitted bodice. For a skirt in gradient iridescent fabric, ask for a full-width view to plan the position of each shade.",
    directAnswer: "Nixia Fabric supplies iridescent stretch fabric wholesale for fashion and stage costumes. Choose laser foil, gradient, plain laser or rainbow finishes. All four styles are in stock from 50m. Custom orders start at 200m. Standard color cards and small swatches are free. Only custom samples carry a fee.",
    heading: "Compare iridescent fabric in motion",
    pair: {
      id: "iridescent-fabric-pair", codes: ["H2013120107", "H2013120106"], stock: [true, true],
      weight: "160 GSM", base: "95% polyester, 5% spandex",
      title: "Which iridescent fabric gives a moving highlight or a fixed gradient?",
      checks: ["Pin the pink laser foil over a curved seam. Turn the form under a fixed light and watch the highlight move.", "Ask for a full-width photo. Mark the transition across the roll and line up the color bands on adjoining skirt panels."],
      test: "Both styles can change appearance under light. For a skirt with a specific color at the hem, confirm the gradient placement on the roll. For a fitted bodice, test the actual stretch direction with the lining.",
      action: "Request laser and gradient swatches",
    },
    styles: [
      { sku: "H2013120107", name: "Iridescent laser foil", check: "Turn the fabric under a fixed light and compare the highlight on a fitted panel." },
      { sku: "H2013120106", name: "Widthwise gradient", check: "Ask for a full-width color reference so the cutting room can position each panel." },
      { sku: "H2013090102", name: "Plain laser spandex", check: "Compare the smooth surface flat and over a curved seam before adding trim." },
      { sku: "H2013120101", name: "Rainbow iridescent", check: "Check the rainbow reflection next to the actual lining at working stretch." },
    ],
    stockHeading: "Stock and custom routes for iridescent stretch fabric",
    stockParagraphs: [
      "Check the Stock status column above before you shortlist. The four styles on this page are listed in stock from 50 m, with a 200 m custom route. Custom development starts at 200 m and depends on the base, foil effect, color and design.",
      "Standard color cards and small swatches are free. Stock swatches take 1–3 working days to prepare. Buyers pay international shipping. Custom samples carry a fee and take 3–5 calendar days to prepare.",
    ],
    faqs: [
      ["Is iridescent fabric always foil printed?", "No. Iridescent describes a color shift as the viewing angle changes. Foil transfer is one way to create that effect. H2013120107 has an iridescent laser foil finish on a four-way stretch base. Different warp and weft colors can also produce iridescence in woven cloth without foil."],
      ["Will a small swatch show the whole gradient?", "A small cutting may show only one color band. For H2013120106, request a photo from edge to edge with a ruler and mark the intended front and back panels. Confirm the stretch direction separately."],
      ["How do I compare color shift across sizes?", "Compare the smallest and largest fitted panels under one fixed light. Rotate each through the same angle beside a relaxed swatch. With laser foil H2013120107, track the moving highlight. With gradient H2013120106, mark where each color band falls on the pattern before cutting. If your brief specifies “iridescent lycra,” confirm the fiber requirements separately."],
      ...orderingFaqs("iridescent stretch fabric"),
      ["What is the difference between iridescent and holographic fabric?", "Both describe color-shifting surfaces. In this catalog, iridescent fabrics include laser foil, rainbow and gradient effects, while holographic fabrics include smooth laser, gradient, snakeskin and scale finishes. Compare a swatch of each under the same light and check the base, GSM, stretch and MOQ by fabric code."],
      ["Is iridescent stretch fabric available in stock?", "All four styles on this page list a 50 m stock route and a 200 m custom route. Confirm stock and color availability before ordering. Standard color cards and small swatches are free. Stock swatches take 1–3 working days to prepare. Buyers pay international shipping."],
    ],
    guide: "iridescent-vs-metallic-fabric-for-stage-costumes",
    guideLabel: "Compare finishes under stage lighting",
    applications: [
      fashion,
      dancewear,
      { slug: "holographic-fabric-wholesale", label: "Compare holographic dots and rainbow bands", fragment: "#holographic-warp-knits" },
      { slug: "foil-fabric-for-stage-costumes", label: "Choose finishes for stage costumes" },
      cheerleading,
    ],
  },
  {
    slug: "in-stock-4-way-stretch-fabric",
    updatedDate: "2027-01-02",
    name: "In-Stock 4-Way Stretch Fabric",
    h1: "In-Stock 4-Way Stretch Foil Fabric",
    title: "In-Stock 4-Way Stretch Foil Fabric | 50m MOQ | Nixia Fabric",
    description: "Compare stocked foil knits from 150 to 220 GSM for dancewear and costumes. Check stretch, base, width and 50 m minimums by SKU and request swatches.",
    intro: "Start with the weight of your approved garment, then compare the reflection on a sewn panel.",
    directAnswer: "Nixia Fabric offers four-way stretch foil fabrics from 50 m for available stock colors. Custom orders start at 200 m. Send the fabric code, color and meters needed for each shade so we can confirm availability. Standard swatches are free. Buyers pay international shipping.",
    heading: "Compare stock styles from 150 to 220 GSM",
    styles: stockFourWay,
    stockHeading: "Will the fabric arrive before your cutting date?",
    stockParagraphs: [
      "Allow 1–3 working days to prepare stock swatches. For bulk stock, dispatch takes 3–5 days after order and stock confirmation. International transit is additional in both cases.",
      "Send your destination and cutting date with the color breakdown. Ask us to check whether one dye lot covers your run before you approve the order."
    ],
    faqs: [
      ["Can I split 50 m across team colors?", "Send the meters for each shade before combining quantities. We check availability and minimums for each color before quoting."],
      ["Does four-way stretch guarantee recovery?", "Four-way stretch describes direction. Mark a length on each axis, stretch to the pattern requirement and measure again after release. Compare the results with your approved garment."],
      ["Which styles should I compare at 160 GSM?", "Sample H2013060101 for a metallic surface and H2013120107 for an iridescent reflection. Keep the lining and lighting the same when comparing them."],
      ...orderingFaqs("stock four-way stretch foil"),
    ],
    guide: "how-to-test-foil-fabric-after-sewing-stretching",
    guideLabel: "Check a sewn panel under tension",
    applications: [dancewear, cheerleading],
  },
];

export const collectionPath = (group) => `/collections/${group.slug}/`;
export const collectionsFor = (sku) =>
  fabricCollections.filter(group => group.styles.some(style => style.sku === sku));

// Related finishes give buyers alternatives without changing collection membership or search.
export const comparisonCollectionsFor = (sku) =>
  fabricCollections.filter(group => group.compareFrom?.includes(sku) || group.styles.some(style => style.sku === sku));
