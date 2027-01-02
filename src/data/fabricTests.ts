import { performanceProducts } from "./allProducts.js";

// Publish only reviewed, lot-specific measurements with a public supporting record.
export type FabricTest = {
  sku: string; date: string; lot: string; color: string; method: string;
  metric: string; result: string; evidencePath: string;
};
export const fabricTests: FabricTest[] = [];

for (const test of fabricTests) {
  const fields = [test.lot, test.color, test.method, test.metric, test.result];
  if (!performanceProducts.some(p => p.sku === test.sku) || fields.some(v => !v?.trim()) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(test.date) || !Number.isFinite(Date.parse(test.date)) ||
      new Date(test.date).toISOString().slice(0,10) !== test.date ||
      !/^\/[a-zA-Z0-9][a-zA-Z0-9_./-]*$/.test(test.evidencePath) || test.evidencePath.includes("..")) {
    throw new Error("Incomplete fabric test record for " + test.sku);
  }
}
