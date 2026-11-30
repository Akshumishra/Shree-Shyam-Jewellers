/* Product detail page — gallery with zoom, details, WhatsApp ordering, related products */
// Runs once the product list is ready (from products.js or your Google Sheet)
SSJ.ready.then(function () {
  "use strict";
  const { $, $$, esc, I, IMG, SRC, ph, productCard, priceHTML, isLimited, waCta, getProduct, catLabel, productUrl, absUrl, waLink, waProductMsg, badgeClass, Wish, toast, openLightbox, initReveal, initCarousel } = SSJ;

  const id = new URLSearchParams(location.search).get("id");
  const p = getProduct(id);
  const root = $("#pdp");

  if (!p) {
    root.innerHTML = `<div class="empty-state mt-3"><h3>We couldn't find that design</h3><p class="muted">It may have been renamed or sold out. Browse the collection, or ask us to make it for you.</p>
      <div class="flex-cta" style="justify-content:center"><a href="shop.html" class="btn btn-maroon">Browse collection</a><a href="custom-design.html" class="btn btn-gold">✦ Request a design</a></div></div>`;
    $("#related-wrap").closest("section").hidden = true;
    return;
  }

  /* SEO: title + description for this product */
  document.title = `${p.name}${p.limited ? "" : " (Wholesale)"} | Shree Shyam Jewellers`;
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = `${p.name}: ${p.description} Order on WhatsApp from Shree Shyam Jewellers, Jaipur.`;
  const ogt = document.querySelector('meta[property="og:title"]'); if (ogt) ogt.content = p.name + " — Shree Shyam Jewellers";

  const imgs = p.images.map((f) => SRC(f));
  const D = Object.assign({}, PRODUCT_DEFAULTS, p.details || {});
  const variants = p.variantGroup ? PRODUCTS.filter((x) => x.variantGroup === p.variantGroup) : [];
  const custMsg = `Hi ${SITE.name}! 🙏 I'd like a custom version of *${p.name}* (code: ${p.id.toUpperCase()}).\nQuantity: ___ pieces (100+)\nChanges needed: (colour / size / length / finish…)\n\n${absUrl(productUrl(p))}`;
  const lim = isLimited(p);
  const MIN = SITE.customDesignMinimum;

  $("#crumbs").insertAdjacentHTML("beforeend", (lim ? `<span>/</span><a href="limited-edition.html">Limited Edition</a>` : `<span>/</span><a href="shop.html?category=${p.category}">${esc(catLabel(p.category))}</a>`) + `<span>/</span><span aria-current="page" style="color:var(--ink)">${esc(p.name)}</span>`);

  root.innerHTML = `
  <div class="pdp">
    <div class="gallery${imgs.length > 1 ? " gallery--multi" : ""}">
      <div class="gallery__main" id="g-main" role="button" tabindex="0" aria-label="Open full-screen photos">
        <img id="g-img" src="${imgs[0]}" alt="${esc(p.name)}" fetchpriority="high">
        <div class="gallery__zoom" id="g-zoom"></div>
        <div class="card__badges">${p.badges.map((b) => `<span class="badge ${badgeClass(b)}">${esc(b)}</span>`).join("")}${SSJ.stockBadge(p)}</div>
        <span class="gallery__hint">${I.zoom} <span class="hint-text">Hover to zoom · tap to enlarge</span></span>
      </div>
      ${imgs.length > 1 ? `<div class="gallery__thumbs" role="tablist" aria-label="Product photos">${imgs.map((src, i) => `<button class="${i === 0 ? "is-active" : ""}" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${src}" alt=""></button>`).join("")}</div>` : ""}
    </div>

    <div class="pdp__info">
      <span class="pdp__cat">${lim ? "✦ Limited Edition · for individual buyers" : esc(catLabel(p.category)) + " · Wholesale"}</span>
      <h1>${esc(p.name)}</h1>
      <div class="pdp__price">${priceHTML(p)}${p.price == null ? `<span class="muted" style="font-size:.92rem">${lim ? "Message us for the price" : "Share your quantity on WhatsApp for wholesale rates"}</span>` : ""}</div>
      <p class="pdp__desc">${esc(p.description)}</p>
      <div class="pdp__includes">${p.includes.map((x) => `<span>✦ ${esc(x)}</span>`).join("")}</div>
      ${lim ? `<div class="notice">This is a <strong>Limited Edition</strong> piece for individual buyers. Buying for your business? See our <a href="shop.html" style="text-decoration:underline">wholesale catalogue</a>.</div>` : `<div class="callout-100 mb-2"><span class="callout-100__num">${MIN}+<small>PCS</small></span><div><strong>Custom designs on ${MIN}+ pieces per design</strong><span>Want this in another colour, size or finish? <a href="custom-design.html?ref=${p.id}">We'll make it for you.</a></span></div></div>`}
      ${variants.length > 1 ? `<div><strong style="font-size:.95rem">Also in this style:</strong><div class="variant-row">${variants.map((v) => `<a class="variant${v.id === p.id ? " is-current" : ""}" href="${productUrl(v)}" title="${esc(v.name)}" aria-label="${esc(v.name)}"${v.id === p.id ? ' aria-current="true"' : ""}><img src="${SRC(v.images[0])}" alt=""></a>`).join("")}</div></div>` : ""}

      <div class="pdp__actions" id="actions">
        <a class="btn btn-wa" href="${waLink(waProductMsg(p))}" target="_blank" rel="noopener">${I.wa} ${waCta(p)}</a>
        ${lim ? `<a class="btn btn-gold" data-tel>${I.phone} Call to order</a>` : `<a class="btn btn-gold" href="custom-design.html?ref=${p.id}">${I.pencil} Customise (${MIN}+ pcs)</a>`}
        <button class="btn btn-outline wish-btn" data-wish="${p.id}">${I.heart}<span class="wish-label">Add to Shortlist</span></button>
      </div>
      <button class="link-arrow" id="share-btn" type="button">${I.share} Share this design</button>

      <div class="mini-trust">
        <div>${I.truck}Delivery all over India</div>
        <div>${lim ? I.shield + "Quality checked" : I.pencil + "Custom on " + MIN + "+ pcs"}</div>
        <div>${I.wa}Order on WhatsApp</div>
      </div>

      <div class="accordion">
        <details open><summary>Product details</summary><div class="acc-body">
          <table class="spec-table"><tbody>
            <tr><th>Material</th><td>${ph(D.material)}</td></tr>
            <tr><th>Plating / finish</th><td>${ph(D.plating)}</td></tr>
            <tr><th>Weight & size</th><td>${ph(D.size)}</td></tr>
            <tr><th>Closure</th><td>${ph(D.closure)}</td></tr>
            <tr><th>Set includes</th><td>${esc(p.includes.join(", "))}</td></tr>
            <tr><th>Colours</th><td>${p.colours.map((c) => esc(COLOURS[c]?.label)).join(", ")}</td></tr>
            <tr><th>Perfect for</th><td>${p.occasions.map((o) => `<a href="shop.html?occasion=${o}" style="text-decoration:underline">${esc(OCCASIONS[o]?.label)}</a>`).join(", ")}</td></tr>
            <tr><th>Design code</th><td>${esc(p.id.toUpperCase())}</td></tr>
          </tbody></table>
          <p class="form-note mt-1">Imitation jewellery: designed to look like fine jewellery at an affordable price. Colours may look slightly different on different screens.</p>
        </div></details>
        <details><summary>Care instructions</summary><div class="acc-body"><ul>${D.care.map((c) => `<li>${esc(c)}</li>`).join("")}</ul><a class="link-arrow" href="guide.html#care">Full care guide ${I.arrow}</a></div></details>
        <details><summary>Delivery, payment & ${lim ? "exchange" : "repeat orders"}</summary><div class="acc-body"><ul>
          <li><span data-cfg="shipping"></span></li>
          <li>Delivery time: ${ph(SITE.deliveryTime)}</li>
          <li>Payment: details shared on WhatsApp when you confirm your order</li>
          ${lim ? `<li>Exchange: <span class="ph">[ADD YOUR EXCHANGE RULE, e.g. exchange within 3 days for damaged items with unboxing video]</span></li>` : `<li>Minimum order: ${ph(SITE.wholesaleMinimum)}</li><li>Repeat orders: just send us the design code <strong>${esc(p.id.toUpperCase())}</strong> and quantity on WhatsApp.</li>`}
        </ul><a class="link-arrow" href="${lim ? "shipping-policy.html" : "faq.html"}">${lim ? "Shipping policy" : "Business FAQs"} ${I.arrow}</a></div></details>
      </div>
    </div>
  </div>`;

  /* ---------- Gallery ---------- */
  const main = $("#g-main"), gImg = $("#g-img"), zoom = $("#g-zoom");
  let cur = 0;
  const setImg = (i) => {
    cur = (i + imgs.length) % imgs.length;
    gImg.style.opacity = 0;
    setTimeout(() => { gImg.src = imgs[cur]; gImg.style.opacity = 1; }, 150);
    $$(".gallery__thumbs button").forEach((b, n) => b.classList.toggle("is-active", n === cur));
  };
  $$(".gallery__thumbs button").forEach((b) => b.addEventListener("click", () => setImg(+b.dataset.i)));
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine) $(".hint-text").textContent = "Tap to enlarge";
  if (fine) {
    main.addEventListener("mousemove", (e) => {
      const r = main.getBoundingClientRect();
      zoom.style.backgroundImage = `url("${imgs[cur]}")`;
      zoom.style.backgroundPosition = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      main.classList.add("is-zooming");
    });
    main.addEventListener("mouseleave", () => main.classList.remove("is-zooming"));
  }
  const openLb = () => openLightbox(imgs, cur, p.name);
  main.addEventListener("click", openLb);
  main.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(); } });
  let sx = null;
  main.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  main.addEventListener("touchend", (e) => { if (sx == null || imgs.length < 2) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) { e.preventDefault(); setImg(cur + (dx < 0 ? 1 : -1)); } sx = null; });

  /* ---------- Share ---------- */
  $("#share-btn").addEventListener("click", async () => {
    const data = { title: p.name, text: `${p.name} — Shree Shyam Jewellers`, url: absUrl(productUrl(p)) };
    if (navigator.share) { try { await navigator.share(data); } catch {} return; }
    try { await navigator.clipboard.writeText(data.url); toast("Link copied — paste it anywhere to share!"); }
    catch { location.href = waLink(`${data.text}\n${data.url}`); }
  });

  /* ---------- Sticky mobile CTA ---------- */
  const sticky = $("#sticky-cta");
  sticky.innerHTML = `<button class="icon-btn wish-btn" data-wish="${p.id}" aria-label="Add to wishlist">${I.heart}</button>
    <a class="btn btn-gold" href="${SITE.phoneLink ? "tel:" + SITE.phoneLink : "contact.html"}">${I.phone} Call</a>
    <a class="btn btn-wa" href="${waLink(waProductMsg(p))}" target="_blank" rel="noopener">${I.wa} ${lim ? "Order" : "Enquire"}</a>`;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      const show = !e.isIntersecting && e.boundingClientRect.top < 0;
      sticky.classList.toggle("is-visible", show);
      document.body.classList.toggle("has-sticky-cta", show && window.innerWidth < 960);
    }).observe($("#actions"));
  }

  /* ---------- Custom CTA (wholesale products only) ---------- */
  if (lim) $("#custom-band").hidden = true;
  $("#custom-cta").innerHTML = `<a class="btn btn-gold" href="custom-design.html?ref=${p.id}">✦ Custom design enquiry</a><a class="btn btn-outline" href="${waLink(custMsg)}" target="_blank" rel="noopener">${I.wa} Discuss on WhatsApp</a>`;
  $("#custom-cta").style.justifyContent = "center";

  /* ---------- You may also like ---------- */
  const score = (x) => (x.category === p.category ? 3 : 0) + x.colours.filter((c) => p.colours.includes(c)).length + x.occasions.filter((o) => p.occasions.includes(o)).length * 0.5 + (x.variantGroup && x.variantGroup === p.variantGroup ? 2 : 0);
  const related = PRODUCTS.filter((x) => x.id !== p.id && !!x.limited === lim).sort((a, b) => score(b) - score(a)).slice(0, 8);
  $("#related").innerHTML = related.map((x) => productCard(x, { reveal: false })).join("");

  // contact placeholders inside the template
  $$("[data-cfg='shipping']", root).forEach((el) => {
    el.innerHTML = ph(SITE.shipsAllIndia === true ? "We deliver all over India" : SITE.shipsAllIndia === false ? "[ADD YOUR DELIVERY AREA]" : "[CONFIRM: Do you ship all over India?]");
  });

  $$("[data-tel]", root).forEach((a) => (a.href = SITE.phoneLink ? "tel:" + SITE.phoneLink : "contact.html"));
  Wish.sync();
  initCarousel($("#related-wrap"));
  initReveal();
});
