{
  const { categories: C, words: W } = window.MARMA;
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(W.map((w) => [w.id, w]));

  let uid = 0;
  const art = (key) => (window.ART[key] || window.ART._blank).replaceAll("§", "_" + ++uid);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = (s) => String(s).normalize("NFC").toLowerCase();
  const catOf = (id) => C.find((c) => c.id === id) || { id, en: id, bn: "" };
  const pic = (w) => (w.img ? `<img src="${esc(w.img)}" alt="" loading="lazy">` : art(w.art || w.id));

  const flipIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 3v4h-4M6 21v-4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const spkIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const LANG = { en: "English", bn: "Bengali", mm: "Marma" };
  const spk = (w, lang, hidden) =>
    `<button class="spk" type="button" data-lang="${lang}" aria-label="Play ${LANG[lang]} voice: ${esc(w.en)}"${hidden ? " hidden" : ""}>${spkIcon}</button>`;

  const card = (w, extra = "") => {
    const c = catOf(w.cat);
    return `<article class="card c-${esc(w.cat)} ${extra}" data-id="${esc(w.id)}">
      <div class="inner">
        <button class="face front" type="button" aria-label="${esc(w.en)}. Show the names">
          <span class="tag">${esc(c.en)}</span>
          <span class="art">${pic(w)}</span>
          <span class="hint">${flipIcon}Tap to flip</span>
        </button>
        <div class="face back" inert>
          <div class="bar">
            <span class="tag">${esc(c.en)}${c.bn ? " · " + esc(c.bn) : ""}</span>
            <button class="back-btn" type="button" aria-label="Flip back to the picture">${flipIcon}</button>
          </div>
          <div class="row"><span class="lab">English ${spk(w, "en")}</span><span class="val">${esc(w.en)}</span></div>
          <div class="row"><span class="lab">Bengali · বাংলা ${spk(w, "bn")}</span><span class="val" lang="bn">${esc(w.bn)}</span></div>
          <div class="row mm"><span class="lab">Marma · মারমা ${spk(w, "mm")}</span><span class="val" lang="rmz-Beng">${esc(w.mm)}</span></div>
        </div>
      </div>
    </article>`;
  };

  /* ---------- Voice notes ---------- */
  const toastEl = $("toast");
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2800);
  };

  /* Your recording (.wav) first, then the ready-made voice file (.mp3).
     Recordings are looked for when a card flips, so a tap can start the
     right file at once (iPhones only allow sound started by the tap itself). */
  const recorded = new Set();
  const srcsFor = (w, lang) => {
    const wav = `audio/${w.id}-${lang}.wav`;
    return [w.audio && w.audio[lang], recorded.has(wav) && wav, `audio/${w.id}-${lang}.mp3`].filter(Boolean);
  };
  const findRecordings = (el) => {
    if (el.dataset.chk) return;
    el.dataset.chk = "1";
    for (const lang of ["mm", "bn", "en"]) {
      const a = new Audio();
      a.preload = "metadata";
      a.onloadedmetadata = () => recorded.add(a.dataset.src);
      a.dataset.src = `audio/${el.dataset.id}-${lang}.wav`;
      a.src = a.dataset.src;
    }
  };
  const missing = new Set();
  let cur = null, curBtn = null;

  const stop = () => {
    if (cur) { cur.pause(); cur = null; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (curBtn) { curBtn.classList.remove("playing"); curBtn = null; }
  };
  const done = (btn) => { btn.classList.remove("playing"); if (curBtn === btn) curBtn = null; };

  let voices = [];
  const loadVoices = () => { voices = "speechSynthesis" in window ? speechSynthesis.getVoices() : []; };
  loadVoices();
  if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", loadVoices);
  const voiceFor = (lang) => {
    const vs = voices.filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith(lang));
    return vs.find((v) => /-(us|gb|bd)$/i.test(v.lang.replace("_", "-"))) || vs[0];
  };

  const tts = (text, lang, btn) => {
    if (!("speechSynthesis" in window)) { toast("This browser cannot speak words aloud"); return done(btn); }
    if (!voices.length) loadVoices();
    const v = voiceFor(lang);
    if (lang === "bn" && !v) { toast("This device has no Bengali voice installed"); return done(btn); }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "bn" ? "bn-BD" : "en-US";
    if (v) u.voice = v;
    u.rate = 0.85;
    u.onend = u.onerror = () => done(btn);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  };

  /* Read exactly as written; only "a / b" (two spellings) becomes "a, b" */
  const speakable = (s) => s.replace(/\s*\/\s*/g, ", ");

  const play = (btn) => {
    const wasPlaying = btn === curBtn;
    stop();
    if (wasPlaying) return;
    const w = byId[btn.closest(".card").dataset.id];
    const lang = btn.dataset.lang;
    const text = w[lang];
    const srcs = srcsFor(w, lang).filter((s) => !missing.has(s));
    btn.classList.add("playing");
    curBtn = btn;
    /* Last resort: the device's own voice. Marma is written in Bengali letters, so the Bengali voice reads it */
    const fallback = () => (lang === "mm" ? tts(speakable(text), "bn", btn) : tts(text, lang, btn));
    const next = () => {
      const src = srcs.shift();
      if (!src) return fallback();
      const a = new Audio(src);
      cur = a;
      a.onended = () => done(btn);
      a.play().catch(() => {
        if (cur !== a) return;
        cur = null;
        missing.add(src);
        next();
      });
    };
    next();
  };

  /* ---------- Title page ---------- */
  const feat = byId.mango || W[0];
  $("hero-card").innerHTML = card(feat, "big");
  $("n-words").textContent = W.length;
  $("n-cats").textContent = C.length;

  /* ---------- Category tiles ---------- */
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

  /* ---------- Word grid ---------- */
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

  const setFlip = (el, on, focus) => {
    el.classList.toggle("on", on);
    const front = el.querySelector(".front"), back = el.querySelector(".back");
    front.inert = on;
    back.inert = !on;
    if (on) findRecordings(el);
    else if (curBtn && el.contains(curBtn)) stop();
    if (focus) (on ? back.querySelector(".back-btn") : front).focus({ preventScroll: true });
  };

  document.addEventListener("click", (e) => {
    const s = e.target.closest(".spk");
    if (s) return play(s);
    const f = e.target.closest(".front");
    if (f) return setFlip(f.closest(".card"), true, e.detail === 0);
    const b = e.target.closest(".back");
    if (b) setFlip(b.closest(".card"), false, e.detail === 0);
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

  /* ---------- Mobile menu ---------- */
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
