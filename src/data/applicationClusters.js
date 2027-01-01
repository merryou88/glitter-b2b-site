// Public routes shared by getStaticPaths, product guides and llms.txt.
export const applicationTitles = {
  "foil-fabric-for-stage-costumes": "Foil Fabric for Stage & Dancewear",
  "holographic-fabric-wholesale": "Holographic Fabric Wholesale",
  "dancewear-fabric-supplier": "Dancewear Fabric Supplier",
  "cheerleading-performance-costume-fabric": "Cheerleading & Performance Costume Fabric",
};

// Product-to-application links make the product and application pages a reciprocal topic cluster.
const productApplicationSlugs = {
  "holographic-mirror-square-stretch-fabric": ["holographic-fabric-wholesale", "foil-fabric-for-stage-costumes"],
  "irregular-block-mirror-foil-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "zebra-stripe-mirror-foil-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "fine-dot-foil-stripe-fabric": ["foil-fabric-for-stage-costumes", "dancewear-fabric-supplier"],
  "rectangular-foil-rib-knit-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "iridescent-map-print-stretch-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "iridescent-camo-foil-stretch-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "fine-mottled-iridescent-foil-fabric": ["foil-fabric-for-stage-costumes", "dancewear-fabric-supplier"],
  "leopard-print-mirror-foil-stretch-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "iridescent-foil-faux-suede-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "iridescent-star-foil-nylon-tulle": ["foil-fabric-for-stage-costumes", "dancewear-fabric-supplier"],
  "three-color-foil-print-nylon-tulle": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "metallic-foil-stretch-rib-knit-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "shattered-glass-triangle-foil-stretch-fabric": ["foil-fabric-for-stage-costumes", "holographic-fabric-wholesale"],
  "rainbow-snakeskin-foil-polyester-fabric": ["foil-fabric-for-stage-costumes", "holographic-fabric-wholesale"],
  "iridescent-ripple-foil-stretch-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "rainbow-square-foil-stretch-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "micro-square-foil-stretch-knit": ["dancewear-fabric-supplier", "holographic-fabric-wholesale"],
  "40d-metallic-foil-stretch-mesh": ["foil-fabric-for-stage-costumes", "dancewear-fabric-supplier"],
  "digital-floral-foil-chiffon": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "gold-botanical-crinkle-chiffon": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "geometric-print-foil-swimwear-fabric": ["custom-foil-fabric-development", "holographic-fabric-wholesale"],
  "two-tone-snakeskin-foil-knit": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "iridescent-snakeskin-foil-spandex": ["holographic-fabric-wholesale", "foil-fabric-for-stage-costumes"],
  "pearl-dot-foil-dancewear-fabric": ["dancewear-fabric-supplier", "foil-fabric-for-stage-costumes"],
  "metallic-herringbone-stretch-mesh": ["foil-fabric-for-stage-costumes", "dancewear-fabric-supplier"],
  "lightweight-leopard-foil-polyester": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "black-snakeskin-foil-faux-suede": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "clear-holographic-foil-dot-nylon-spandex": ["dancewear-fabric-supplier", "holographic-fabric-wholesale"],
  "gold-silver-metallic-foil-denim-fabric": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "distressed-foil-washed-cotton-denim": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "iridescent-star-foil-washed-denim": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "black-foil-mesh-lining-fabric": ["custom-foil-fabric-development", "foil-fabric-for-stage-costumes"],
  "holographic-foil-stretch-mesh-fabric": ["dancewear-fabric-supplier", "holographic-fabric-wholesale"],
  "gold-rainbow-gradient-metallic-foil-4-way-stretch-fabric": ["dancewear-fabric-supplier", "foil-fabric-for-stage-costumes"],
  "iridescent-mystic-metallic-foil-nylon-spandex-fabric": ["dancewear-fabric-supplier", "foil-fabric-for-stage-costumes"],
  "shattered-glass-metallic-foil-dot-4-way-stretch-nylon-spandex-fabric": ["dancewear-fabric-supplier", "foil-fabric-for-stage-costumes"],
  "rainbow-stripe-foil-4-way-stretch-fabric": [
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "plain-iridescent-laser-spandex-4-way-stretch": [
    "custom-foil-fabric-development",
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "rainbow-iridescent-laser-foil-nylon-spandex-fabric": [
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
  ],
  "gradient-rainbow-dot-foil-knit-fabric": [
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
  ],
  "rainbow-fingerprint-dot-foil-ice-silk-fabric": [
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
  ],
  "holographic-mermaid-scale-milk-silk-stretch-fabric": [
    "foil-fabric-for-stage-costumes",
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
  ],
  "full-print-hot-stamping-spandex-milk-silk": [
    "custom-foil-fabric-development",
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "double-layer-pleated-foil-knit-fabric": [
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
  ],
  "shiny-foil-4-way-stretch-knit-fabric": [
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "dense-dot-foil-suede-look-fabric": ["foil-fabric-for-stage-costumes", "custom-foil-fabric-development"],
  "iridescent-laser-hot-stamping-stretch-ice-silk": [
    "foil-fabric-for-stage-costumes",
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "iridescent-gradient-laser-ice-silk": [
    "foil-fabric-for-stage-costumes",
    "custom-foil-fabric-development",
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "rainbow-dot-laser-foil-knit-fabric": [
    "foil-fabric-for-stage-costumes",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "blue-purple-gradient-laser-foil-spandex-fabric": [
    "foil-fabric-for-stage-costumes",
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
  "holographic-snakeskin-stretch-fabric": [
    "custom-foil-fabric-development",
    "holographic-fabric-wholesale",
    "dancewear-fabric-supplier",
    "cheerleading-performance-costume-fabric",
  ],
};

export const getApplicationClustersForProduct = (productSlug) =>
  (productApplicationSlugs[productSlug] ?? []).map((slug) => ({
    slug,
    title: slug === "custom-foil-fabric-development" ? "Custom Fabric Development" : applicationTitles[slug],
    href: slug === "custom-foil-fabric-development" ? "/custom-fabric/" : `/applications/${slug}/`,
  }));
