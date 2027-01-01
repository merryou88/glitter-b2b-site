import { samples } from "./sampleList";
const root = document.querySelector<HTMLElement>("#catalog")!;
const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
const grid = get("#product-grid");
const search = get<HTMLInputElement>("#catalog-search");
const sort = get<HTMLSelectElement>("#catalog-sort");
const panel = get("#filter-panel");
const filters = Array.from(panel.querySelectorAll("input"));
const drawer = get<HTMLDialogElement>("#filter-drawer");
const desktop = get("#desktop-filters");
const narrow = matchMedia("(max-width: 968px)");
const cards = Array.from(grid.querySelectorAll<HTMLElement>(".product-card"), card => ({
  card,
  sku: card.dataset.sku!,
  specs: JSON.parse(card.dataset.compare!) as Record<string, string>,
  facets: JSON.parse(card.dataset.facets!) as Record<string, string[]>,
  text: card.dataset.search!,
  moq: Number(card.dataset.moq || Infinity),
}));
let lastSort = "default";
let pendingFilter: number | undefined;
let results = 0;
function trackFilter() {
  window.clearTimeout(pendingFilter);
  pendingFilter = undefined;
  (window as any).__nixiaMonitorTrack?.(results ? "catalog_filter" : "catalog_empty");
}
function applyFilters() {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  const checked = filters.filter(input => input.checked);
  const groups = [...new Set(checked.map(input => input.name))].map(name => ({
    name, values: checked.filter(input => input.name === name).map(input => input.value),
  }));
  if (lastSort !== sort.value) {
    lastSort = sort.value;
    const rank = (item: typeof cards[number]) => lastSort === "stock" ? Number(item.card.dataset.supply !== "in-stock")
      : lastSort === "moq" ? item.moq : 0;
    grid.append(...[...cards].sort((a,b) => rank(a) - rank(b)).map(item => item.card));
  }
  // Each count allows alternatives within its own group, keeping all other constraints.
  const counts = new Map<string, number>();
  let visible = 0;
  for (const item of cards) {
    const match = words.every(word => item.text.includes(word));
    const failed = groups.filter(group => !group.values.some(value => item.facets[group.name].includes(value)));
    const show = match && !failed.length;
    item.card.classList.toggle("is-hidden", !show);
    if (show) visible++;
    if (!match || failed.length > 1) continue;
    for (const [name, values] of Object.entries(item.facets)) {
      if (failed.length && failed[0].name !== name) continue;
      for (const value of values) {
        const id = name + ":" + value;
        counts.set(id, (counts.get(id) || 0) + 1);
      }
    }
  }
  results = visible;
  for (const input of filters) {
    const count = counts.get(input.name + ":" + input.value) || 0;
    input.nextElementSibling!.textContent = String(count);
    input.disabled = !input.checked && !count;
  }
  get("#catalog-empty").hidden = visible > 0;
  const result = visible + (visible === 1 ? " fabric" : " fabrics");
  get("#catalog-result-status").textContent = result + " found";
  get("#show-results").textContent = "View " + result;
  get("#open-filters").textContent = checked.length ? "Filters (" + checked.length + ")" : "Filters";
  get("#active-filters").hidden = !checked.length && !search.value && sort.value === "default";
  get("#filter-chips").replaceChildren(...checked.map(input => {
    const button = document.createElement("button");
    button.textContent = input.value + " ×";
    button.setAttribute("aria-label", "Remove " + input.value);
    button.onclick = () => {
      input.checked = false;
      applyFilters();
      trackFilter();
      (get("#filter-chips").querySelector("button") || search).focus({preventScroll:true});
    };
    return button;
  }));
}

function reset() {
  window.clearTimeout(pendingFilter);
  pendingFilter = undefined;
  filters.forEach(input => input.checked = false);
  search.value = "";
  sort.value = "default";
  applyFilters();
  if (!drawer.open) search.focus();
}
for (const id of ["#catalog-reset", "#drawer-reset", "#empty-reset"]) get(id).onclick = reset;
panel.onchange = () => { applyFilters(); trackFilter(); };
sort.onchange = applyFilters;
search.oninput = () => {
  applyFilters();
  window.clearTimeout(pendingFilter);
  pendingFilter = search.value.trim() ? window.setTimeout(trackFilter, 500) : undefined;
};
window.addEventListener("pagehide", () => { if (pendingFilter !== undefined) trackFilter(); });
function moveFilters() {
  if (drawer.open) drawer.close();
  (narrow.matches ? get("#drawer-body") : desktop).append(panel);
  desktop.hidden = narrow.matches;
}
narrow.addEventListener("change", moveFilters);
moveFilters();
get("#open-filters").onclick = () => drawer.showModal();
get("#close-filters").onclick = get("#show-results").onclick = () => drawer.close();

