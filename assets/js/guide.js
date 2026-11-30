/* Jewellery guide — tabs, necklace length diagram, bangle finder, bridal checklist */
(function () {
  "use strict";
  const { $, $$, waLink } = SSJ;

  /* Tabs (also opens the right tab from links like guide.html#care) */
  const tabs = $$('.tabs [role="tab"]');
  function select(id, focus) {
    tabs.forEach((t) => {
      const on = t.getAttribute("aria-controls") === id;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
      if (on) t.scrollIntoView({ block: "nearest", inline: "center" });
    });
    history.replaceState(null, "", "#" + id);
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t.getAttribute("aria-controls")));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      select(n.getAttribute("aria-controls"), true);
    });
  });
  const start = location.hash.slice(1);
  if (start && $("#" + start)) select(start);

  /* Necklace length diagram */
  const setLen = (k) => {
    $$(".len-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.len === k));
    $$(".necklace-viz .len").forEach((p) => p.classList.toggle("is-active", p.dataset.len === k));
  };
  $$(".len-btn").forEach((b) => { b.addEventListener("click", () => setLen(b.dataset.len)); b.addEventListener("mouseenter", () => setLen(b.dataset.len)); });
  setLen("princess");

  /* Bangle size finder: hand width (cm) → smallest bangle that fits */
  const hand = $("#hand-cm"), out = $("#bangle-result"), rows = $$("#bangle-table tbody tr");
  hand.addEventListener("input", () => {
    const mm = parseFloat(hand.value) * 10;
    rows.forEach((r) => r.classList.remove("is-hl"));
    if (!mm || mm < 40 || mm > 90) { out.textContent = ""; return; }
    const fit = rows.find((r) => +r.dataset.mm >= mm);
    if (fit) { fit.classList.add("is-hl"); out.textContent = "Try size " + fit.cells[0].textContent; }
    else out.textContent = "Message us for a custom size";
  });

  /* Bridal checklist, saved in this browser */
  const KEY = "ssj-bridal-checklist";
  const boxes = $$("#bridal-list input");
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
  boxes.forEach((b) => (b.checked = saved.includes(b.value)));
  function update() {
    const done = boxes.filter((b) => b.checked);
    try { localStorage.setItem(KEY, JSON.stringify(done.map((b) => b.value))); } catch {}
    $("#bridal-count").textContent = `${done.length} / ${boxes.length}`;
    $("#bridal-bar").style.width = (done.length / boxes.length) * 100 + "%";
    const need = boxes.filter((b) => !b.checked).map((b) => "• " + b.nextElementSibling.textContent);
    $("#bridal-wa").href = waLink(`Hi ${SITE.name}! 🙏 I'm planning my bridal look. I still need:\n\n${need.join("\n") || "(nothing — just want advice!)"}\n\nCan you suggest matching sets?`);
  }
  boxes.forEach((b) => b.addEventListener("change", update));
  update();
})();
