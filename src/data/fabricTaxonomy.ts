// Navigation groups only. Keep the source application and specification text on each product.
const groups = {
  "Dancewear & bodysuits": ["dancewear", "bodysuits", "performance bodysuits"],
  "Stage & performance": ["stage costumes", "performance outfits", "performance wear", "performance costumes", "show costumes", "concert outfits", "performance skirts", "performance dress", "costume leggings"],
  "Sports & gymnastics": ["gymnastics leotards", "figure skating dresses", "sportswear", "activewear", "yoga wear", "leggings"],
  "Fashion & dresses": ["dresses", "tops", "formalwear", "party slip dresses", "party wear", "lingerie", "t shirts", "skirts", "jackets", "jeans", "denim skirts", "shirts", "fitted dresses", "evening dresses", "summer dresses", "bridal wear"],
  "Swimwear & caps": ["swimwear", "swim caps", "bikini swimwear", "swimwear panels"],
  "Cosplay & carnival": ["cosplay", "carnival costumes", "festival & carnival costumes", "festival costumes", "mermaid skirts", "mermaid costumes"],
  "Décor & props": ["performance props", "backdrops", "event decoration"],
  "Panels, trims & linings": ["costume panels", "costume accessories", "garment linings", "jacket panels", "headwear", "garment panels", "decorative overlays", "accessories", "costume trim", "dress overlays", "skirt overlays", "sleeves", "costume accents"],
};
const key = (value: string) => value.trim().toLowerCase().replaceAll("-", " ");
export const catalogUses = (values: string[]) =>
  values.filter(value => !["bag panels", "footwear uppers"].includes(key(value)));

type Product = (typeof import("./allProducts.js").performanceProducts)[number];
export function catalogStretch(product: Product) {
  return product.specTable.find(row => ["Stretch", "Elasticity"].includes(row.label))?.value || "Check sample";
}

function stretchLabel(value: string) {
  if (/^(?:high stretch \/ )?4-way stretch/i.test(value)) return "4-way stretch";
  if (/^2-way stretch/i.test(value)) return "2-way stretch";
  if (value === "Lengthwise and crosswise stretch") return value;
  if (/^non-stretch$/i.test(value)) return "Non-stretch";
  if (/^slight stretch$/i.test(value)) return "Slight stretch";
  if (/^slight lengthwise/i.test(value)) return "More stretch across width";
  if (/^(elastic with|stretch mesh|stretch,)/i.test(value)) return "Stretch · direction unverified";
  return "Confirm by sample";
}

export const finishShortcuts = ["Metallic", "Iridescent", "Holographic"].map(effect => ({
  effect, id: effect.toLowerCase() + "-styles",
}));

export function buildCatalog(products: Product[]) {
  const labels = new Map(products.flatMap(p => catalogUses(p.applications).map(v => [key(v), v] as const)));
  const applications = Object.entries(groups).map(([name, keys]) => ({
    name, options: keys.map(k => labels.get(k)).filter((v): v is string => !!v),
  })).filter(group => group.options.length);
  const known = new Set(Object.values(groups).flat());
  const extra = [...labels].filter(([k]) => !known.has(k)).map(([, v]) => v);
  if (extra.length) applications.push({name: "Other uses", options: extra});

  const rows = products.map(p => {
    const uses = [...new Set([...p.applications, ...p.tags].map(v => labels.get(key(v))).filter((v): v is string => !!v))];
    const weight = /^(\d+(?:\.\d+)?)\s*GSM$/i.exec(p.specs.weight);
    const gsm = Number(weight?.[1]);
    const material = p.specs.baseMaterial;
    const base = [p.title.split(/ for /i)[0], material, p.specTable.find(row => row.label === "Base Fabric")?.value].join(" ").toLowerCase();
    const effect = [p.title, p.shortIntro, ...p.tags, ...p.specTable.filter(row => /^Surface/.test(row.label)).map(row => row.value)].join(" ").toLowerCase();
    return {
      application: [...uses, ...applications.filter(group => group.options.some(v => uses.includes(v))).map(group => group.name)],
      effect: ["Foil", ...finishShortcuts.map(link => link.effect)].filter(v => effect.includes(v.toLowerCase())),
      supply: [p.inStock ? "In stock" : "Made to order"],
      stretch: [stretchLabel(catalogStretch(p))],
      weight: [!weight ? "GSM unconfirmed" : gsm < 100 ? "Under 100 GSM" : gsm < 150 ? "100–149 GSM" : gsm < 200 ? "150–199 GSM" : "200 GSM and up"],
      fiber: ["Polyester", "Nylon", "Spandex", "Cotton"].filter(v => material.toLowerCase().includes(v.toLowerCase())),
      base: ["Mesh", "Knit", "Chiffon", "Tulle", "Denim", "Faux suede"].filter(v => base.includes(v.toLowerCase())),
    };
  });
  const names = {effect:"Finish", supply:"Supply", stretch:"Stretch", weight:"Weight", fiber:"Fiber content", base:"Fabric type"};
  const facets = Object.entries(names).map(([id, label]) => ({
    id, label, options: [...new Set(rows.flatMap(row => row[id as keyof typeof names]))].sort(),
  }));
  const weights = ["Under 100 GSM", "100–149 GSM", "150–199 GSM", "200 GSM and up", "GSM unconfirmed"];
  facets.find(facet => facet.id === "weight")!.options.sort((a,b) => weights.indexOf(a) - weights.indexOf(b));
  return { applications, facets, rows };
}
