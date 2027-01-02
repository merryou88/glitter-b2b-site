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
  } else if (!weight && width.includes("/")) {
    details = `It contains ${material}. Confirm weight and usable width (listed as ${width}) before ordering.`;
  } else if (width.includes("/")) {
    details = `The fabric contains ${material}. Confirm the usable width before cutting (listed as ${width}).`;
  } else if (!weight) {
    details += " Confirm the weight before ordering.";
  }
  const terms = inStock
    ? "The stock MOQ is 50m. Confirm availability for your preferred color. Standard color cards and small swatches are free. Only custom samples carry a fee."
    : "The made-to-order MOQ is 200 meters. Standard color cards and small swatches are free. Only custom samples carry a fee.";
  return [intro, details, terms].join(" ");
}
