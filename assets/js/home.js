/* Home page — hero showcase, categories, featured carousel, reels, counters */
// Runs once the product list is ready (from products.js or your Google Sheet)
SSJ.ready.then(function () {
  "use strict";
  const { $, $$, esc, I, IMG, SRC, productImage, productCard, getProduct, waLink, waProductMsg, Wish, initReveal, initCarousel, initCounters, openLayer, closeLayer, reduceMotion } = SSJ;

  /* ---------- HERO: animated photo showcase (or your video) ---------- */
  // Banner slideshow: each "img" is a product id ("id#2" = its 2nd photo). Photos come from Google Drive.
  const HERO_SLIDES = [
    { img: "ruby-emerald-medallion-set",    caption: "Wholesale Collection 2026" },
    { img: "ivory-fringe-set#2",           caption: "Custom Designs on 100+ Pieces" },
    { img: "sapphire-tikka-set",           caption: "Bridal Range in Bulk" },
    { img: "ruby-leaf-garland-set",        caption: "New Arrivals for Your Store" },
    { img: "pearl-square-rani-haar",       caption: "Delivery All Over India" },
  ];
  const media = $("#hero-media"), dots = $("#hero-dots"), cap = $("#hero-caption");
  const useVideo = SITE.heroVideo && (window.innerWidth >= 700 || !SITE.heroVideoMobile);
  const videoSrc = window.innerWidth < 700 && SITE.heroVideoMobile ? SITE.heroVideoMobile : SITE.heroVideo;

  if (SITE.heroVideo || SITE.heroVideoMobile) {
    // VIDEO SLOT — plays your MP4 from assets/videos (see config.js)
    const v = document.createElement("video");
    Object.assign(v, { autoplay: true, muted: true, loop: true, playsInline: true, src: videoSrc || SITE.heroVideoMobile });
    v.className = "hero__video"; v.setAttribute("aria-hidden", "true");
    v.poster = productImage(HERO_SLIDES[0].img, 1600);
    media.parentElement.insertBefore(v, media.nextSibling);
  }
  media.innerHTML = HERO_SLIDES.map((s, i) => `<div class="hero__slide${i === 0 ? " is-active" : ""}"><img src="${productImage(s.img, 1600)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></div>`).join("");
  dots.innerHTML = HERO_SLIDES.map((_, i) => `<span class="hero__dot${i === 0 ? " is-active" : ""}" style="--dur:6s"></span>`).join("");
  if (!reduceMotion && !useVideo) {
    let i = 0;
    const slides = $$(".hero__slide", media), dd = $$(".hero__dot", dots);
    setInterval(() => {
      slides[i].classList.remove("is-active"); dd[i].classList.remove("is-active"); dd[i].classList.add("is-done");
      i = (i + 1) % slides.length;
      if (i === 0) dd.forEach((d) => d.classList.remove("is-done"));
      slides[i].classList.add("is-active");
      void dd[i].offsetWidth; dd[i].classList.add("is-active");
      cap.classList.add("is-out");
      setTimeout(() => { cap.textContent = HERO_SLIDES[i].caption; cap.classList.remove("is-out"); }, 500);
    }, 6000);
  }

  /* ---------- MARQUEE ---------- */
  const words = ["Wholesale & Bulk Orders", "Jewellery Shops", "Boutiques", "Online Resellers", "Wedding & Event Planners", "Corporate Gifting", "Custom Designs on 100+ Pieces", "थोक में भरोसा", "Delivery All Over India", "Since 2012"];
  const row = words.map((w) => `<span class="marquee__item">${w}${I.sparkle}</span>`).join("");
  $("#marquee").innerHTML = row + row;

  // Use the chosen picture if that product still exists; otherwise the first matching product's photo
  const pictureFor = (ref, match) => {
    const id = String(ref || "").split("#")[0];
    if (/^https?:/i.test(ref) || getProduct(id)) return ref;
    const p = PRODUCTS.find(match) || PRODUCTS[0];
    return p ? p.id : "";
  };

  /* ---------- CATEGORY CIRCLES ---------- */
  $("#cat-circles").innerHTML = Object.entries(CATEGORIES).map(([k, c]) => {
    const n = PRODUCTS.filter((p) => p.category === k && !p.limited).length;
    return `<a class="cat-circle" href="shop.html?category=${k}">
      <div class="cat-circle__img"><img src="${productImage(pictureFor(c.image, (p) => p.category === k))}" alt="${esc(c.label)}" loading="lazy"></div>
      <div class="cat-circle__name">${esc(c.label)}</div><span class="cat-circle__hi">${esc(c.hi)}</span>
      <span class="cat-circle__count">${n} design${n === 1 ? "" : "s"}</span></a>`;
  }).join("");

  /* ---------- FEATURED TABS (Bestsellers / New / Bridal) ---------- */
  const track = $("#featured-track");
  function showFeatured(badge) {
    const list = PRODUCTS.filter((p) => p.badges.includes(badge) && !p.limited);
    track.innerHTML = list.map((p) => productCard(p, { reveal: false })).join("");
    track.scrollLeft = 0;
    Wish.sync();
    track.dispatchEvent(new Event("scroll"));
  }
  $$("#feature-tabs .tab").forEach((t) => t.addEventListener("click", () => {
    $$("#feature-tabs .tab").forEach((x) => x.setAttribute("aria-selected", x === t));
    showFeatured(t.dataset.badge);
  }));
  showFeatured("Bestseller");
  initCarousel($("#featured"));

  /* ---------- OCCASIONS ---------- */
  $("#occasions").innerHTML = Object.entries(OCCASIONS).map(([k, o]) => `
    <a class="occasion" href="shop.html?occasion=${k}">
      <img src="${productImage(pictureFor(o.image, (p) => p.occasions.includes(k)))}" alt="" loading="lazy">
      <span class="occasion__text"><span class="occasion__hi">${esc(o.hi)}</span>
      <span class="occasion__name">${esc(o.label)} ${I.arrow}</span></span></a>`).join("");

  /* ---------- REELS + STORY VIEWER ---------- */
  const reelsEl = $("#reels");
  // keep only products that still exist (e.g. after editing the Google Sheet); refill empty reels with the latest designs
  REELS.forEach((r, i) => {
    r.slides = r.slides.filter((id) => getProduct(id));
    if (!r.slides.length) r.slides = PRODUCTS.slice(i * 3, i * 3 + 4).map((p) => p.id);
  });
  reelsEl.innerHTML = REELS.map((r, i) => {
    const first = getProduct(r.slides[0]);
    const stage = r.video
      ? `<video src="${esc(r.video)}" muted loop playsinline preload="metadata" poster="${first ? SRC(first.images[0]) : ""}"></video>`
      : `<div class="reel__stage">${r.slides.map((id, n) => { const p = getProduct(id); return p ? `<img src="${SRC(p.images[0])}" alt="" loading="lazy" class="${n === 0 ? "is-active" : ""}">` : ""; }).join("")}</div>`;
    return `<button class="reel" data-reel="${i}" aria-label="Play reel: ${esc(r.title)}">
      ${stage}
      <span class="reel__top"><span class="reel__avatar">${I.sparkle}</span>shreeshyam_jewellers01</span>
      <span class="reel__play">${I.play}</span>
      <span class="reel__bottom"><span class="reel__hi">${esc(r.hi)}</span><span class="reel__title">${esc(r.title)}</span></span>
    </button>`;
  }).join("");

  // Animate reel thumbnails while visible
  if (!reduceMotion) {
    const visible = new Set();
    const io = new IntersectionObserver((en) => en.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))), { threshold: 0.4 });
    $$(".reel", reelsEl).forEach((r) => io.observe(r));
    setInterval(() => {
      visible.forEach((reel) => {
        const v = reel.querySelector("video");
        if (v) { v.play().catch(() => {}); return; }
        const imgs = $$(".reel__stage img", reel); if (imgs.length < 2) return;
        const cur = imgs.findIndex((x) => x.classList.contains("is-active"));
        imgs[cur].classList.remove("is-active"); imgs[(cur + 1) % imgs.length].classList.add("is-active");
      });
    }, 3200);
  }

  const story = $("#story");
  const S = { reel: 0, i: 0, timer: null, paused: false, slides: [] };
  $(".reel__avatar", story).innerHTML = I.sparkle;
  function storyShow() {
    clearTimeout(S.timer);
    const r = REELS[S.reel], dur = 5000;
    const bars = $(".story__bars", story);
    if (r.video) {
      bars.innerHTML = `<span class="active"><i style="--dur:0s"></i></span>`;
      $(".story__media", story).innerHTML = `<video src="${esc(r.video)}" autoplay playsinline controls></video>`;
      const p = getProduct(r.slides[0]);
      fillInfo(r, p);
      return;
    }
    const p = getProduct(r.slides[S.i]);
    bars.innerHTML = r.slides.map((_, n) => `<span class="${n < S.i ? "done" : n === S.i ? "active" : ""}"><i style="--dur:${dur}ms"></i></span>`).join("");
    $(".story__media", story).innerHTML = p ? `<img src="${SRC(p.images[0])}" alt="${esc(p.name)}">` : "";
    fillInfo(r, p);
    if (!reduceMotion) S.timer = setTimeout(() => storyStep(1), dur);
  }
  function fillInfo(r, p) {
    $(".story__title", story).innerHTML = `<span class="gold-text">${esc(r.title)}</span>`;
    $(".story__product", story).textContent = p ? p.name : "";
    $(".story__ctas", story).innerHTML = p
      ? `<a class="btn btn-wa" href="${waLink(waProductMsg(p))}" target="_blank" rel="noopener">${I.wa} ${p.limited ? "Order" : "Enquire"}</a><a class="btn btn-gold" href="${SSJ.productUrl(p)}">View design</a>`
      : "";
    if (r.instagramUrl) $(".story__ctas", story).insertAdjacentHTML("beforeend", `<a class="btn btn-outline" style="color:#fff" href="${esc(r.instagramUrl)}" target="_blank" rel="noopener">${I.ig}</a>`);
  }
  function storyStep(d) {
    const r = REELS[S.reel];
    S.i += d;
    if (S.i >= r.slides.length || r.video) { if (S.reel < REELS.length - 1 && d > 0) { S.reel++; S.i = 0; } else if (d > 0) { return storyClose(); } }
    if (S.i < 0) { if (S.reel > 0) { S.reel--; S.i = REELS[S.reel].slides.length - 1; } else S.i = 0; }
    storyShow();
  }
  function storyClose() { clearTimeout(S.timer); $(".story__media", story).innerHTML = ""; closeLayer(story); }
  reelsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-reel]"); if (!b) return;
    S.reel = +b.dataset.reel; S.i = 0; openLayer(story, "[data-story-close]"); storyShow();
  });
  $(".story__tap--prev", story).addEventListener("click", () => storyStep(-1));
  $(".story__tap--next", story).addEventListener("click", () => storyStep(1));
  $("[data-story-close]", story).addEventListener("click", storyClose);
  story.addEventListener("ssj:close", () => { clearTimeout(S.timer); $(".story__media", story).innerHTML = ""; });
  story.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") storyStep(1); if (e.key === "ArrowLeft") storyStep(-1); });
  // Hold to pause (like Instagram); a quick tap moves to the next/previous photo
  const frame = $(".story__frame", story);
  let pressAt = 0;
  frame.addEventListener("pointerdown", (e) => { if (e.target.closest("a, [data-story-close]")) return; pressAt = Date.now(); S.timerHeld = setTimeout(() => { S.paused = true; story.classList.add("is-paused"); clearTimeout(S.timer); }, 250); });
  frame.addEventListener("pointerup", () => { clearTimeout(S.timerHeld); if (S.paused) { S.paused = false; story.classList.remove("is-paused"); S.justHeld = true; storyShow(); } });
  [".story__tap--prev", ".story__tap--next"].forEach((sel) => $(sel, story).addEventListener("click", (e) => { if (S.justHeld) { S.justHeld = false; e.stopImmediatePropagation(); } }, true));

  /* ---------- LIMITED EDITION (individual buyers) ---------- */
  const lim = PRODUCTS.filter((p) => p.limited).slice(0, 4);
  const limGrid = $("#limited-grid");
  if (limGrid) { if (lim.length) limGrid.innerHTML = lim.map((p) => productCard(p)).join(""); else limGrid.closest("section").hidden = true; }

  /* ---------- COUNTERS ---------- */
  $("#stats").innerHTML = SITE.stats.map((s) => `
    <div class="stat${s.placeholder ? " ph" : ""}" ${s.placeholder ? 'title="Placeholder — change in config.js"' : ""}>
      <div class="stat__num"><span data-count="${s.value}" ${s.noComma ? 'data-nocomma="1"' : ""}>0</span>${esc(s.suffix)}</div>
      <div class="stat__label">${esc(s.label)}</div></div>`).join("");

  /* ---------- CUSTOMER REVIEWS (from the Reviews Google Sheet) ----------
     Columns: name, business, city, review, rating (1–5), show (yes/no).
     The section stays hidden until the sheet has at least one review. */
  if (SITE.reviewsSheetUrl) {
    const url = SSJ.sheetCsvUrl(SITE.reviewsSheetUrl);
    fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Date.now(), { cache: "no-store" })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then((text) => {
        const rows = SSJ.parseCSV(text).filter((r) => r.some((c) => c.trim()));
        const head = (rows.shift() || []).map((h) => SSJ.slugify(h).replace(/-/g, "_"));
        const get = (r, n) => { const i = head.indexOf(n); return i > -1 ? (r[i] || "").trim() : ""; };
        const reviews = rows
          .filter((r) => get(r, "review") && !/^(no|hide|n|false)$/i.test(get(r, "show")))
          .map((r) => ({ name: get(r, "name") || "Customer", business: get(r, "business"), city: get(r, "city"), text: get(r, "review"), rating: Math.max(1, Math.min(5, parseInt(get(r, "rating"), 10) || 5)) }));
        if (!reviews.length) return;
        $("#reviews-grid").innerHTML = reviews.slice(0, 6).map((v) => `
          <figure class="testi" data-reveal>
            <div class="testi__stars" aria-label="${v.rating} out of 5 stars">${"★".repeat(v.rating)}${"☆".repeat(5 - v.rating)}</div>
            <blockquote class="testi__text">${esc(v.text)}</blockquote>
            <figcaption class="testi__who"><span class="testi__avatar">${esc(v.name.charAt(0).toUpperCase())}</span>
              <span><strong>${esc(v.name)}</strong>${v.business || v.city ? "<br>" + esc([v.business, v.city].filter(Boolean).join(", ")) : ""}</span></figcaption>
          </figure>`).join("");
        $("#reviews").hidden = false;
        initReveal($("#reviews"));
      })
      .catch((err) => console.warn("[Shree Shyam] Could not load the reviews sheet:", err.message));
  }

  /* ---------- INSTAGRAM GRID ---------- */
  const igPics = ["ruby-blossom-set", "mint-medallion-set", "sapphire-lotus-choker-set", "rose-flower-set", "heart-tennis-set", "emerald-geometric-set"];
  const igList = igPics.map(getProduct).filter(Boolean);
  for (const p of PRODUCTS) { if (igList.length >= 6) break; if (!igList.includes(p)) igList.push(p); }
  $("#ig-grid").innerHTML = igList.map((p) => {
    return `<a class="ig-tile" href="${esc(SITE.instagramUrl)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on Instagram"><img src="${SRC(p.images[0])}" alt="${esc(p.name)}" loading="lazy">${I.ig}</a>`;
  }).join("");

  initReveal();
  initCounters();
  Wish.sync();
});
