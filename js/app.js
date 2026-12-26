{
  const { categories: C, words: W } = window.MARMA;
  const $ = (id) => document.getElementById(id);

  let uid = 0;
  const art = (key) => (window.ART[key] || window.ART._blank).replaceAll("§", "_" + ++uid);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = (s) => String(s).normalize("NFC").toLowerCase();
  const catOf = (id) => C.find((c) => c.id === id) || { id, en: id, bn: "" };
  const pic = (w) => (w.img ? `<img src="${esc(w.img)}" alt="" loading="lazy">` : art(w.art || w.id));

  const flipIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 3v4h-4M6 21v-4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const card = (w, extra = "") => {
    const c = catOf(w.cat);
    return `<article class="card c-${esc(w.cat)} ${extra}" data-id="${esc(w.id)}">
      <button class="flip" type="button" aria-pressed="false" aria-label="${esc(w.en)}. Tap to show the names">
        <span class="inner">
          <span class="face front">
            <span class="tag">${esc(c.en)}</span>
            <span class="art">${pic(w)}</span>
            <span class="hint">${flipIcon}Tap to flip</span>
          </span>
          <span class="face back">
            <span class="tag">${esc(c.en)}${c.bn ? " · " + esc(c.bn) : ""}</span>
            <span class="row"><span class="lab">English</span><span class="val">${esc(w.en)}</span></span>
            <span class="row"><span class="lab">Bengali · বাংলা</span><span class="val" lang="bn">${esc(w.bn)}</span></span>
            <span class="row mm"><span class="lab">Marma · মারমা</span><span class="val" lang="rmz-Beng">${esc(w.mm)}</span></span>
          </span>
        </span>
      </button>
    </article>`;
  };

  /* Title page: featured card and figures */
  const feat = W.find((w) => w.id === "mango") || W[0];
  $("hero-card").innerHTML = card(feat, "big");
  $("n-words").textContent = W.length;
  $("n-cats").textContent = C.length;

  /* Category tiles */
  const state = { cat: "all", q: "" };
  const tiles = [{ id: "all", en: "All words", bn: "সব শব্দ" }, ...C];
  $("tiles").innerHTML = tiles.map((c) => {
    const n = c.id === "all" ? W.length : W.filter((w) => w.cat === c.id).length;
    const ico = c.id === "all"
      ? `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="8" width="16" height="32" rx="3" fill="currentColor" opacity=".25"/><rect x="26" y="8" width="16" height="32" rx="3" fill="currentColor" opacity=".45"/><path d="M10 16h8M10 22h8M30 16h8M30 22h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`
      : art(c.art);
    return `<button type="button" class="tile c-${esc(c.id)}" id="tile-${esc(c.id)}" data-cat="${esc(c.id)}" aria-pressed="${c.id === "all"}">
      <span class="ico">${ico}</span>
      <span class="tt"><b>${esc(c.en)}</b><span lang="bn">${esc(c.bn)}</span></span>
      <span class="cnt">${n}</span>
    </button>`;
  }).join("");

  /* Word grid */
  $("grid").innerHTML = W.map((w) => card(w)).join("");
  const cards = [...$("grid").querySelectorAll(".card")];

  const apply = () => {
    const q = norm(state.q.trim());
    let shown = 0;
    cards.forEach((el, i) => {
      const w = W[i];
      const ok = (state.cat === "all" || w.cat === state.cat) &&
        (!q || norm([w.en, w.bn, w.mm, catOf(w.cat).en, catOf(w.cat).bn].join(" ")).includes(q));
      el.hidden = !ok;
      if (ok) shown++;
    });
    $("count").textContent = shown === 1 ? "1 word" : `${shown} words`;
    $("empty").hidden = shown > 0;
    $("empty-q").textContent = state.q.trim();
    $("flip-all").disabled = shown === 0;
    document.querySelectorAll(".tile").forEach((t) => t.setAttribute("aria-pressed", t.dataset.cat === state.cat));
  };

  const setFlip = (el, on) => {
    el.classList.toggle("on", on);
    el.querySelector(".flip").setAttribute("aria-pressed", on);
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".flip");
    if (b) {
      const el = b.closest(".card");
      setFlip(el, !el.classList.contains("on"));
    }
  });

  $("tiles").addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (!t) return;
    state.cat = t.dataset.cat;
    try { localStorage.setItem("marma-cat", state.cat); } catch (_) {}
    apply();
  });

  $("q").addEventListener("input", (e) => { state.q = e.target.value; apply(); });

  $("clear").addEventListener("click", () => {
    state.q = ""; state.cat = "all"; $("q").value = ""; apply(); $("q").focus();
  });

  $("flip-all").addEventListener("click", () => {
    const vis = cards.filter((c) => !c.hidden);
    const on = !vis.every((c) => c.classList.contains("on"));
    vis.forEach((c) => setFlip(c, on));
    $("flip-all").textContent = on ? "Show pictures" : "Reveal all names";
  });

  try {
    const saved = localStorage.getItem("marma-cat");
    if (saved && tiles.some((t) => t.id === saved)) state.cat = saved;
  } catch (_) {}

  const nav = document.querySelector(".nav");
  $("menu").addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    $("menu").setAttribute("aria-expanded", open);
  });
  $("nav-links").addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("open"); $("menu").setAttribute("aria-expanded", false); }
  });

  $("year").textContent = new Date().getFullYear();
  apply();
}
