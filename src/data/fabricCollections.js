// Curated buying decisions only. Commercial facts come from the public catalog.
export const fabricCollections = [
  {
    slug: "metallic-spandex-fabric",
    name: "Metallic Spandex Fabric",
    compareFrom: ["H2015030105", "H2015030106", "H2015030107", "H2015030108", "H2015030110"],
    title: "Metallic Spandex Fabric Wholesale | Nixia Fabric",
    description: "Compare metallic foil spandex fabric on polyester and nylon bases for dancewear. Check four-way stretch, GSM, minimum orders and request samples by style.",
    intro: "For shiny metallic fabric with an even reflection, start with the full-print finish. Choose a gradient for a band of color or shattered glass dots for separate points of light.",
    introExtra: "Compare metallic foil fabric on a 160 GSM polyester-spandex base with three 200 GSM nylon-spandex options. Pin each swatch over the same curved panel to see how the reflection changes at the seam.",
    heading: "Compare metallic foil stretch fabric by base and finish",
    styles: [
      { sku: "H2013060101", name: "Full-print metallic", check: "Check how the solid reflection changes across a stretched seam." },
      { sku: "H2015030102", name: "Gold rainbow gradient", check: "Mark the gold band on a full-width cutting before placing mirrored panels." },
      { sku: "H2015030101", name: "Mystic iridescent", check: "Tilt the swatch under stage lighting to judge the color shift against the trim." },
      { sku: "H2015030103", name: "Shattered glass dots", check: "Use a sleeve-sized window to check how much of the dot pattern remains visible." },
    ],
    stockHeading: "Stock and custom routes for metallic spandex fabric",
    stockParagraphs: [
      "To order metallic fabrics in bulk, check stock by fabric code and color. In-stock styles start at 50 m and made-to-order styles start at 200 m. Custom development also starts at 200 m and depends on the base, foil effect, color and design.",
      "Standard stock swatches are free and are prepared in 1–3 working days; the buyer pays international shipping. Custom samples carry a fee and take 3–5 calendar days to prepare.",
    ],
    advice: [
      ["Which base should I sample first?", "Start with the 160 GSM polyester blend if you need an all-over finish. For a heavier panel, compare the three 200 GSM nylon blends. Sew the same seam in both weights and check bulk at the binding."],
      ["Will a metallic finish change under tension?", "Pin a relaxed swatch beside a panel stretched to the pattern’s working width. Look for gaps in the reflection and exposed base yarn. Release the panel and check recovery before approving a color."],
    ],
    guide: "nylon-spandex-vs-polyester-spandex-foil-fabric",
    guideLabel: "Compare nylon and polyester spandex bases",
    application: "dancewear-fabric-supplier",
    applicationLabel: "Select samples for dancewear",
  },
  {
    slug: "iridescent-stretch-fabric",
    name: "Iridescent Stretch Fabric",
    compareFrom: ["H2015030109"],
    title: "Iridescent Stretch Fabric Wholesale | Nixia Fabric",
    description: "Source iridescent spandex fabric for costumes and dancewear. Compare laser foil, rainbow and gradient effects, stretch, weight and wholesale sample options.",
    intro: "Choose how color moves across the garment. Compare angle-dependent reflections on a plain surface with a gradient that changes across the width of the roll.",
    introExtra: "Turn a swatch of laser foil fabric under one light to see how the reflection moves across a fitted bodice. For a skirt in gradient iridescent fabric, ask for a full-width view to plan the position of each shade.",
    heading: "Compare iridescent spandex fabrics for movement",
    styles: [
      { sku: "H2013120107", name: "Iridescent laser foil", check: "Turn the fabric under a fixed light and compare the highlight on a fitted panel." },
      { sku: "H2013120106", name: "Widthwise gradient", check: "Ask for a full-width color reference so the cutting room can position each panel." },
      { sku: "H2013090102", name: "Plain laser spandex", check: "Compare the smooth surface flat and over a curved seam before adding trim." },
      { sku: "H2013120101", name: "Rainbow iridescent", check: "Check the rainbow reflection next to the actual lining at working stretch." },
    ],
    advice: [
      ["Will a small swatch show the whole gradient?", "A small cutting may show only one color band. For H2013120106, request a photo from edge to edge with a ruler and mark the intended front and back panels. Confirm the stretch direction separately."],
      ["How do I compare color shift across sizes?", "Use the same light, camera angle and garment orientation. Compare a relaxed swatch with the smallest and largest fitted panels, then rotate each panel through the same movement. Keep a labeled cutting as the color reference."],
    ],
    guide: "iridescent-vs-metallic-fabric-for-stage-costumes",
    guideLabel: "Compare finishes under stage lighting",
    application: "holographic-fabric-wholesale",
    applicationLabel: "Explore holographic scales and patterned foil",
  },
];

export const collectionPath = (group) => `/collections/${group.slug}/`;
export const collectionsFor = (sku) =>
  fabricCollections.filter(group => group.styles.some(style => style.sku === sku));

// Related finishes give buyers alternatives without changing collection membership or search.
export const comparisonCollectionsFor = (sku) =>
  fabricCollections.filter(group => group.compareFrom?.includes(sku) || group.styles.some(style => style.sku === sku));
