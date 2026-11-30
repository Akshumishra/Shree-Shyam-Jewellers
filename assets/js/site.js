/* =====================================================================
   SHREE SHYAM JEWELLERS — SHARED SITE SCRIPT
   Builds the header/footer, search, wishlist, WhatsApp links, quick view,
   lightbox, forms and animations used on every page.
   You normally don't need to edit this file — edit config.js / products.js.
   ===================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IMG = "assets/images/site/";
  /* Image address: a file name in assets/images/site/, any https:// link,
     or a Google Drive share link (converted to a direct image link). */
  function SRC(f, w = 1200) {
    f = String(f || "").trim();
    if (!f) return "";
    const m = f.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]{20,})/) || f.match(/googleusercontent\.com\/d\/([\w-]{20,})/);
    // Drive photos are served through a free image CDN (images.weserv.nl): it fetches the photo from
    // your Drive once, caches it, compresses it and serves visitors fast. Backups are below.
    if (m) return `https://images.weserv.nl/?url=${encodeURIComponent(`https://drive.google.com/thumbnail?id=${m[1]}&sz=w1600`)}&w=${w}&output=webp&q=82&il`;
    if (/^https?:\/\//i.test(f)) return f;
    return IMG + f;
  }
  /* Picture for a banner / category / occasion: "product-id" uses that product's main photo,
     "product-id#2" its 2nd photo. Photos come from the product list (Google Sheet → Drive).
     If that product no longer exists, the first product's photo is used instead. */
  function productImage(ref, w = 1200) {
    ref = String(ref || "").trim();
    const [id, n] = ref.split("#");
    const p = PRODUCTS.find((x) => x.id === id.replace(/\.(jpe?g|png|webp)$/i, ""));
    if (p) return SRC(p.images[(+n || 1) - 1] || p.images[0], w);
    if (/^https?:\/\//i.test(ref)) return SRC(ref, w);
    return PRODUCTS[0] ? SRC(PRODUCTS[0].images[0], w) : "";
  }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Icons ---------- */
  const I = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 7h18M3 12h12M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 3h3.5l1.8 4.6-2.3 1.5a11 11 0 0 0 6.9 6.9l1.5-2.3L21 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 15 6-6 6 6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 9h4.5L21 12.5V16h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.4 3.2 7.9 7.5 9 4.3-1.1 7.5-4.6 7.5-9V6L12 3z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/></svg>',
  };

  /* SS monogram mark + wordmark */
  const MARK = `<img class="logo__mark" src="assets/images/logo-mark.svg" alt="" width="46" height="46">`; // SSJ monogram from the visiting card
  const LOGO = (light) => `<a href="index.html" class="logo${light ? " logo--light" : ""}" aria-label="Shree Shyam Jewellers — home">${MARK}<span class="logo__text"><span class="logo__name">SHREE SHYAM</span><span class="logo__sub">JEWELLERS</span></span></a>`;

  /* Mandala line-art generator (used as decoration) */
  function mandala(cls = "") {
    let p = "";
    const ring = (n, r, len, w, rot = 0) => {
      for (let i = 0; i < n; i++) {
        const a = (360 / n) * i + rot;
        p += `<path transform="rotate(${a} 200 200)" d="M200 ${200 - r} q ${w} ${-len / 2} 0 ${-len} q ${-w} ${len / 2} 0 ${len}z"/>`;
      }
    };
    ring(12, 40, 38, 13); ring(24, 84, 46, 9, 7.5); ring(16, 136, 54, 16); ring(32, 196, 30, 6, 5.6);
    let dots = "";
    for (let i = 0; i < 48; i++) { const a = (Math.PI * 2 * i) / 48; dots += `<circle cx="${200 + Math.cos(a) * 128}" cy="${200 + Math.sin(a) * 128}" r="1.6"/>`; }
    return `<svg class="${cls}" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="200" cy="200" r="34"/><circle cx="200" cy="200" r="80"/><circle cx="200" cy="200" r="130"/><circle cx="200" cy="200" r="194"/><circle cx="200" cy="200" r="198" stroke-dasharray="2 6"/>${p}<g fill="currentColor" stroke="none">${dots}</g></svg>`;
  }
  const ORNAMENT = '<svg class="ornament" viewBox="0 0 180 22" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M0 11h66M114 11h66"/><path d="M90 3l7 8-7 8-7-8z" fill="currentColor"/><circle cx="74" cy="11" r="2.4"/><circle cx="106" cy="11" r="2.4"/><path d="M78 11c3-5 6-5 8 0M94 11c2-5 5-5 8 0"/></svg>';

  /* ---------- Helpers ---------- */
  const hasPh = (t) => /\[[^\]]+\]/.test(String(t ?? ""));
  const ph = (t) => (hasPh(t) ? `<span class="ph">${esc(t)}</span>` : esc(t));
  const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
  const catLabel = (k) => (CATEGORIES[k] ? CATEGORIES[k].label : k);
  const productUrl = (p) => `product.html?id=${encodeURIComponent(p.id)}`;
  const absUrl = (rel) => {
    if (/^https?:/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname)) return new URL(rel, location.href).href;
    return SITE.siteUrl.replace(/\/$/, "") + "/" + rel;
  };
  const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const isLimited = (p) => !!p.limited;
  const priceText = (p) => (p.price != null ? rupees(p.price) : isLimited(p) ? "Price on request" : "Wholesale Price on Request");
  function priceHTML(p) {
    if (p.price == null) return `<span class="price price--ask">${priceText(p)}</span>`;
    return `<span class="price">${rupees(p.price)}</span>${p.mrp ? `<span class="price-mrp">${rupees(p.mrp)}</span>` : ""}${isLimited(p) ? "" : `<span class="muted" style="font-size:.8rem">wholesale</span>`}`;
  }
  function waLink(text) {
    const num = String(SITE.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  }
  const waProductMsg = (p) => isLimited(p)
    ? `Hi ${SITE.name}! 🙏\nI'd like to order *${p.name}* from your Limited Edition collection.\nCould you please share the price and availability?\n\n${absUrl(productUrl(p))}`
    : `Hi ${SITE.name}! 🙏\nI'm interested in *${p.name}* (code: ${p.id.toUpperCase()}) for wholesale.\nQuantity needed: ___ pieces (minimum 100 per design)\nPlease share the wholesale price and availability.\n\n${absUrl(productUrl(p))}`;
  const waCta = (p) => (isLimited(p) ? "Order on WhatsApp" : "Enquire on WhatsApp");
  const stockBadge = (p) => (p.availability ? `<span class="badge badge--stock${/out|sold/i.test(p.availability) ? " is-out" : ""}">${esc(p.availability)}</span>` : "");
  const badgeClass = (b) => ({ Bestseller: "badge--bestseller", "New Arrival": "badge--new", "Bridal Pick": "badge--bridal" }[b] || "");

  function productCard(p, opts = {}) {
    const alt = p.images[1] ? `<img class="img-alt" src="${SRC(p.images[1])}" alt="" loading="lazy" decoding="async">` : "";
    const sw = p.colours.slice(0, 4).map((c) => `<span class="swatch" style="background:${COLOURS[c]?.swatch}" title="${esc(COLOURS[c]?.label)}"></span>`).join("");
    return `<article class="card" ${opts.reveal !== false ? 'data-reveal' : ""}>
      <div class="card__media">
        <img src="${SRC(p.images[0])}" alt="${esc(p.name)} — ${esc(catLabel(p.category))}" loading="lazy" decoding="async" width="600" height="750">${alt}
        <div class="card__badges">${p.badges.map((b) => `<span class="badge ${badgeClass(b)}">${esc(b)}</span>`).join("")}${stockBadge(p)}</div>
        <button class="card__wish wish-btn" data-wish="${p.id}" aria-label="Add ${esc(p.name)} to shortlist" aria-pressed="false">${I.heart}</button>
        <button class="card__quick" data-quick="${p.id}" aria-label="Quick view: ${esc(p.name)}">${I.eye}<span>Quick view</span></button>
      </div>
      <div class="card__body">
        <span class="card__cat">${isLimited(p) ? "✦ Limited Edition" : esc(catLabel(p.category))}</span>
        <h3 class="card__name"><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
        <div class="card__swatches">${sw}</div>
        <div class="card__price">${priceHTML(p)}</div>
        <a class="card__wa" href="${waLink(waProductMsg(p))}" target="_blank" rel="noopener" aria-label="${waCta(p)}: ${esc(p.name)}">${I.wa}<span>${isLimited(p) ? "Order" : "Enquire"}<span class="wa-long"> on WhatsApp</span></span></a>
      </div>
    </article>`;
  }

  /* ---------- Toast ---------- */
  function toast(html, icon = I.check) {
    let zone = $(".toast-zone");
    if (!zone) { zone = document.createElement("div"); zone.className = "toast-zone"; zone.setAttribute("role", "status"); zone.setAttribute("aria-live", "polite"); document.body.appendChild(zone); }
    const t = document.createElement("div");
    t.className = "toast"; t.innerHTML = icon + `<span>${html}</span>`;
    zone.appendChild(t);
    setTimeout(() => { t.classList.add("is-out"); setTimeout(() => t.remove(), 400); }, 3200);
  }

  /* ---------- Wishlist (saved in this browser) ---------- */
  const WKEY = "ssj-wishlist";
  const Wish = {
    get() { try { return JSON.parse(localStorage.getItem(WKEY)) || []; } catch { return []; } },
    set(list) { try { localStorage.setItem(WKEY, JSON.stringify(list)); } catch {} Wish.sync(); },
    has(id) { return Wish.get().includes(id); },
    toggle(id) {
      const list = Wish.get(); const i = list.indexOf(id);
      if (i > -1) list.splice(i, 1); else list.unshift(id);
      Wish.set(list); return i === -1;
    },
    sync() {
      const list = Wish.get();
      $$("[data-wish]").forEach((b) => {
        const on = list.includes(b.dataset.wish);
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
        const lbl = b.querySelector(".wish-label"); if (lbl) lbl.textContent = on ? "In your shortlist" : "Add to Shortlist";
      });
      $$(".wish-count").forEach((c) => { c.textContent = list.length; c.classList.toggle("has-items", list.length > 0); });
      renderWishDrawer();
    },
  };

  /* ---------- Header / footer ---------- */
  function navHTML() {
    const cats = Object.entries(CATEGORIES).map(([k, c]) => `<a href="shop.html?category=${k}">${esc(c.label)}</a>`).join("");
    const occ = Object.entries(OCCASIONS).map(([k, o]) => `<a href="shop.html?occasion=${k}">${esc(o.label)}</a>`).join("");
    return { cats, occ };
  }
  function renderChrome() {
    const page = document.body.dataset.page || "";
    const cur = (p) => (page === p ? ' aria-current="page"' : "");
    const { cats, occ } = navHTML();
    const announcements = [
      `✦ Wholesale & bulk · Delivery all over India`,
      `✦ <a href="custom-design.html">Custom designs on ${SITE.customDesignMinimum}+ pcs per design</a>`,
      `✦ WhatsApp: <a data-wa="Hi ${esc(SITE.name)}! Please share your wholesale catalogue and prices.">${esc(SITE.whatsappDisplay)}</a> · Call: <a data-tel>${esc(SITE.phoneDisplay)}</a>`,
    ];
    const contacts = `<div class="announce__contacts">
        <a data-tel>${I.phone}<span>${esc(SITE.phoneDisplay)}</span></a>
        <a data-wa="Hi ${esc(SITE.name)}! Please share your wholesale catalogue and prices.">${I.wa}<span>${esc(SITE.whatsappDisplay)}</span></a>
        <a data-mail>${I.mail}<span>${esc(SITE.email)}</span></a>
        <a data-ig aria-label="Instagram">${I.ig}</a></div>`;

    const header = $("#site-header");
    if (header) {
      header.outerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="announce" aria-label="Announcements and contact"><div class="wrap announce__inner"><div class="announce__track">${announcements.map((a, i) => `<div class="announce__item${i === 0 ? " is-active" : ""}">${a}</div>`).join("")}</div>${contacts}</div></div>
      <header class="site-header">
        <div class="header-bar"><div class="wrap header-inner">
          <div class="header-left"><button class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="menu-drawer">${I.menu}</button>
            <button class="icon-btn search-open" aria-label="Search products">${I.search}</button></div>
          ${LOGO(false)}
          <nav class="main-nav" aria-label="Main"><ul>
            <li><a href="index.html"${cur("home")}>Home</a></li>
            <li class="has-dropdown"><a href="shop.html"${cur("shop")}>Catalogue ${I.down.replace("<svg", '<svg width="14"')}</a>
              <div class="dropdown"><div><h4>BY STYLE</h4>${cats}<a href="shop.html"><strong>Full wholesale catalogue →</strong></a></div><div><h4>BY OCCASION</h4>${occ}<h4 style="margin-top:.8rem">MORE</h4><a href="limited-edition.html">Limited Edition (individual buyers)</a><a href="guide.html">Jewellery Guide</a></div></div></li>
            <li><a href="wholesale.html" class="nav-custom"${cur("wholesale")}>Wholesale Enquiry</a></li>
            <li><a href="custom-design.html"${cur("custom")}>Custom Designs</a></li>
            <li><a href="limited-edition.html"${cur("limited")}>Limited Edition</a></li>
            <li><a href="about.html"${cur("about")}>About</a></li>
            <li><a href="contact.html"${cur("contact")}>Contact</a></li>
          </ul></nav>
          <div class="header-right">
            <button class="icon-btn search-open desktop-only" aria-label="Search products">${I.search}</button>
            <a class="icon-btn mobile-only" data-tel aria-label="Call ${esc(SITE.phoneDisplay)}">${I.phone}</a>
            <button class="icon-btn wish-open" aria-label="Open shortlist">${I.heart}<span class="count-badge wish-count">0</span></button>
          </div>
        </div></div>
      </header>
      <div class="menu-drawer" id="menu-drawer" aria-hidden="true">
        <div class="menu-drawer__backdrop" data-close-menu></div>
        <div class="menu-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div class="menu-drawer__head">${LOGO(true)}<button class="icon-btn" data-close-menu aria-label="Close menu">${I.close}</button></div>
          <nav class="menu-list" aria-label="Mobile">
            <a href="index.html">Home <span class="hi">मुखपृष्ठ</span></a>
            <details><summary>Wholesale Catalogue ${I.down}</summary><div class="menu-sub"><a href="shop.html">All designs</a>${cats}</div></details>
            <details><summary>By Occasion ${I.down}</summary><div class="menu-sub">${occ}</div></details>
            <a href="wholesale.html">Wholesale Enquiry <span class="hi">थोक</span></a>
            <a href="custom-design.html">Custom Designs <span class="hi">100+ pcs</span></a>
            <a href="limited-edition.html">Limited Edition</a>
            <a href="guide.html">Jewellery Guide</a>
            <a href="about.html">Our Story</a>
            <a href="faq.html">FAQs</a>
            <a href="contact.html">Contact</a>
          </nav>
          <div class="menu-drawer__foot">
            <a class="btn btn-wa" data-wa="Hi ${esc(SITE.name)}! Please share your wholesale catalogue and prices." target="_blank" rel="noopener">${I.wa} WhatsApp ${esc(SITE.whatsappDisplay)}</a>
            <a class="btn btn-gold" data-tel>${I.phone} Call ${esc(SITE.phoneDisplay)}</a>
            <a class="menu-mail" data-mail>${I.mail} ${esc(SITE.email)}</a>
            <a class="btn btn-outline" href="${esc(SITE.instagramUrl)}" target="_blank" rel="noopener" style="color:var(--gold-300)">${I.ig} Follow on Instagram</a>
          </div>
        </div>
      </div>`;
    }

    const footer = $("#site-footer");
    if (footer) {
      footer.outerHTML = `
      <footer class="site-footer">
        ${mandala("footer-watermark")}
        <div class="wrap">
          <div class="footer-cta">
            <h2>Stocking your store? <em>Get our wholesale prices.</em></h2>
            <div class="btns"><a href="wholesale.html#enquiry" class="btn btn-gold">${I.sparkle} Wholesale Enquiry</a>
            <a class="btn btn-wa" data-wa="Hi ${esc(SITE.name)}! Please share your wholesale catalogue and prices." target="_blank" rel="noopener">${I.wa} WhatsApp ${esc(SITE.whatsappDisplay)}</a></div>
          </div>
          <div class="footer-grid">
            <div class="footer-brand">${LOGO(true)}
              <p>Wholesale imitation jewellery supplier since ${esc(SITE.since)}, for jewellery shops, boutiques, online resellers, wedding planners and corporate gifting. Custom designs on ${SITE.customDesignMinimum}+ pieces per design. Delivery all over India.</p>
              <div class="socials">
                <a href="${esc(SITE.instagramUrl)}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
                <a data-wa="Hi ${esc(SITE.name)}! Please share your wholesale catalogue and prices." target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
                <a data-tel aria-label="Call us">${I.phone}</a>
                <a data-mail aria-label="Email us">${I.mail}</a>
              </div>
            </div>
            <div><h3>CATALOGUE</h3><ul class="footer-links">${Object.entries(CATEGORIES).map(([k, c]) => `<li><a href="shop.html?category=${k}">${esc(c.label)}</a></li>`).join("")}<li><a href="shop.html?badge=Bestseller">Top sellers</a></li><li><a href="limited-edition.html">Limited Edition</a></li></ul></div>
            <div><h3>WHOLESALE</h3><ul class="footer-links">
              <li><a href="wholesale.html#enquiry">Wholesale Enquiry</a></li><li><a href="wholesale.html#how-to-order">How to Order</a></li><li><a href="custom-design.html">Custom Designs (${SITE.customDesignMinimum}+ pcs)</a></li><li><a href="faq.html">Business FAQs</a></li><li><a href="guide.html">Jewellery Guide</a></li><li><a href="about.html">About Us</a></li><li><a href="contact.html">Contact</a></li></ul></div>
            <div><h3>POLICIES</h3><ul class="footer-links">
              <li><a href="shipping-policy.html">Shipping Policy</a></li><li><a href="return-policy.html">Return & Exchange</a></li><li><a href="privacy-policy.html">Privacy Policy</a></li><li><a href="terms.html">Terms & Conditions</a></li></ul></div>
            <div><h3>CONTACT</h3><ul class="footer-contact">
              ${(SITE.phones || []).map((p, i) => `<li>${I.phone}<a data-tel="${i}">${esc(p.display)}${p.name ? ` <small>(${esc(p.name)})</small>` : ""}</a></li>`).join("")}
              <li>${I.wa}<a data-wa="Hi ${esc(SITE.name)}! Please share your wholesale catalogue and prices.">WhatsApp ${esc(SITE.whatsappDisplay)}</a></li>
              <li>${I.mail}<a data-mail>${ph(SITE.email)}</a></li>
              ${SITE.email2 ? `<li>${I.mail}<a data-mail="2">${esc(SITE.email2)}</a></li>` : ""}
              <li>${I.ig}<a href="${esc(SITE.instagramUrl)}" target="_blank" rel="noopener">${esc(SITE.instagramHandle)}</a></li>
              <li>${I.pin}<span>${ph(SITE.addressLine)}<br>${esc(SITE.area)}</span></li>
            </ul></div>
          </div>
          <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}. All rights reserved.</span><span>Mfg. of Setting Jewellery · Ramganj Bazar, Jaipur · Delivery all over India</span></div>
        </div>
      </footer>`;
    }

    // Floating WhatsApp + back to top + overlays
    document.body.insertAdjacentHTML("beforeend", `
      <a class="wa-float" data-wa="Hi ${esc(SITE.name)}! 🙏 Please share your wholesale catalogue and prices." target="_blank" rel="noopener" aria-label="WhatsApp us for wholesale prices: ${esc(SITE.whatsappDisplay)}">${I.wa}<span>Wholesale prices</span></a>
      <button class="to-top" aria-label="Back to top">${I.up}</button>
      <div class="search-overlay" aria-hidden="true">
        <div class="search-overlay__backdrop" data-close-search></div>
        <div class="search-overlay__panel" role="dialog" aria-modal="true" aria-label="Search">
          <div class="wrap">
            <form class="search-box" action="shop.html" role="search">${I.search}
              <label for="site-search" class="sr-only">Search jewellery</label>
              <input id="site-search" type="search" name="q" placeholder="Search ruby, bridal, floral…" autocomplete="off">
              <button type="button" class="icon-btn" data-close-search aria-label="Close search">${I.close}</button>
            </form>
            <div class="search-suggest">${["Bridal", "Ruby", "Emerald", "Floral", "Pearl", "Maang tikka", "Gifting", "Limited edition"].map((s) => `<button type="button" data-suggest="${s}">${s}</button>`).join("")}</div>
            <div class="search-results" aria-live="polite"></div>
          </div>
        </div>
      </div>
      <div class="wish-drawer" aria-hidden="true">
        <div class="wish-drawer__backdrop" data-close-wish></div>
        <aside class="wish-drawer__panel" role="dialog" aria-modal="true" aria-label="Shortlist">
          <div class="wish-drawer__head"><h2>Your Shortlist</h2><button class="icon-btn" data-close-wish aria-label="Close shortlist">${I.close}</button></div>
          <div class="wish-list"></div>
          <div class="wish-drawer__foot"></div>
        </aside>
      </div>
      <div class="modal" id="quick-view" aria-hidden="true"><div class="modal__backdrop" data-close-modal></div>
        <div class="modal__dialog" role="dialog" aria-modal="true" aria-label="Quick view"><button class="icon-btn modal__close" data-close-modal aria-label="Close">${I.close}</button><div class="modal__content"></div></div></div>
      <div class="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer">
        <div class="lightbox__top"><span class="lightbox__count"></span><button class="icon-btn" data-close-lightbox aria-label="Close">${I.close}</button></div>
        <div class="lightbox__stage"><img alt=""></div>
        <button class="lightbox__btn lightbox__btn--prev" aria-label="Previous image">${I.left}</button>
        <button class="lightbox__btn lightbox__btn--next" aria-label="Next image">${I.right}</button>
        <div class="lightbox__thumbs"></div>
      </div>`);

    // Insert ornaments
    $$("[data-ornament]").forEach((el) => { el.insertAdjacentHTML("beforeend", ORNAMENT); if (el.dataset.ornament === "left") el.lastElementChild.classList.add("ornament--left"); });
    $$("[data-mandala]").forEach((el) => el.insertAdjacentHTML("afterbegin", mandala(el.dataset.mandala)));
  }

  /* Fill contact details from config.js into any element on the page */
  function fillConfig() {
    const num = String(SITE.whatsappNumber || "").replace(/\D/g, "");
    $$("[data-cfg]").forEach((el) => {
      const key = el.dataset.cfg;
      let v = SITE[key];
      if (key === "shipping") v = SITE.shipsAllIndia === true ? "We deliver all over India" : SITE.shipsAllIndia === false ? "[ADD YOUR DELIVERY AREA]" : "[CONFIRM: Do you ship all over India?]";
      if (key === "wholesale") v = SITE.takesWholesale === true ? "Yes — we take wholesale & bulk orders" : SITE.takesWholesale === false ? "We currently don't take bulk orders" : "[CONFIRM: Do you take wholesale/bulk orders?]";
      if (key === "whatsappDisplay") v = SITE.whatsappDisplay || (num ? "+" + num : "[ADD WHATSAPP NUMBER HERE]");
      if (key === "phonesAll") v = (SITE.phones || []).map((p) => p.display + (p.name ? " (" + p.name + ")" : "")).join("  ·  ");
      if (v != null) el.innerHTML = ph(v);
    });
    // Extra call numbers / second email (e.g. <span data-phone="1"></span>); hides the block if not set in config.js
    $$("[data-phone]").forEach((el) => {
      const p = (SITE.phones || [])[+el.dataset.phone];
      if (p) el.textContent = p.display + (p.name ? ` (${p.name})` : ""); else (el.closest("[data-optional]") || el).remove();
    });
    $$("[data-email2]").forEach((el) => { if (SITE.email2) el.textContent = SITE.email2; else (el.closest("[data-optional]") || el).remove(); });
    $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa || `Hi ${SITE.name}!`); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-tel]").forEach((a) => { const p = (SITE.phones || [])[+a.dataset.tel || 0]; const link = p ? p.link : SITE.phoneLink; a.href = link ? "tel:" + link : "contact.html"; });
    $$("[data-mail]").forEach((a) => { const m = a.dataset.mail === "2" ? SITE.email2 : SITE.email; a.href = m && !hasPh(m) ? "mailto:" + m : "contact.html"; });
    $$("[data-ig]").forEach((a) => { a.href = SITE.instagramUrl; a.target = "_blank"; a.rel = "noopener"; });
    if (SITE.highlightPlaceholders) document.body.classList.add("show-ph");
  }

  /* ---------- Overlay helpers (focus + scroll lock) ---------- */
  let lastFocus = null;
  function openLayer(el, focusSel) {
    lastFocus = document.activeElement;
    el.classList.add("is-open"); el.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => { const f = focusSel ? $(focusSel, el) : $("button, a, input", el); f && f.focus({ preventScroll: true }); }, 60);
  }
  function closeLayer(el) {
    if (!el || !el.classList.contains("is-open")) return;
    el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true");
    if (!$(".menu-drawer.is-open, .wish-drawer.is-open, .search-overlay.is-open, .modal.is-open, .lightbox.is-open, .story.is-open, .filters.is-open")) document.documentElement.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  function trapFocus(e) {
    const layer = $(".lightbox.is-open, .modal.is-open, .story.is-open, .wish-drawer.is-open, .search-overlay.is-open, .menu-drawer.is-open, .filters.is-open");
    if (!layer || e.key !== "Tab") return;
    if (layer.classList.contains("filters") && window.innerWidth >= 1000) return;
    const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', layer).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Search ---------- */
  function searchProducts(q) {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return PRODUCTS.map((p) => {
      const hay = {
        name: p.name.toLowerCase(),
        rest: [catLabel(p.category), ...p.colours.map((c) => COLOURS[c]?.label + " " + c), ...p.occasions.map((o) => OCCASIONS[o]?.label + " " + o), ...p.badges, ...p.includes, p.description, p.limited ? "limited edition retail individual" : "wholesale bulk"].join(" ").toLowerCase(),
      };
      let score = 0;
      for (const t of terms) {
        const stem = t.replace(/s$/, "");
        if (hay.name.includes(stem)) score += 3;
        else if (hay.rest.includes(stem)) score += 1;
        else return { p, score: 0 };
      }
      return { p, score };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.p);
  }
  function highlight(text, q) {
    let out = esc(text);
    q.trim().split(/\s+/).filter((t) => t.length > 1).forEach((t) => {
      out = out.replace(new RegExp("(" + t.replace(/s$/i, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    });
    return out;
  }
  function initSearch() {
    const ov = $(".search-overlay"), input = $("#site-search"), results = $(".search-results", ov);
    const render = () => {
      const q = input.value;
      if (!q.trim()) { results.innerHTML = ""; return; }
      const r = searchProducts(q);
      results.innerHTML = r.length
        ? r.slice(0, 7).map((p) => `<a class="search-result" href="${productUrl(p)}"><img src="${SRC(p.images[0])}" alt="" loading="lazy"><span><strong>${highlight(p.name, q)}</strong><small>${isLimited(p) ? "Limited Edition" : esc(catLabel(p.category))} · ${priceText(p)}</small></span></a>`).join("") +
          `<a class="link-arrow" style="margin-top:.6rem;justify-self:start" href="shop.html?q=${encodeURIComponent(q)}">See all ${r.length} result${r.length > 1 ? "s" : ""} ${I.arrow}</a>`
        : `<p class="muted">No designs match “${esc(q)}”. <a class="link-arrow" href="custom-design.html">We can make it for you ${I.arrow}</a></p>`;
    };
    input.addEventListener("input", render);
    $$("[data-suggest]", ov).forEach((b) => b.addEventListener("click", () => { input.value = b.dataset.suggest; render(); input.focus(); }));
    $$(".search-open").forEach((b) => b.addEventListener("click", () => openLayer(ov, "#site-search")));
    $$("[data-close-search]", ov).forEach((b) => b.addEventListener("click", () => closeLayer(ov)));
  }

  /* ---------- Wishlist drawer ---------- */
  function renderWishDrawer() {
    const list = $(".wish-list"), foot = $(".wish-drawer__foot");
    if (!list) return;
    const items = Wish.get().map(getProduct).filter(Boolean);
    if (!items.length) {
      list.innerHTML = `<div class="wish-empty">${I.heart}<p><strong>Your shortlist is empty.</strong><br>Tap the ♡ on any design to shortlist it, then send the whole list to us for wholesale prices in one message.</p><a href="shop.html" class="btn btn-maroon btn-sm">Browse the catalogue</a></div>`;
      foot.innerHTML = ""; return;
    }
    list.innerHTML = items.map((p) => `<div class="wish-item"><a href="${productUrl(p)}"><img src="${SRC(p.images[0])}" alt="${esc(p.name)}" loading="lazy"></a>
      <div><a href="${productUrl(p)}"><strong>${esc(p.name)}</strong></a><small>${priceText(p)}</small></div>
      <button class="icon-btn" data-wish-remove="${p.id}" aria-label="Remove ${esc(p.name)}">${I.close}</button></div>`).join("");
    const msg = `Hi ${SITE.name}! 🙏 Please share wholesale prices for these designs from my shortlist:\n\n` + items.map((p, i) => `${i + 1}. ${p.name} (code: ${p.id.toUpperCase()}) — Qty: ___\n${absUrl(productUrl(p))}`).join("\n\n") + `\n\nBusiness name: ___\nCity: ___`;
    foot.innerHTML = `<a class="btn btn-wa btn-block" href="${waLink(msg)}" target="_blank" rel="noopener">${I.wa} Get wholesale prices for all ${items.length}</a><a href="shop.html" class="btn btn-outline btn-block">Continue browsing</a>`;
  }

  /* ---------- Quick view ---------- */
  function openQuickView(id) {
    const p = getProduct(id); if (!p) return;
    const m = $("#quick-view");
    $(".modal__content", m).innerHTML = `<div class="qv">
      <div class="qv__img"><img src="${SRC(p.images[0])}" alt="${esc(p.name)}"></div>
      <div class="qv__body">
        <span class="card__cat">${isLimited(p) ? "✦ Limited Edition · for individual buyers" : esc(catLabel(p.category)) + " · Wholesale"}</span>
        <h2>${esc(p.name)}</h2>
        <div class="card__badges" style="position:static;flex-direction:row;flex-wrap:wrap">${p.badges.map((b) => `<span class="badge ${badgeClass(b)}">${esc(b)}</span>`).join("")}</div>
        <div class="pdp__price">${priceHTML(p)}</div>
        <p class="muted">${esc(p.description)}</p>
        <div class="pdp__includes">${p.includes.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        <div class="qv__actions">
          <a class="btn btn-wa" href="${waLink(waProductMsg(p))}" target="_blank" rel="noopener">${I.wa} ${waCta(p)}</a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem">
            <a class="btn btn-outline btn-sm" href="${productUrl(p)}">Full details</a>
            <button class="btn btn-outline btn-sm wish-btn" data-wish="${p.id}">${I.heart}<span class="wish-label">Add to Shortlist</span></button>
          </div>
          ${isLimited(p) ? "" : `<a class="link-arrow" href="custom-design.html?ref=${p.id}">${I.pencil} Customise this design (${SITE.customDesignMinimum}+ pieces)</a>`}
        </div>
      </div></div>`;
    Wish.sync();
    openLayer(m, ".modal__close");
  }

  /* ---------- Lightbox ---------- */
  const LB = { imgs: [], i: 0, alt: "" };
  function openLightbox(imgs, i = 0, alt = "") {
    Object.assign(LB, { imgs, i, alt });
    const lb = $(".lightbox");
    $(".lightbox__thumbs", lb).innerHTML = imgs.length > 1 ? imgs.map((src, n) => `<button aria-label="Image ${n + 1}" data-lb="${n}"><img src="${src}" alt=""></button>`).join("") : "";
    $$(".lightbox__btn", lb).forEach((b) => (b.hidden = imgs.length < 2));
    showLb();
    openLayer(lb, "[data-close-lightbox]");
  }
  function showLb() {
    const lb = $(".lightbox"), img = $(".lightbox__stage img", lb);
    img.classList.remove("is-zoomed"); img.style.transform = "";
    img.src = LB.imgs[LB.i]; img.alt = LB.alt + (LB.imgs.length > 1 ? ` — photo ${LB.i + 1}` : "");
    $(".lightbox__count", lb).textContent = LB.imgs.length > 1 ? `${LB.i + 1} / ${LB.imgs.length}` : "";
    $$(".lightbox__thumbs button", lb).forEach((b, n) => b.classList.toggle("is-active", n === LB.i));
  }
  const lbStep = (d) => { LB.i = (LB.i + d + LB.imgs.length) % LB.imgs.length; showLb(); };
  function initLightbox() {
    const lb = $(".lightbox"), img = $(".lightbox__stage img", lb);
    $(".lightbox__btn--prev", lb).addEventListener("click", () => lbStep(-1));
    $(".lightbox__btn--next", lb).addEventListener("click", () => lbStep(1));
    $("[data-close-lightbox]", lb).addEventListener("click", () => closeLayer(lb));
    $(".lightbox__thumbs", lb).addEventListener("click", (e) => { const b = e.target.closest("[data-lb]"); if (b) { LB.i = +b.dataset.lb; showLb(); } });
    $(".lightbox__stage", lb).addEventListener("click", (e) => { if (e.target === e.currentTarget) closeLayer(lb); });
    img.addEventListener("click", (e) => {
      if (img.classList.toggle("is-zoomed")) {
        const r = img.getBoundingClientRect();
        img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
        img.style.transform = "scale(2.2)";
      } else img.style.transform = "";
    });
    let sx = null;
    lb.addEventListener("touchstart", (e) => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (sx == null || img.classList.contains("is-zoomed")) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50 && LB.imgs.length > 1) lbStep(dx < 0 ? 1 : -1);
      sx = null;
    });
  }

  /* ---------- Global interactions ---------- */
  function initInteractions() {
    const header = $(".site-header"), toTop = $(".to-top");
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      header && header.classList.toggle("is-scrolled", y > 10);
      toTop && toTop.classList.toggle("is-visible", y > 900);
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    // Announcement rotation
    const items = $$(".announce__item");
    if (items.length > 1 && !reduceMotion) {
      let a = 0;
      setInterval(() => {
        const cur = items[a]; cur.classList.add("is-leaving"); cur.classList.remove("is-active");
        setTimeout(() => cur.classList.remove("is-leaving"), 700);
        a = (a + 1) % items.length; items[a].classList.add("is-active");
      }, 4200);
    }

    // Menu drawer
    const drawer = $("#menu-drawer"), toggle = $(".menu-toggle");
    toggle && toggle.addEventListener("click", () => { toggle.setAttribute("aria-expanded", "true"); openLayer(drawer); });
    $$("[data-close-menu]").forEach((b) => b.addEventListener("click", () => { toggle.setAttribute("aria-expanded", "false"); closeLayer(drawer); }));

    // Wishlist drawer
    const wd = $(".wish-drawer");
    $$(".wish-open").forEach((b) => b.addEventListener("click", () => openLayer(wd)));
    $$("[data-close-wish]").forEach((b) => b.addEventListener("click", () => closeLayer(wd)));

    // Delegated clicks
    document.addEventListener("click", (e) => {
      const w = e.target.closest("[data-wish]");
      if (w) {
        e.preventDefault();
        const p = getProduct(w.dataset.wish), added = Wish.toggle(w.dataset.wish);
        $$(`[data-wish="${w.dataset.wish}"]`).forEach((b) => { b.classList.remove("pop"); void b.offsetWidth; if (added) b.classList.add("pop"); });
        $$(".wish-count").forEach((c) => { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
        toast(added ? `Added <strong>${esc(p.name)}</strong> to your shortlist <a href="#" data-open-wish>View</a>` : `Removed from shortlist`, I.heart);
        return;
      }
      const rm = e.target.closest("[data-wish-remove]");
      if (rm) { Wish.toggle(rm.dataset.wishRemove); return; }
      if (e.target.closest("[data-open-wish]")) { e.preventDefault(); openLayer($(".wish-drawer")); return; }
      const q = e.target.closest("[data-quick]");
      if (q) { e.preventDefault(); openQuickView(q.dataset.quick); return; }
      if (e.target.closest("[data-close-modal]")) closeLayer(e.target.closest(".modal"));
    });

    document.addEventListener("keydown", (e) => {
      trapFocus(e);
      const lb = $(".lightbox.is-open");
      if (lb && e.key === "ArrowRight") lbStep(1);
      if (lb && e.key === "ArrowLeft") lbStep(-1);
      if (e.key === "Escape") {
        const top = $(".lightbox.is-open") || $(".story.is-open") || $(".modal.is-open") || $(".search-overlay.is-open") || $(".wish-drawer.is-open") || $(".menu-drawer.is-open") || $(".filters.is-open");
        if (top) { top.dispatchEvent(new CustomEvent("ssj:close")); closeLayer(top); }
      }
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openLayer($(".search-overlay"), "#site-search"); }
    });
  }

  /* ---------- Scroll reveal + counters ---------- */
  function initReveal(root = document) {
    $$("[data-stagger]", root).forEach((parent) => {
      Array.from(parent.children).forEach((c, i) => { if (!c.hasAttribute("data-reveal")) c.setAttribute("data-reveal", ""); c.style.setProperty("--d", (i % 8) * 0.08 + "s"); });
    });
    const els = $$("[data-reveal]:not(.is-in)", root);
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  }
  function initCounters() {
    const els = $$("[data-count]"); if (!els.length) return;
    const run = (el) => {
      const end = +el.dataset.count, dur = 1800, start = performance.now(), noComma = el.dataset.nocomma === "1";
      const fmt = (n) => (noComma ? String(n) : n.toLocaleString("en-IN"));
      const from = noComma ? Math.max(0, end - 60) : 0;
      if (reduceMotion) { el.textContent = fmt(end); return; }
      const step = (t) => {
        const k = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(Math.round(from + (end - from) * e));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { run(x.target); io.unobserve(x.target); } }), { threshold: 0.5 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Carousel (scroll-snap with arrows) ---------- */
  function initCarousel(root) {
    const track = $(".carousel__track", root), prev = $("[data-prev]", root), next = $("[data-next]", root), bar = $(".carousel__progress i", root);
    if (!track) return;
    if (root.dataset.carouselReady) { track.dispatchEvent(new Event("scroll")); return; }
    root.dataset.carouselReady = "1";
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (prev) prev.disabled = track.scrollLeft < 8;
      if (next) next.disabled = track.scrollLeft > max - 8;
      if (bar) { const vis = track.clientWidth / track.scrollWidth; bar.style.width = vis * 100 + "%"; bar.style.transform = `translateX(${max > 0 ? (track.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`; }
    };
    const page = () => { const c = track.children[0]; return c ? (c.getBoundingClientRect().width + 16) * Math.max(1, Math.floor(track.clientWidth / c.getBoundingClientRect().width)) : 300; };
    prev && prev.addEventListener("click", () => track.scrollBy({ left: -page() }));
    next && next.addEventListener("click", () => track.scrollBy({ left: page() }));
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Forms ---------- */
  function validateField(f) {
    const field = f.closest(".field"); if (!field) return true;
    let ok = f.checkValidity();
    if (ok && f.type === "tel" && f.value) ok = f.value.replace(/\D/g, "").length >= 10;
    field.classList.toggle("is-invalid", !ok);
    f.setAttribute("aria-invalid", !ok);
    return ok;
  }
  function initDropzones() {
    $$(".dropzone").forEach((dz) => {
      const input = $("input[type=file]", dz), prev = $(".dropzone__previews", dz);
      const show = () => {
        prev.innerHTML = "";
        Array.from(input.files).slice(0, 6).forEach((f) => {
          if (!f.type.startsWith("image/")) return;
          const im = document.createElement("img"); im.alt = f.name; im.src = URL.createObjectURL(f); prev.appendChild(im);
        });
        const big = Array.from(input.files).find((f) => f.size > 8 * 1024 * 1024);
        if (big) toast(`“${esc(big.name)}” is over 8 MB — please send it on WhatsApp instead.`);
      };
      input.addEventListener("change", show);
      ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("is-drag"); }));
      ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, () => dz.classList.remove("is-drag")));
      dz.addEventListener("drop", (e) => { e.preventDefault(); if (e.dataTransfer.files.length) { input.files = e.dataTransfer.files; show(); } });
    });
  }
  function formSummary(form) {
    const fd = new FormData(form), lines = [];
    const title = form.dataset.waTitle || "New enquiry";
    for (const [k, v] of fd.entries()) {
      if (v instanceof File || k === "form-name" || k === "bot-field" || !String(v).trim()) continue;
      const label = form.querySelector(`[name="${k}"]`)?.closest(".field")?.querySelector("label, .label")?.textContent.replace(/\(optional\)/i, "").trim() || k;
      lines.push(`*${label}:* ${v}`);
    }
    const hasFile = Array.from(fd.values()).some((v) => v instanceof File && v.size);
    return `Hi ${SITE.name}! 🙏 ${title}\n\n${lines.join("\n")}${hasFile ? "\n\n(I'll attach my reference photo here in the chat.)" : ""}`;
  }
  // Shrink a photo in the browser (max 1600px JPEG) so emails stay small
  function shrinkImage(file) {
    return new Promise((resolve) => {
      if (!file.type.startsWith("image/")) return resolve(null);
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        resolve({ name: file.name.replace(/\.\w+$/, "") + ".jpg", type: "image/jpeg", data: c.toDataURL("image/jpeg", 0.82).split(",")[1] });
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    });
  }
  async function emailPayload(form) {
    const fields = [], files = [];
    for (const el of $$("input, select, textarea", form)) {
      if (!el.name || el.name === "form-name" || el.name === "bot-field" || el.type === "hidden" && el.name !== "reference_design") continue;
      if (el.type === "file") { for (const f of Array.from(el.files).slice(0, 5)) { const s = await shrinkImage(f); if (s) files.push(s); } continue; }
      if ((el.type === "radio" || el.type === "checkbox") && !el.checked) continue;
      if (!String(el.value).trim()) continue;
      const label = el.closest(".field")?.querySelector("label, .label")?.textContent.replace(/\(optional\)/i, "").trim() || el.getAttribute("aria-label") || el.placeholder || el.name;
      fields.push({ label, value: el.value });
    }
    return { title: form.dataset.waTitle || "Website enquiry", page: location.pathname, fields, files, botField: form.querySelector('[name="bot-field"]')?.value || "" };
  }
  async function sendForm(form) {
    const fd = new FormData(form);
    const mode = SITE.formMode;
    if (mode === "email") {
      const r = await fetch(SITE.formEndpoint || "/.netlify/functions/send-enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(await emailPayload(form)) });
      let res = null; try { res = await r.json(); } catch {}
      if (!r.ok || !res || res.ok !== true) throw new Error("Email not sent (" + r.status + (res && res.error ? ": " + res.error : "") + ")");
    } else if (mode === "netlify") {
      const r = await fetch("/", { method: "POST", body: fd }); if (!r.ok) throw new Error("Netlify " + r.status);
    } else if (mode === "formspree" && SITE.formEndpoint) {
      const r = await fetch(SITE.formEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } }); if (!r.ok) throw new Error("Formspree " + r.status);
    } else if (mode === "sheets" && SITE.formEndpoint) {
      const plain = new URLSearchParams(); for (const [k, v] of fd.entries()) if (!(v instanceof File) && k !== "bot-field") plain.append(k, v);
      await fetch(SITE.formEndpoint, { method: "POST", body: plain, mode: "no-cors" });
    } else {
      await new Promise((r) => setTimeout(r, 700)); // demo mode
    }
  }
  /* Email couldn't be sent → keep the enquiry by sending it on WhatsApp (message already written) */
  function showWhatsAppFallback(form, summary) {
    const href = waLink(summary);
    let box = form.parentElement.querySelector(".wa-fallback");
    if (!box) {
      box = document.createElement("div");
      box.className = "form-success wa-fallback is-visible";
      box.setAttribute("role", "alert");
      form.insertAdjacentElement("afterend", box);
    }
    box.innerHTML = `
      <div class="form-success__icon" style="background:var(--wa);color:#fff">${I.wa}</div>
      <h3>Send your enquiry on WhatsApp</h3>
      <p class="muted">We couldn't send it by email just now, but nothing is lost: tap the button and your details are already written in the message.${form.querySelector("input[type=file]")?.files.length ? "<br><strong>Please attach your reference photo(s) in the WhatsApp chat.</strong>" : ""}</p>
      <div class="flex-cta" style="justify-content:center">
        <a class="btn btn-wa" href="${href}" target="_blank" rel="noopener">${I.wa} Send on WhatsApp</a>
        <button type="button" class="btn btn-outline" data-fallback-back>Back to the form</button>
      </div>`;
    form.hidden = true;
    box.querySelector("[data-fallback-back]").addEventListener("click", () => { box.remove(); form.hidden = false; });
    box.setAttribute("tabindex", "-1"); box.focus();
    box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }
  function initForms() {
    initDropzones();
    $$("form[data-form]").forEach((form) => {
      form.setAttribute("novalidate", "");
      $$("input, select, textarea", form).forEach((f) => f.addEventListener("blur", () => f.value && validateField(f)));
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fields = $$("input, select, textarea", form).filter((f) => f.name && f.type !== "hidden");
        const bad = fields.filter((f) => !validateField(f));
        if (bad.length) { bad[0].focus(); toast("Please check the highlighted fields."); return; }
        const btn = $("button[type=submit]", form), label = btn.innerHTML;
        btn.disabled = true; btn.innerHTML = "Sending…";
        const summary = formSummary(form);
        try {
          await sendForm(form);
          const ok = document.getElementById(form.dataset.success) || form.nextElementSibling;
          if (ok && ok.classList.contains("form-success")) {
            const wa = $("[data-wa-summary]", ok); if (wa) wa.href = waLink(summary);
            form.hidden = true; ok.classList.add("is-visible"); ok.setAttribute("tabindex", "-1"); ok.focus();
            ok.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
          } else {
            toast(form.dataset.toast || "Thank you! We'll get back to you soon.");
            form.reset();
          }
        } catch (err) {
          console.error("[Shree Shyam] Form could not be emailed:", err.message);
          showWhatsAppFallback(form, summary);
        } finally { btn.disabled = false; btn.innerHTML = label; }
      });
    });
  }

  /* ---------- Public API for page scripts ---------- */
  window.SSJ = { $, $$, esc, I, IMG, SRC, productImage, ph, hasPh, mandala, productCard, priceHTML, priceText, isLimited, waCta, getProduct, catLabel, productUrl, absUrl, waLink, waProductMsg, rupees, badgeClass, stockBadge, Wish, toast, openLightbox, openLayer, closeLayer, openQuickView, initReveal, initCarousel, initCounters, searchProducts, reduceMotion };

  /* =====================================================================
     GOOGLE SHEET PRODUCTS (optional)
     If SITE.productsSheetCsvUrl is set, products are read from your Google
     Sheet instead of products.js. The last good copy is kept in the browser,
     so pages open instantly and still work if Google is slow.
     ===================================================================== */
  const SHEET_CACHE = "ssj-sheet-v1";
  const BASE_CATEGORIES = Object.assign({}, CATEGORIES);   // built-in styles from products.js (before any sheet data)
  const slugify = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-");
  const splitList = (v) => String(v || "").split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);

  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
      else cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  function sheetToData(text) {
    const rows = parseCSV(text).filter((r) => r.some((c) => c.trim()));
    if (rows.length < 2) throw new Error("Sheet has no product rows");
    const head = rows[0].map((h) => slugify(h).replace(/-/g, "_"));
    const col = (r, ...names) => { for (const n of names) { const i = head.indexOf(n); if (i > -1 && r[i] != null && r[i].trim()) return r[i].trim(); } return ""; };
    const findKey = (dict, v) => {
      const s = v.toLowerCase();
      return Object.keys(dict).find((k) => k === s || slugify(k) === slugify(v) || dict[k].label.toLowerCase() === s || dict[k].label.toLowerCase().includes(s));
    };
    const BADGE = { bestseller: "Bestseller", "top seller": "Bestseller", new: "New Arrival", "new arrival": "New Arrival", bridal: "Bridal Pick", "bridal pick": "Bridal Pick", "bridal range": "Bridal Pick" };
    const newCats = {}, seen = new Set(), products = [];
    for (const r of rows.slice(1)) {
      if (/^(no|hide|hidden|n|false)$/i.test(col(r, "show", "visible", "active"))) continue;
      const name = col(r, "name", "product_name", "title");
      const images = splitList(col(r, "images", "image", "photos", "photo")).flatMap((x) => x.split(/\s+/)).filter(Boolean);
      if (!name || !images.length) continue;                        // a row needs at least a name and one photo
      let id = slugify(col(r, "id", "code", "design_code") || name);
      while (seen.has(id)) id += "-2";
      seen.add(id);
      const catRaw = col(r, "category", "style") || "Necklace Sets";
      let cat = findKey(BASE_CATEGORIES, catRaw) || findKey(newCats, catRaw);
      if (!cat) { cat = slugify(catRaw); newCats[cat] = { label: catRaw, hi: "", image: images[0], blurb: "" }; }
      const priceRaw = col(r, "price").replace(/[^\d.]/g, "");
      const details = {};
      const mat = col(r, "material"), pl = col(r, "plating", "plating_finish", "finish"), sz = col(r, "weight_size", "weight", "size"), cl = col(r, "closure");
      if (mat) details.material = mat; if (pl) details.plating = pl; if (sz) details.size = sz; if (cl) details.closure = cl;
      products.push({
        id, name, category: cat,
        colours: splitList(col(r, "colours", "colors", "colour", "color", "stone")).map((v) => findKey(COLOURS, v)).filter(Boolean),
        occasions: splitList(col(r, "occasions", "occasion")).map((v) => findKey(OCCASIONS, v)).filter(Boolean),
        badges: splitList(col(r, "badges", "badge", "tags")).map((b) => BADGE[b.toLowerCase()]).filter(Boolean),
        limited: /^(yes|y|true|1|limited)/i.test(col(r, "limited", "limited_edition")),
        availability: col(r, "availability", "stock"),
        price: priceRaw ? +priceRaw : null, mrp: null,
        images,
        includes: splitList(col(r, "includes", "set_includes")).length ? splitList(col(r, "includes", "set_includes")) : ["Necklace", "Pair of earrings"],
        added: col(r, "added", "date") || "",
        variantGroup: col(r, "variant_group", "group") || undefined,
        description: col(r, "description", "details") || "",
        details,
      });
    }
    if (!products.length) throw new Error("No valid product rows (each row needs a name and at least one image)");
    return { products, newCats };
  }

  function applyData(d) {
    Object.assign(CATEGORIES, d.newCats || {});
    PRODUCTS.length = 0; PRODUCTS.push(...d.products);
  }

  let resolveReady, resolved = false;
  const ready = new Promise((r) => (resolveReady = () => { resolved = true; r(); }));
  /* Accepts either the "Publish to web → CSV" link or the normal Share/Edit link
     (…/spreadsheets/d/<id>/edit…). Edit links are turned into Google's CSV export link;
     the sheet must be shared as "Anyone with the link → Viewer". */
  function sheetCsvUrl(u) {
    u = String(u || "").trim();
    const m = u.match(/docs\.google\.com\/spreadsheets\/d\/([\w-]{20,})/);
    if (m && !/\/spreadsheets\/d\/e\//.test(u) && !/(output=csv|format=csv|out:csv)/.test(u)) {
      const gid = (u.match(/[#?&]gid=(\d+)/) || [])[1];
      return `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=csv${gid ? "&gid=" + gid : ""}`;
    }
    return u;
  }
  (function loadSheet() {
    const url = sheetCsvUrl(SITE.productsSheetCsvUrl);
    if (!url) { resolveReady(); return; }
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(SHEET_CACHE)); } catch {}
    const fresh = cached && cached.url === url;
    if (fresh) { applyData(cached.data); resolveReady(); }       // show last saved copy instantly
    const ctrl = "AbortController" in window ? new AbortController() : null;
    const timer = setTimeout(() => { ctrl && ctrl.abort(); if (!fresh) resolveReady(); }, 8000);
    fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Date.now(), { signal: ctrl && ctrl.signal, cache: "no-store" })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then((text) => {
        const data = sheetToData(text);
        try { localStorage.setItem(SHEET_CACHE, JSON.stringify({ url, data, at: Date.now() })); } catch {}
        if (!fresh && !resolved) { applyData(data); resolveReady(); }
      })
      .catch((err) => { console.warn("[Shree Shyam] Could not load the Google Sheet, using saved products instead:", err.message); resolveReady(); })
      .finally(() => clearTimeout(timer));
  })();
  window.SSJ.ready = ready;
  Object.assign(window.SSJ, { parseCSV, sheetCsvUrl, slugify });

  /* If a Drive photo fails to load: image CDN → Google direct address → Google thumbnail address */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const src = decodeURIComponent(img.src);
    const id = (src.match(/(?:thumbnail\?id=|googleusercontent\.com\/d\/)([\w-]{20,})/) || [])[1];
    if (!id) return;
    const tries = +(img.dataset.tries || 0);
    const next = [`https://lh3.googleusercontent.com/d/${id}=w1200`, `https://drive.google.com/thumbnail?id=${id}&sz=w1200`][tries];
    if (next) { img.dataset.tries = tries + 1; img.src = next; }
  }, true);

  /* ---------- Boot ---------- */
  // Static pictures in the HTML (<img data-product-img="product-id">) get their Drive photo once products are ready
  ready.then(() => $$("img[data-product-img]").forEach((img) => { img.src = productImage(img.dataset.productImg, +img.dataset.w || 1600); }));
  renderChrome();
  fillConfig();
  initSearch();
  initLightbox();
  initInteractions();
  initForms();
  document.dispatchEvent(new CustomEvent("ssj:ready"));
  Wish.sync();
  initReveal();
  initCounters();
  $$(".carousel").forEach(initCarousel);
})();
