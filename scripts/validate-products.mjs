import { getRelatedProducts, sampleComparisons } from "../src/data/productRecommendations.js";
import fs from "node:fs";
import path from "node:path";
import { performanceProducts } from "../src/data/allProducts.js";

const root = process.cwd();
const errors = [];

const publicPath = (url) =>
  path.join(root, "public", decodeURI(url).replace(/^\/+/, ""));

const checkAsset = (label, url) => {
  if (!url || !fs.existsSync(publicPath(url))) {
    errors.push(`${label}: missing asset ${url || "(empty)"}`);
  }
};

const normalizeBase = (file) =>
  file.replace(/\.(png|jpe?g|webp)$/i, "").toLowerCase();

const requiredFields = [
  "slug",
  "title",
  "metaTitle",
  "metaDesc",
  "mainImageUrl",
  "mainImageAlt",
  "galleryMainPath",
  "galleryImages",
  "detailImagePath",
  "specs",
  "specTable",
  "b2bTable",
  "applications",
  "faqList",
];

const slugs = new Set();
const titles = new Set();

for (const product of performanceProducts) {
  if (product.sku === "H2013090102") {
    const composition = "92% Polyester, 8% Spandex";
    if (product.specs.baseMaterial !== composition || product.specTable.find(row => row.label === "Material")?.value !== composition)
      errors.push(product.sku + ": expected " + composition);
  }
  const expectedMoq = product.inStock ? "50m" : "200m";
  for (const [label, value] of [
    ["specs", product.specs.moq],
    ["specTable", product.specTable.find((row) => row.label === "MOQ")?.value],
    ["b2bTable", product.b2bTable.find((row) => row.label === "MOQ")?.value],
  ]) {
    if (value !== expectedMoq) errors.push(`${product.slug}: ${label} MOQ must be ${expectedMoq}`);
  }
  if (/\b(?:109|219)\s*(?:yd|yards)\b/i.test(JSON.stringify(product))) {
    errors.push(`${product.slug}: obsolete MOQ in product content`);
  }

  if (slugs.has(product.slug)) errors.push(`${product.slug}: duplicate slug`);
  if (titles.has(product.title)) errors.push(`${product.slug}: duplicate title`);
  slugs.add(product.slug);
  titles.add(product.title);

  for (const field of requiredFields) {
    if (product[field] === undefined || product[field] === null) {
      errors.push(`${product.slug}: missing field ${field}`);
    }
  }

  checkAsset(`${product.slug} main image`, product.mainImageUrl);
  checkAsset(`${product.slug} WebP main image`, product.mainImageWebp);

  const note = sampleComparisons[product.sku];
  if (note) {
    const targets = getRelatedProducts(product, performanceProducts).map(item => item.sku);
    const mentions = note.match(/H[0-9]{10}/g) ?? [];
    if (!mentions.length || mentions.some(sku => !targets.includes(sku))) {
      errors.push(product.sku + ": comparison must point to a related fabric card");
    }
  }

  const galleryAlts = new Set();
  for (const file of product.galleryImages ?? []) {
    const src = product.galleryMainPath + file;
    const alt = product.imageList?.find(item => item.src === src || item.webp === src)?.alt?.trim();
    if (!alt || galleryAlts.has(alt)) errors.push(product.sku + ": missing or repeated gallery alt for " + file);
    galleryAlts.add(alt);
    checkAsset(`${product.slug} gallery image`, `${product.galleryMainPath}${file}`);
  }

  const galleryDir = publicPath(product.galleryMainPath);
  if (fs.existsSync(galleryDir)) {
    const mainFiles = fs.readdirSync(galleryDir).map((file) => file.toLowerCase());
    const hasNumberedMain = mainFiles.some((file) => /^1\.(jpe?g|png|webp)$/.test(file));
    const usesMain01 =
      /\/main01\.(jpe?g|png|webp)$/i.test(product.mainImageUrl ?? "") ||
      /\/main01\.(jpe?g|png|webp)$/i.test(product.mainImageWebp ?? "") ||
      (product.galleryImages ?? []).some((file) => /^main01\.(jpe?g|png|webp)$/i.test(file));

    if (hasNumberedMain && usesMain01) {
      errors.push(`${product.slug}: use main/1 instead of main/main01 when both exist`);
    }
  }

  for (const file of product.detailImages ?? []) {
    if (!product.detailImageAlts?.[file]?.trim()) errors.push(product.sku + ": missing detail alt for " + file);
    checkAsset(`${product.slug} detail image`, `${product.detailImagePath}${file}`);
  }

  if (product.video) {
    checkAsset(`${product.slug} video`, product.video.src);
    checkAsset(
      `${product.slug} video poster`,
      `${product.galleryMainPath}${product.video.poster}`,
    );
  }

  const appDir = path.join(root, "public", "images", "products", product.slug, "application");
  if (fs.existsSync(appDir)) {
    const appFiles = fs
      .readdirSync(appDir)
      .filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
    const appGroups = new Map();

    for (const file of appFiles) {
      const base = normalizeBase(file);
      const group = appGroups.get(base) ?? { raster: 0, webp: 0 };
      if (/\.webp$/i.test(file)) group.webp += 1;
      else group.raster += 1;
      appGroups.set(base, group);
    }

    for (const [base, group] of appGroups) {
      if (group.raster > 1) {
        errors.push(`${product.slug} application image ${base}: duplicate raster files`);
      }
      if (group.webp > 1) {
        errors.push(`${product.slug} application image ${base}: duplicate WebP files`);
      }
    }
  }

  const pagePath = path.join(root, "dist", "products", product.slug, "index.html");
  if (!fs.existsSync(pagePath)) {
    errors.push(`${product.slug}: built page is missing`);
    continue;
  }

  const html = fs.readFileSync(pagePath, "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const idCounts = new Map();
  for (const id of ids) idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  for (const [id, count] of idCounts) {
    if (count > 1) errors.push(`${product.slug}: duplicate HTML id ${id}`);
  }

  if ((product.detailImages?.length ?? 0) > 0 && !html.includes(product.detailImages[0])) {
    errors.push(`${product.slug}: configured detail images are not rendered`);
  }

  const builtAssetUrls = [
    ...html.matchAll(/\/images\/[^"'<>]*?\.(?:jpg|jpeg|png|webp|mp4)/gi),
  ].map((match) => decodeURI(match[0]));
  for (const url of new Set(builtAssetUrls)) {
    if (!fs.existsSync(publicPath(url))) {
      errors.push(`${product.slug}: built page references missing asset ${url}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Product validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Product validation passed: ${performanceProducts.length} public product(s) checked.`);
