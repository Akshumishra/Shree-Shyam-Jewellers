/* Shop page — filters, sorting, search; state is kept in the URL so links can be shared */
// Runs once the product list is ready (from products.js or your Google Sheet)
SSJ.ready.then(function () {
  "use strict";
  const { $, $$, esc, I, productCard, Wish, initReveal, openLayer, closeLayer, searchProducts } = SSJ;
  // Wholesale catalogue = every product except the Limited Edition pieces (those live on limited-edition.html)
  const BASE = PRODUCTS.filter((p) => !p.limited);

  const PRICE_BANDS = {
    "under-500": { label: "Under ₹500", test: (p) => p.price != null && p.price < 500 },
    "500-1000": { label: "₹500 – ₹1,000", test: (p) => p.price != null && p.price >= 500 && p.price <= 1000 },
    "1000-2000": { label: "₹1,000 – ₹2,000", test: (p) => p.price != null && p.price > 1000 && p.price <= 2000 },
    "2000-plus": { label: "Above ₹2,000", test: (p) => p.price != null && p.price > 2000 },
    "on-request": { label: "Wholesale price on request", test: (p) => p.price == null },
  };
  const BADGES = { Bestseller: "Top sellers", "New Arrival": "New Arrivals", "Bridal Pick": "Bridal Range" };

  const GROUPS = {
    category: { opts: Object.fromEntries(Object.entries(CATEGORIES).map(([k, v]) => [k, v.label])), test: (p, v) => p.category === v },
    occasion: { opts: Object.fromEntries(Object.entries(OCCASIONS).map(([k, v]) => [k, v.label])), test: (p, v) => p.occasions.includes(v) },
    colour: { opts: Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, v.label])), test: (p, v) => p.colours.includes(v), swatch: true },
    price: { opts: Object.fromEntries(Object.entries(PRICE_BANDS).map(([k, v]) => [k, v.label])), test: (p, v) => PRICE_BANDS[v].test(p) },
    badge: { opts: BADGES, test: (p, v) => p.badges.includes(v) },
  };

  /* state from URL: ?category=floral&colour=ruby,emerald&q=pearl&sort=newest */
  const params = new URLSearchParams(location.search);
  const state = { q: params.get("q") || "", sort: params.get("sort") || "featured" };
  Object.keys(GROUPS).forEach((g) => (state[g] = new Set((params.get(g) || "").split(",").filter(Boolean))));

  // Match a product against every active filter group, optionally ignoring one group (for live counts)
  function matches(p, except, pool) {
    if (pool && !pool.has(p)) return false;
    return Object.entries(GROUPS).every(([g, def]) => g === except || !state[g].size || [...state[g]].some((v) => def.test(p, v)));
  }

  function buildFilters() {
    const pool = state.q ? new Set(searchProducts(state.q)) : null;
    Object.entries(GROUPS).forEach(([g, def]) => {
      const box = $(`[data-filter="${g}"]`);
      box.innerHTML = Object.entries(def.opts).map(([v, label]) => {
        const n = BASE.filter((p) => def.test(p, v) && matches(p, g, pool)).length;
        const sw = def.swatch ? `<span class="swatch" style="background:${COLOURS[v].swatch}"></span>` : "";
        return `<label class="check"><input type="checkbox" name="${g}" value="${esc(v)}" ${state[g].has(v) ? "checked" : ""} ${!n && !state[g].has(v) ? "disabled" : ""}>${sw}<span>${esc(label)}</span><span class="n">${n}</span></label>`;
      }).join("");
    });
  }

  function sortList(list) {
    const byDate = (a, b) => b.added.localeCompare(a.added);
    const s = state.sort;
    if (s === "newest") return list.sort(byDate);
    if (s === "bestseller") return list.sort((a, b) => b.badges.includes("Bestseller") - a.badges.includes("Bestseller") || byDate(a, b));
    if (s === "price-asc" || s === "price-desc") {
      const dir = s === "price-asc" ? 1 : -1;
      return list.sort((a, b) => (a.price == null) - (b.price == null) || (a.price - b.price) * dir);
    }
    return list; // featured = order in products.js
  }

  function render() {
    const pool = state.q ? new Set(searchProducts(state.q)) : null;
    let list = BASE.filter((p) => matches(p, null, pool));
    if (state.q && state.sort === "featured") list = searchProducts(state.q).filter((p) => list.includes(p));
    else list = sortList(list);

    $("#grid").innerHTML = list.map((p) => productCard(p)).join("");
    $("#empty").hidden = list.length > 0;
    $("#result-count").textContent = `${list.length} design${list.length === 1 ? "" : "s"}${state.q ? ` for “${state.q}”` : ""}`;

    // Active chips
    const chips = [];
    if (state.q) chips.push(`<button class="active-chip" data-remove="q">Search: ${esc(state.q)} ${I.close}</button>`);
    Object.entries(GROUPS).forEach(([g, def]) => state[g].forEach((v) => chips.push(`<button class="active-chip" data-remove="${g}" data-value="${esc(v)}">${esc(def.opts[v] || v)} ${I.close}</button>`)));
    $("#active-filters").innerHTML = chips.join("");
    const n = Object.keys(GROUPS).reduce((a, g) => a + state[g].size, 0);
    $("#filter-n").textContent = n ? `(${n})` : "";
    $("#apply-filters").textContent = `Show ${list.length} result${list.length === 1 ? "" : "s"}`;

    // Page title reflects a single category/occasion
    const one = (g) => (state[g].size === 1 ? [...state[g]][0] : null);
    const cat = one("category"), occ = one("occasion");
    $("#shop-title").textContent = cat ? CATEGORIES[cat].label : occ ? `${OCCASIONS[occ].label} Jewellery` : state.badge.size === 1 ? BADGES[[...state.badge][0]] : "Wholesale Catalogue";
    if (cat) $("#shop-sub").textContent = CATEGORIES[cat].blurb;
    document.title = `${$("#shop-title").textContent} | Shree Shyam Jewellers`;

    buildFilters();
    Wish.sync();
    initReveal($("#grid"));
    syncUrl();
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    Object.keys(GROUPS).forEach((g) => state[g].size && p.set(g, [...state[g]].join(",")));
    if (state.sort !== "featured") p.set("sort", state.sort);
    const qs = p.toString();
    history.replaceState(null, "", qs ? "?" + qs : location.pathname);
  }

  function clearAll() { state.q = ""; $("#shop-q").value = ""; Object.keys(GROUPS).forEach((g) => state[g].clear()); render(); }

  // Events
  $("#filter-form").addEventListener("change", (e) => {
    const t = e.target; if (!t.name) return;
    t.checked ? state[t.name].add(t.value) : state[t.name].delete(t.value);
    render();
  });
  $("#active-filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]"); if (!b) return;
    if (b.dataset.remove === "q") { state.q = ""; $("#shop-q").value = ""; } else state[b.dataset.remove].delete(b.dataset.value);
    render();
  });
  ["#clear-filters", "#clear-filters-2", "#empty-clear"].forEach((s) => $(s).addEventListener("click", clearAll));
  const sortSel = $("#sort"); sortSel.value = state.sort;
  sortSel.addEventListener("change", () => { state.sort = sortSel.value; render(); });
  const q = $("#shop-q"); q.value = state.q;
  let deb; q.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => { state.q = q.value.trim(); render(); }, 180); });

  const filters = $("#filters");
  const mobile = () => window.innerWidth < 1000;
  $("#open-filters").addEventListener("click", () => openLayer(filters));
  $$("[data-close-filters]").forEach((b) => b.addEventListener("click", () => { if (mobile()) closeLayer(filters); }));

  // Notice for the owner when no prices are set yet
  if (SITE.highlightPlaceholders && BASE.every((p) => p.price == null)) {
    $('[data-filter="price"]').insertAdjacentHTML("afterend", `<p class="form-note ph" style="margin-top:.5rem">Add prices in products.js to enable price filters & sorting.</p>`);
  }

  render();
});
