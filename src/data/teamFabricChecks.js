import { performanceProducts } from "./allProducts.js";

export const teamFabricChecks = [
  {
    sku: "H2013090102", name: "Smooth iridescent panels",
    use: "For a fitted bodice, pin the team trim across the sample. Stretch it to the pattern width, release it and check whether the seam lies flat and the color still matches the trim.",
    control: "Mark the top edge of the approved swatch. Compare the first piece and the swatch facing the same direction, then turn both under the same light to check the color shift.",
  },
  {
    sku: "H2013060101", name: "Full-print foil",
    use: "For a lighter 160 GSM front panel, sew a section with the actual lining. Check opacity at working stretch and look for breaks in the reflection along the stitch line.",
    control: "Agree on an acceptable level of foil coverage with a physical cutting. Review the center and both edges of the first piece against it before releasing the run.",
  },
  {
    sku: "H2013060102", name: "Rainbow stripes",
    use: "For a sleeve stripe that continues onto the bodice, mark the seam line on both patterns. Match the same stripe at the seam line, then stitch the join and check it with the arm raised.",
    control: "Ask for a ruler beside several repeats. Mark the stripe that must meet at the seam and agree on an alignment tolerance with the cutting team before bulk cutting.",
  },
  {
    sku: "H2013120102", name: "Blue-purple gradient",
    use: "For matching skirt panels, place the smallest and largest patterns over the same color band. Compare the color at the hem and waistband before approving the size run.",
    control: "Request a full-width photo with the fabric edges marked. Record the position of the color transition on the approved reference so a repeat order can be checked against it.",
  },
].map(check => {
  const product = performanceProducts.find(item => item.sku === check.sku);
  if (!product) throw new Error("Missing uniform fabric " + check.sku);
  return { ...check, product };
});