const comparison = get<HTMLDialogElement>("#comparison");
const request = get<HTMLButtonElement>("#request-set");
const byCode = new Map(cards.map(card => [card.sku, card]));
const selected = () => samples.codes().map(code => byCode.get(code)!);

function renderComparison() {
  const items = selected();
  const table = get<HTMLTableElement>("#comparison-table");
  table.replaceChildren();
  const header = table.createTHead().insertRow();
  const lead = document.createElement("th");
  lead.textContent = "Fabric";
  header.append(lead);
  for (const item of items) {
    const cell = document.createElement("th");
    cell.scope = "col";
    const image = new Image();
    image.src = item.card.querySelector("img")?.currentSrc || item.card.querySelector("img")?.src || "";
    image.alt = "";
    const link = document.createElement("a");
    link.href = item.card.querySelector("a")!.href;
    link.textContent = item.sku;
    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + item.sku);
    remove.onclick = () => {
      samples.remove(item.sku);
      if (selected().length) {
        renderComparison();
        get("#close-compare").focus();
      } else comparison.close();
    };
    cell.append(image, link, remove);
    header.append(cell);
  }
  const body = table.createTBody();
  Object.keys(items[0].specs).forEach(label => {
    const row = body.insertRow();
    const title = document.createElement("th");
    title.scope = "row";
    title.textContent = label;
    row.append(title);
    for (const item of items) row.insertCell().textContent = item.specs[label] || "—";
  });
}
const scroller = get(".comparison-scroll");
function updateHint() {
  get("#compare-hint").hidden = scroller.scrollWidth <= scroller.clientWidth + 1;
}
new ResizeObserver(updateHint).observe(get("#comparison-table"));
get("#compare").onclick = () => {
  renderComparison();
  comparison.showModal();
  const codes = samples.codes();
  if (codes.length >= 2) (window as any).__nixiaMonitorTrack?.("sample_compare", { product: codes.join(",") });
  scroller.scrollTo(0, 0);
  updateHint();
};
get("#close-compare").onclick = () => comparison.close();
get("#clear-set").onclick = () => {
  comparison.close();
  samples.clear();
  search.focus();
};
get("#compare-request").onclick = () => { comparison.close(); request.click(); };
get(".catalog-toolbar").hidden = false;
// Consume the shortcut once so removing the filter also survives a reload.
function openCatalogShortcut() {
  const filter = location.hash === "#in-stock" ? ["supply", "In stock"]
    : location.hash === "#four-way-stretch" ? ["stretch", "4-way stretch"] : null;
  if (!filter) return;
  search.value = "";
  sort.value = "default";
  filters.forEach(input => input.checked = input.name === filter[0] && input.value === filter[1]);
  applyFilters();
  trackFilter();
  history.replaceState(history.state, "", "#catalog");
  get("#in-stock").scrollIntoView();
}
window.addEventListener("hashchange", openCatalogShortcut);
window.addEventListener("pageshow", applyFilters);
applyFilters();
openCatalogShortcut();
if (location.hash === "#sample-comparison" && selected().length) get("#compare").click();
window.addEventListener("storage", () => {
  if (!comparison.open) return;
  if (selected().length) renderComparison();
  else comparison.close();
});

// Keep each fabric's weight question separate from the regular inquiry draft.
const weightQuestion = "Could you please confirm the fabric weight (GSM) for this product?";
const drafts = new Map<string, string>();
let currentWeightSku = "";
const message = document.querySelector<HTMLTextAreaElement>("#rfq-message");
const priority = document.getElementById("rfq-priority");
const messageField = message?.closest<HTMLElement>(".rfq-field");
if (message && priority && messageField) {
  // The shared modal sets the product and arranges fields before the click bubbles here.
  document.addEventListener("click", event => {
    const trigger = event.target instanceof Element && event.target.closest<HTMLElement>("[data-rfq-open]");
    if (!trigger || trigger.matches(":disabled,[aria-disabled=true]")) return;
    const sku = trigger.dataset.weightSku || "";
    if (sku !== currentWeightSku) {
      drafts.set(currentWeightSku, message.value);
      currentWeightSku = sku;
      message.value = drafts.get(sku) ?? (sku ? weightQuestion : "");
    }
    if (sku) priority.prepend(messageField);
  });
}
