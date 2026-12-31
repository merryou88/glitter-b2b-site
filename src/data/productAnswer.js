// Keep individually edited answers and derive the remaining summaries from the catalog.
export function productAnswer(product) {
  if (product.directAnswer?.trim()) return product.directAnswer.trim();

  const { sku, title, specs, applications, inStock } = product;
  const style = title.split(" for ")[0].toLowerCase().replace("40d ", "40D ");
  const uses = applications.slice(0, 2).join(" and ").toLowerCase();
  const width = specs.width.replace(/("| in)$/, " inches");
  const material = specs.baseMaterial.toLowerCase().replace(/(?:,? | \/ )(?=\d+%)/, " and ");
  const weight = specs.weight === "To be confirmed" ? "" : specs.weight + " ";
  const intro = `Nixia Fabric supplies ${sku}, ${weight}${style} for ${uses}.`;
  let details = `The fabric is ${width} wide and contains ${material}.`;
  if (material === "denim") {
    details = `The denim is ${width} wide. Confirm fiber content and weight before ordering.`;
  } else if (material.includes("to be confirmed")) {
    details = `The fabric is ${width} wide. Confirm the fiber content before ordering.`;
  } else if (material.endsWith(" face")) {
    details = `The fabric is ${width} wide with a ${material}.`;
  } else if (width.includes("/")) {
    details = `The fabric contains ${material}. Confirm the usable width before cutting (listed as ${width}).`;
  } else if (!weight) {
    details += " Confirm the weight before ordering.";
  }
  const terms = inStock
    ? "The MOQ is 50 meters for stock and 200 meters for custom orders. Free stock swatches take 1–3 working days to prepare."
    : "The made-to-order MOQ is 200 meters. Paid custom samples take 3–5 calendar days to prepare after confirmation.";
  return [intro, details, terms].join(" ");
}
