// Keep the rendered order and the mobile labels in sync across buyer guides.
const findRowValue = (rows, labels) =>
  rows?.find(row => labels.includes(row.label.toLowerCase()))?.value;

export const productMoq = product =>
  findRowValue(product.specTable, ["moq"]) || findRowValue(product.b2bTable, ["moq"]) || product.specs.moq;

export const surfaceEffect = product =>
  findRowValue(product.specTable, ["surface effect", "surface finish", "surface"]);

export const comparisonBase = product => product.specs.baseMaterial;

const fields = {
  SKU: product => product.sku,
  Effect: surfaceEffect,
  "Base fabric": comparisonBase,
  Width: product => product.specs.width,
  GSM: product => product.specs.weight,
  Stretch: product => findRowValue(product.specTable, ["stretch", "elasticity"]),
  MOQ: productMoq,
  "Stock status": product => product.stockStatus,
};

export const specColumns = Object.keys(fields);
export const comparisonSpecs = product =>
  specColumns.map(label => ({ label, value: fields[label](product) || "Confirm by sample" }));
