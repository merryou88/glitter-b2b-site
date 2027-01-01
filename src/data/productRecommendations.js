// Editorial comparisons, keyed by current product SKU. These are alternatives
// to compare by sample, not claims of equivalent performance or buying history.
// Keep choices independent of catalog order; review them when adding products.
export const relatedProductSkus = {
  H2015030116: ["H2015030117", "H2015030110", "H2015030112"],
  H2015030117: ["H2015030116", "H2015030123", "H2015030112"],
  H2015030123: ["H2015030117", "H2015030116", "H2015030127"],
  H2015030124: ["H2015030125", "H2015030131", "H2015030129"],
  H2015030125: ["H2015030131", "H2015030124", "H2015030122"],
  H2015030126: ["H2015030112", "H2015030127", "H2015030130"],
  H2015030127: ["H2015030123", "H2015030117", "H2015030126"],
  H2015030128: ["H2015030132", "H2015030130", "H2015030129"],
  H2015030129: ["H2015030128", "H2015030132", "H2015030124"],
  H2015030130: ["H2015030132", "H2015030126", "H2015030128"],
  H2015030131: ["H2015030125", "H2015030124", "H2015030114"],
  H2015030133: ["H2015030138", "H2015030115", "H2015030136"],
  H2015030134: ["H2015030135", "H2015030118", "H2015030105"],
  H2015030135: ["H2015030134", "H2015030119", "H2015030120"],
  H2015030136: ["H2015030137", "H2015030127", "H2015030133"],
  H2015030137: ["H2015030136", "H2015030124", "H2015030116"],
  H2015030138: ["H2015030133", "H2015030111", "H2015030122"],
  H2017030101: ["H2015030133", "H2015030138", "H2017030110"],
  H2017030102: ["H2017030103", "H2017030106", "H2015030127"],
  H2017030103: ["H2017030102", "H2017030106", "H2017030108"],
  H2017030104: ["H2017030109", "H2017030111", "H2017030105"],
  H2017030105: ["H2015030136", "H2017030111", "H2017030113"],
  H2017030106: ["H2017030102", "H2017030103", "H2015030131"],
  H2017030107: ["H2017030108", "H2017030109", "H2017030110"],
  H2017030108: ["H2017030107", "H2017030109", "H2017030103"],
  H2017030109: ["H2017030107", "H2017030112", "H2017030104"],
  H2017030110: ["H2017030107", "H2017030101", "H2017030112"],
  H2017030111: ["H2017030105", "H2017030104", "H2017030113"],
  H2017030112: ["H2017030109", "H2017030113", "H2017030110"],
  H2017030113: ["H2017030112", "H2017030111", "H2017030105"],
  H2015030132: ["H2015030128", "H2015030129", "H2015030130"],
  H2015030118: ["H2015030113", "H2015030105", "H2015030120"],
  H2015030119: ["H2015030120", "H2015030121", "H2015030118"],
  H2015030120: ["H2015030119", "H2015030118", "H2015030112"],
  H2015030121: ["H2015030119", "H2015030122", "H2015030103"],
  H2015030122: ["H2015030111", "H2015030114", "H2015030121"],
  H2015030111: ["H2013090101", "H2015030115", "H2015030122"],
  H2015030112: ["H2015030110", "H2015030117", "H2015030113"],
  H2015030113: ["H2015030105", "H2015030118", "H2015030106"],
  H2015030114: ["H2015030111", "H2015030115", "H2015030112"],
  H2015030115: ["H2015030111", "H2013060106", "H2015030114"],
  // Stripes and gradients: compare color placement across costume panels.
  H2013060102: ['H2013120106', 'H2013120103', 'H2013120102'],
  // Broad iridescent/metallic effects on stretch bases.
  H2013090102: ['H2013120101', 'H2013120107', 'H2013060101'],
  H2013120101: ['H2013090102', 'H2013120107', 'H2015030101'],
  // Dots and textured motifs: compare motif scale and fabric construction.
  H2013120103: ['H2013120104', 'H2013090104', 'H2013120102'],
  H2013120104: ['H2013120103', 'H2013090104', 'H2013060104'],
  H2013120105: ['H2013090101', 'H2013090104', 'H2013120103'],
  H2013060101: ['H2013090102', 'H2013120101', 'H2013060105'],
  // Stage textures: pleated, printed and suede-look options are not substitutes.
  H2013060104: ['H2013120104', 'H2013060106', 'H2013060105'],
  H2013060105: ['H2013060101', 'H2013090102', 'H2013060104'],
  H2013060106: ['H2013090104', 'H2013060104', 'H2013120104'],
  H2013120107: ['H2013090102', 'H2013120106', 'H2013120101'],
  H2013120106: ['H2013120107', 'H2013120102', 'H2013060102'],
  H2013090104: ['H2013120103', 'H2013120104', 'H2013060106'],
  H2013120102: ['H2013120106', 'H2013060102', 'H2013120103'],
  H2013090101: ['H2015030111', 'H2013120105', 'H2015030103'],
  // Nylon-spandex finishes first; third choices compare a different surface/base.
  H2015030102: ['H2015030101', 'H2015030103', 'H2013120106'],
  H2015030101: ['H2015030102', 'H2015030103', 'H2013120101'],
  H2015030103: ['H2015030110', 'H2015030102', 'H2015030105'],
  H2015030110: ['H2015030103', 'H2015030112', 'H2015030105'],
  H2015030105: ['H2015030106', 'H2015030103', 'H2015030101'],
  H2015030106: ['H2015030105', 'H2013060105', 'H2015030107'],
  H2015030107: ['H2015030108', 'H2015030109', 'H2015030106'],
  H2015030108: ['H2015030107', 'H2015030109', 'H2013060106'],
  H2015030109: ['H2015030108', 'H2015030107', 'H2013120103'],
};

