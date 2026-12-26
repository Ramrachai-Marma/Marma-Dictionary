{
  const { words: W } = window.MARMA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let uid = 0;
  const art = (key) => (window.ART[key] || window.ART._blank).replaceAll("§", "_" + ++uid);
  const LANGS = [["mm", "Marma · মারমা"], ["bn", "Bengali · বাংলা"], ["en", "English"]];
  const RATE = 22050;

  let toastT;
  const toast = (msg) => {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 3200);
  };

  $("list").innerHTML = W.map((w) => `
    <section class="word c-${esc(w.cat)}">
      <div class="pic">${w.img ? `<img src="${esc(w.img)}" alt="">` : art(w.art || w.id)}</div>
      <div>
        <h2>${esc(w.en)}</h2>
        <p class="names"><span lang="bn">${esc(w.bn)}</span> · <span lang="rmz-Beng">${esc(w.mm)}</span></p>
        <div class="slots">
          ${LANGS.map(([l, name]) => `
          <div class="slot ${l}" data-id="${esc(w.id)}" data-lang="${l}">
            <div class="slot-h"><span>${name}</span><span class="st">Not recorded</span></div>
            <div class="acts">
              <button type="button" class="r" data-a="rec">Record</button>
              <button type="button" data-a="play" disabled>Play</button>
              <button type="button" data-a="save" disabled>Save</button>
              <label>File<input type="file" accept="audio/*" id="f-${esc(w.id)}-${l}" aria-label="Choose an audio file for ${esc(w.en)} (${l})"></label>
            </div>
          </div>`).join("")}
        </div>
      </div>
    </section>`).join("");

  /* ---------- audio helpers ---------- */
  const decode = (data) => new Promise((ok, fail) =>
    new OfflineAudioContext(1, 1, 44100).decodeAudioData(data, ok, fail));

  const process = async (blob) => {
    const raw = await decode(await blob.arrayBuffer());
    const len = Math.ceil(raw.duration * RATE);
    const off = new OfflineAudioContext(1, Math.max(len, 1), RATE);
    const s = off.createBufferSource();
    s.buffer = raw;
    s.connect(off.destination);
    s.start();
    const mono = (await off.startRendering()).getChannelData(0);

    let peak = 0;
    for (const v of mono) peak = Math.max(peak, Math.abs(v));
    if (peak < 0.01) throw new Error("silent");
    const th = peak * 0.06, pad = Math.round(RATE * 0.12);
    let a = 0, b = mono.length - 1;
    while (a < b && Math.abs(mono[a]) < th) a++;
    while (b > a && Math.abs(mono[b]) < th) b--;
    const cut = mono.subarray(Math.max(0, a - pad), Math.min(mono.length, b + pad));
    const gain = 0.9 / peak;

    const buf = new ArrayBuffer(44 + cut.length * 2);
    const d = new DataView(buf);
    const str = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
    str(0, "RIFF"); d.setUint32(4, 36 + cut.length * 2, true); str(8, "WAVE");
    str(12, "fmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
    d.setUint32(24, RATE, true); d.setUint32(28, RATE * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true);
    str(36, "data"); d.setUint32(40, cut.length * 2, true);
    cut.forEach((v, i) => d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v * gain)) * 0x7fff, true));
    return { wav: new Blob([buf], { type: "audio/wav" }), secs: cut.length / RATE };
  };

  const clips = {};
  const setClip = async (slot, blob) => {
    const st = slot.querySelector(".st");
    st.textContent = "Processing…";
    st.className = "st";
    try {
      const { wav, secs } = await process(blob);
      const key = slot.dataset.id + "-" + slot.dataset.lang;
      if (clips[key]) URL.revokeObjectURL(clips[key]);
      clips[key] = URL.createObjectURL(wav);
      st.textContent = `Ready · ${secs.toFixed(1)} s`;
      st.className = "st ok";
      slot.querySelector('[data-a="play"]').disabled = false;
      slot.querySelector('[data-a="save"]').disabled = false;
    } catch (e) {
      st.textContent = "Not recorded";
      toast(e.message === "silent" ? "That recording was silent. Check your microphone." : "Could not read that audio file.");
    }
  };

  /* ---------- recording ---------- */
  let stream, rec, recSlot;
  const stopRec = () => { if (rec && rec.state === "recording") rec.stop(); };

  const startRec = async (slot) => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      toast("This browser cannot record. Use the File button instead.");
      return;
    }
    try {
      stream ||= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (_) {
      toast("Microphone access was blocked. Allow it in the browser and try again.");
      return;
    }
    const chunks = [];
    rec = new MediaRecorder(stream);
    recSlot = slot;
    const btn = slot.querySelector('[data-a="rec"]');
    btn.textContent = "Stop";
    btn.classList.add("on");
    slot.querySelector(".st").textContent = "Recording…";
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      btn.textContent = "Record again";
      btn.classList.remove("on");
      recSlot = null;
      setClip(slot, new Blob(chunks, { type: rec.mimeType }));
    };
    rec.start();
  };

  let player;
  $("list").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-a]");
    if (!b) return;
    const slot = b.closest(".slot");
    const key = slot.dataset.id + "-" + slot.dataset.lang;
    if (b.dataset.a === "rec") {
      if (recSlot === slot) return stopRec();
      if (recSlot) stopRec();
      startRec(slot);
    } else if (b.dataset.a === "play") {
      if (player) player.pause();
      player = new Audio(clips[key]);
      player.play();
    } else if (b.dataset.a === "save") {
      const a = document.createElement("a");
      a.href = clips[key];
      a.download = key + ".wav";
      document.body.append(a);
      a.click();
      a.remove();
      toast(`Saved ${key}.wav. Put it in the audio folder.`);
    }
  });

  $("list").addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) setClip(e.target.closest(".slot"), f);
    e.target.value = "";
  });
}
