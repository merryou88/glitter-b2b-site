// The RFQ lookup is the authority for public codes. Persist only codes, never buyer information.
type Fabric = { sku: string; name: string; slug: string; sampleNote: string; stock: boolean; weight: string; width: string };
const products: Fabric[] = JSON.parse(document.getElementById("rfq-products")?.textContent || "[]");
const byCode = new Map(products.map(p => [p.sku, p]));
const key = "nixia:samples:v1";
const legacy = "nixia:catalog:samples";
const button = document.querySelector<HTMLButtonElement>("#open-list")!;
const dialog = document.querySelector<HTMLDialogElement>("#sample-list")!;
const list = document.getElementById("saved-fabrics")!;
const request = document.querySelector<HTMLButtonElement>("#list-request")!;
const browse = document.querySelector<HTMLAnchorElement>("#list-browse")!;
const choices = Array.from(document.querySelectorAll<HTMLInputElement>("[data-sample-choice]"));
const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-save-fabric]"));
const guide = document.querySelector<HTMLElement>("[data-sample-guide]");
const path = guide?.dataset.samplePath || "sample-list";
let codes: string[] = [];

function valid(value: unknown) {
  return Array.isArray(value) ? [...new Set<string>(value)].filter(code => byCode.has(code)).slice(0, 3) : [];
}
function restore() {
  try {
    const stored = localStorage.getItem(key);
    const previous = sessionStorage.getItem(legacy);
    codes = valid(JSON.parse(stored ?? previous ?? "[]"));
    if (!stored && previous) localStorage.setItem(key, JSON.stringify(codes));
    if (previous) sessionStorage.removeItem(legacy);
  } catch { /* Storage may be blocked. Keep the current page usable. */ }
  render();
}

function save(next: string[], track = true) {
  const previous = codes;
  codes = valid(next);
  try { localStorage.setItem(key, JSON.stringify(codes)); } catch {}
  render();
  const added = codes.find(code => !previous.includes(code));
  if (track && added) (window as any).__nixiaMonitorTrack?.("sample_add", {
    product: added, selected_count: codes.length,
  });
  if (track) (window as any).__nixiaTrack?.("sample_selection_change", {
    sample_path: path, product_codes: codes.join(","), selected_count: codes.length,
  });
}
function remove(code: string) {
  save(codes.filter(value => value !== code));
}
function toggle(code: string) {
  if (codes.includes(code)) remove(code);
  else if (codes.length < 3) save([...codes, code]);
  else dialog.showModal();
}
function bindRequest(el: HTMLButtonElement) {
  el.dataset.rfqSelectedProducts = el.dataset.rfqSampleCodes = JSON.stringify(codes);
  el.dataset.rfqSku = codes.join(", ");
  el.disabled = !codes.length;
}
function removeButton(code: string, returnFocus: HTMLElement) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = "Remove";
  el.setAttribute("aria-label", "Remove " + code);
  el.onclick = () => { remove(code); returnFocus.focus({preventScroll:true}); };
  return el;
}
function render() {
  const items = codes.map(code => byCode.get(code)!);
  const full = codes.length === 3;
  button.hidden = !codes.length;
  button.textContent = "My samples (" + codes.length + ")";
  document.getElementById("list-status")!.textContent = full ? "3 of 3 selected. Remove one to add another fabric."
    : codes.length ? codes.length + " of 3 selected. International shipping is paid by the buyer." : "Choose up to three fabrics to compare or request together.";
  list.replaceChildren(...items.map(item => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = "/products/" + item.slug + "/";
    link.textContent = item.sku + " · " + item.name;
    const note = document.createElement("span");
    note.textContent = [item.weight, item.width, item.sampleNote].join(" · ");
    li.append(link, removeButton(item.sku, document.getElementById("close-list")!), note);
    return li;
  }));
  browse.href = items.length > 1 ? "/products/#sample-comparison" : "/products/";
  browse.textContent = items.length > 1 ? "Compare selected fabrics" : "Browse fabrics";
  bindRequest(request);
  for (const input of choices) {
    input.checked = codes.includes(input.value);
    input.disabled = full && !input.checked;
    input.closest("tr")?.classList.toggle("is-selected", input.checked);
    input.parentElement!.hidden = false;
  }
  for (const el of toggles) {
    const active = codes.includes(el.dataset.saveFabric!);
    el.hidden = false;
    el.setAttribute("aria-pressed", String(active));
    el.textContent = active ? "✓ Added · Remove" : full ? "List full · Review" : "+ Add to sample list";
  }
  const catalog = document.getElementById("selection");
  if (catalog) {
    catalog.hidden = !codes.length;
    document.getElementById("selection-count")!.textContent = codes.length + " / 3 selected";
    document.getElementById("compare")!.textContent = codes.length === 1 ? "Review" : "Compare";
    bindRequest(document.querySelector<HTMLButtonElement>("#request-set")!);
  }
  const application = document.querySelector<HTMLButtonElement>("#dance-sample-request");
  if (application) {
    bindRequest(application);
    const clear = document.querySelector<HTMLButtonElement>("#dance-sample-clear")!;
    clear.disabled = !items.length;
    document.getElementById("dance-selection-count")!.textContent = items.length
      ? items.length + (items.length === 1 ? " fabric selected" : " fabrics selected") : "Select up to 3 fabrics";
    document.getElementById("dance-selection-list")!.replaceChildren(...items.map(item => {
      const li = document.createElement("li");
      li.append(item.sku + " ", removeButton(item.sku, document.getElementById("dance-selection-count")!));
      return li;
    }));
    const custom = items.filter(item => !item.stock).map(item => item.sku);
    document.getElementById("dance-selection-policy")!.textContent = items.length ? [
      items.some(item => item.stock) ? "Standard stock swatches are free and take 1–3 working days to prepare. Custom samples carry a fee." : "",
      custom.length ? "Custom samples for " + custom.join(", ") + " carry a fee and take 3–5 calendar days after confirmation." : "",
      full ? "Remove a fabric to choose another." : "",
    ].filter(Boolean).join(" ") : "Select a fabric to review its sample terms.";
  }
}
// Astro also bundles shared component scripts on standalone pages without a sample list.
if (button && dialog) {
  choices.forEach(input => input.addEventListener("change", () => toggle(input.value)));
  toggles.forEach(el => el.onclick = () => toggle(el.dataset.saveFabric!));
  document.querySelectorAll<HTMLElement>("[data-sample-enhanced]").forEach(el => el.hidden = false);
  document.getElementById("dance-sample-clear")?.addEventListener("click", () => {save([]); choices[0]?.focus();});
  button.onclick = () => dialog.showModal();
  document.getElementById("close-list")!.onclick = () => dialog.close();
  request.addEventListener("click", () => dialog.close(), {capture:true});
  browse.onclick = event => {
    if (!document.querySelector("#selection #compare")) return;
    event.preventDefault();
    dialog.close();
    if (codes.length > 1) document.getElementById("compare")!.click();
    else document.getElementById("catalog")?.scrollIntoView();
  };
  document.getElementById("rfq-form")?.addEventListener("nixia:samples-sent", event => {
    const sent = (event as CustomEvent<string[]>).detail;
    save(codes.filter(code => !sent.includes(code)), false);
  });
  window.addEventListener("pageshow", restore);
  window.addEventListener("storage", event => { if (!event.key || event.key === key) restore(); });
  restore();
}
export const samples = { remove, clear: () => save([]), codes: () => [...codes] };