export const getRelatedProducts = (product, products) =>
  [...new Set(relatedProductSkus[product.sku] ?? [])]
    .filter((sku) => sku !== product.sku)
    .map((sku) => products.find((candidate) => candidate.sku === sku))
    .filter(Boolean)
    .slice(0, 3);

// Give buyers one specific comparison to make before requesting samples.
export const sampleComparisons = {
  H2013090102: "Compare this 180 GSM silver finish with the lighter pink foil on H2013120107. Pull both swatches over the same curve to see how the highlights change.",
  H2013120107: "For a heavier dance bodice, compare this 160 GSM pink foil with the 180 GSM silver finish on H2013090102. Check both over your lining.",
  H2013120103: "H2013090104 also weighs 90 GSM. Gather equal lengths to compare its rows of dots with the color transitions on this gradient knit.",
  H2013090104: "Compare a single shade with the gradient on H2013120103. Cut a panel at the planned skirt width to see how much of the rainbow fits.",
  H2015030133: "For a non-stretch cape, compare this 118 GSM faux suede with the lighter 90 GSM snakeskin on H2015030138. Hang both from the shoulder to judge the folds.",
  H2015030134: "Layer this star pattern and the three-color motifs on H2015030135 over the same lining. Both tulles weigh 20 GSM, so compare how the motifs read when gathered.",
  H2015030135: "If the design calls for stars, compare this print with the fine lines connecting the stars on H2015030134. Check a single layer over your bridal lining.",
  H2015030136: "Turn back a cuff to check the plain reverse. Compare the fine ribs with the rectangular foil pattern on H2015030127 at the same cuff width.",
  H2015030137: "Compare the sharp triangle edges with the mirror squares on H2015030116. Check which pattern stays legible across a curved seam.",
  H2015030138: "This 90 GSM polyester has no stretch. For a fitted panel, compare the stretch of H2015030111 before choosing a snakeskin finish.",
  H2017030101: "Brush the velvet pile in both directions. Compare the diamond outlines with the color shift on H2015030133 faux suede under the same light.",
  H2017030102: "Compare the full discs with the split circles on H2017030103. Wrap both around a sleeve to check the rows at the seam.",
  H2017030103: "Compare these paired half moons with the round discs on H2017030102. Stretch each sample over a dress form and check the gaps between motifs.",
  H2017030104: "Compare the 160 GSM rib knit with the 195 GSM metallic microdot warp knit on H2017030109. Look along the folds for visible rib lines.",
  H2017030105: "Turn back the same neckline depth on this pearl pink knit and H2015030136. Both weigh 170 GSM, but the exposed reverse can change the look of the edge.",
  H2017030106: "Compare the irregular spots with the straight rows on H2017030102. Check how the repeat meets across a jacket zipper.",
  H2017030107: "For a stronger dot pattern, compare the larger dots on H2017030108. View both swatches at the intended stage distance.",
  H2017030108: "This fabric stretches more across the width. Compare H2017030107 along both directions if a fitted panel needs lengthwise give.",
  H2017030109: "Compare this metallic grain with the color flashes on H2017030107. Both are 195 GSM warp knits, so use the same pleat depth and lighting.",
  H2017030110: "Compare the continuous rainbow bands with the fine points of color on H2017030107. Fold both to the finished width of a skirt pleat.",
  H2017030111: "Hang this 200 GSM copper rib knit next to the lighter 170 GSM pearl pink H2017030105. Compare how the rib lines show in a deep fold.",
  H2017030112: "Compare the broad reflections on this mirror finish with the liquid metal highlights on H2017030113. Both use a 195 GSM warp knit.",
  H2017030113: "Gather equal lengths of this liquid metal finish and H2017030112 mirror foil. Compare the shadows between folds under the same light.",
};

// Alternatives for a specific panel test, independent of collection membership.
const stretchDemo = "/collections/iridescent-stretch-fabric/#stretch-demo";
const holographicKnits = "/applications/holographic-fabric-wholesale/#holographic-warp-knits";
const metallicKnits = "/collections/metallic-spandex-fabric/#metallic-warp-knits";
const danceSwatches = "/applications/dancewear-fabric-supplier/#dancewear-samples";
export const sampleComparisonLinks = {
  H2013090102: [stretchDemo, "See stretch photos and video for H2013120107"],
  H2013120107: [stretchDemo, "See stretch photos and video for H2013120107"],
  H2013120103: [holographicKnits, "Compare gradient dots with holographic rainbow bands"],
  H2013090104: [holographicKnits, "Compare fine and mixed-size holographic dots"],
  H2015030135: [danceSwatches, "Choose a stretch base under a dance skirt overlay"],
  H2017030103: [danceSwatches, "Check coverage and recovery for a fitted dance panel"],
  H2017030107: [metallicKnits, "Compare metallic microdots at the same 195 GSM weight"],
  H2017030108: [metallicKnits, "Compare the smaller dots on metallic warp knit"],
  H2017030109: [holographicKnits, "See the holographic microdot sample H2017030107"],
  H2017030110: [metallicKnits, "Compare rainbow bands with broad mirror reflections"],
  H2017030112: [stretchDemo, "See how pink iridescent foil reflects light under tension"],
  H2017030113: ["/collections/iridescent-stretch-fabric/#compare", "Compare liquid metal folds with color-shifting stretch fabrics"],
};
