/* Custom design page — reference design pre-fill + example designs */
// Runs once the product list is ready (from products.js or your Google Sheet)
SSJ.ready.then(function () {
  "use strict";
  const { $, $$, esc, I, IMG, SRC, getProduct, catLabel, productUrl, absUrl, Wish, initReveal } = SSJ;

  const box = $("#ref-box");
  function setRef(id, scroll) {
    const p = getProduct(id); if (!p) return;
    box.hidden = false;
    box.innerHTML = `<div class="wish-item" style="grid-template-columns:64px 1fr auto;background:var(--ivory-100)">
        <img src="${SRC(p.images[0])}" alt="" style="width:64px;height:64px">
        <div><small class="gold-ink">YOUR REFERENCE DESIGN</small><strong style="display:block;font-family:var(--f-display);font-size:1.15rem;color:var(--maroon-700)">${esc(p.name)}</strong></div>
        <button type="button" class="icon-btn" id="ref-clear" aria-label="Remove reference design">${I.close}</button></div>
      <input type="hidden" name="reference_design" value="${esc(p.name)} (${esc(absUrl(productUrl(p)))})">`;
    const msg = $("#cd-msg");
    if (!msg.value) msg.value = `Based on "${p.name}" (code ${p.id.toUpperCase()}). Quantity: ___ pieces. Changes needed: `;
    $("#ref-clear").addEventListener("click", () => { box.hidden = true; box.innerHTML = ""; });
    if (scroll) $("#enquiry").scrollIntoView({ behavior: SSJ.reduceMotion ? "auto" : "smooth" });
  }
  const ref = new URLSearchParams(location.search).get("ref");
  if (ref) setRef(ref, false);

  const picks = ["jali-medallion-set", "sapphire-tikka-set", "rose-flower-set", "emerald-geometric-set", "pearl-square-rani-haar", "ruby-emerald-drop-set", "ruby-pearl-wave-set", "ivory-fringe-set"];
  $("#examples").innerHTML = picks.map(getProduct).filter(Boolean).map((p) => `
    <article class="card">
      <div class="card__media"><img src="${SRC(p.images[0])}" alt="${esc(p.name)}" loading="lazy"></div>
      <div class="card__body">
        <span class="card__cat">${esc(catLabel(p.category))}</span>
        <h3 class="card__name" style="font-size:1.1rem">${esc(p.name)}</h3>
        <button class="btn btn-outline btn-sm mt-1" data-use-ref="${p.id}" style="position:relative;z-index:2">${I.pencil} Use as my base design</button>
      </div></article>`).join("");
  $("#examples").addEventListener("click", (e) => { const b = e.target.closest("[data-use-ref]"); if (b) setRef(b.dataset.useRef, true); });

  // contact values for elements in this page
  $$("[data-cfg='customOrderTime']").forEach((el) => (el.innerHTML = SSJ.ph(SITE.customOrderTime)));
  $$("[data-cfg='paymentTerms']").forEach((el) => (el.innerHTML = SSJ.ph(SITE.paymentTerms)));
  initReveal();
});
