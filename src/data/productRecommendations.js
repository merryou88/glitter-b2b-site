// Editorial comparisons, keyed by current product SKU. These are alternatives
// to compare by sample, not claims of equivalent performance or buying history.
// Keep choices independent of catalog order; review them when adding products.
export const relatedProductSkus = {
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
  H2013090101: ['H2013120105', 'H2013120101', 'H2015030103'],
  // Nylon-spandex finishes first; third choices compare a different surface/base.
  H2015030102: ['H2015030101', 'H2015030103', 'H2013120106'],
  H2015030101: ['H2015030102', 'H2015030103', 'H2013120101'],
  H2015030103: ['H2015030110', 'H2015030102', 'H2015030105'],
  H2015030110: ['H2015030103', 'H2015030101', 'H2015030105'],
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
