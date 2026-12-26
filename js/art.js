/*
  Illustrations for each word, as inline SVG (200 x 200).
  The key must match the word's `id` in data.js.
  "§" is replaced with a unique number each time a picture is drawn,
  so gradient ids never clash on the page.
*/
(() => {
  const lg = (id, a, b, x1 = 0, y1 = 0, x2 = 1, y2 = 1) =>
    `<linearGradient id="${id}§" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const svg = (defs, body) =>
    `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`;
  const ground = (rx = 60, cy = 180) =>
    `<ellipse cx="100" cy="${cy}" rx="${rx}" ry="8" fill="#000" opacity=".13"/>`;

  /* ---------- Mango ---------- */
  const mP = "M104 46C146 42 170 80 162 120C154 160 118 178 88 170C56 162 38 132 44 100C50 70 72 48 104 46Z";
  const mango = svg(
    lg("mgA", "#ffd84a", "#f0861c", .2, 0, .8, 1) +
    `<radialGradient id="mgB§" cx=".8" cy=".22" r=".5"><stop offset="0" stop-color="#e4472b" stop-opacity=".9"/><stop offset="1" stop-color="#e4472b" stop-opacity="0"/></radialGradient>` +
    `<clipPath id="mgC§"><path d="${mP}"/></clipPath>`,
    ground(58) +
    `<path d="${mP}" fill="url(#mgA§)"/><path d="${mP}" fill="url(#mgB§)"/>` +
    `<g clip-path="url(#mgC§)"><ellipse cx="132" cy="160" rx="76" ry="44" fill="#b9501a" opacity=".32"/></g>` +
    `<ellipse cx="76" cy="90" rx="12" ry="24" transform="rotate(28 76 90)" fill="#fff" opacity=".38"/>` +
    `<path d="M104 48C104 38 108 31 114 26" stroke="#6b4a22" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<path d="M112 30C128 8 160 8 174 22C156 38 130 42 112 30Z" fill="#43a04c"/>` +
    `<path d="M112 30C132 23 152 19 172 22" stroke="#2c7a37" stroke-width="2" fill="none"/>`
  );

  /* ---------- Guava ---------- */
  const seeds = Array.from({ length: 9 }, (_, i) => {
    const a = i * 2 * Math.PI / 9;
    return `<ellipse cx="${(144 + 15 * Math.cos(a)).toFixed(1)}" cy="${(140 + 15 * Math.sin(a)).toFixed(1)}" rx="2.6" ry="3.4" fill="#fbe7b8" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(144 + 15 * Math.cos(a)).toFixed(1)} ${(140 + 15 * Math.sin(a)).toFixed(1)})"/>`;
  }).join("");
  const guava = svg(
    lg("gvA", "#cfe873", "#629a2c", .1, 0, .9, 1) +
    `<radialGradient id="gvF§" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#ffc2c8"/><stop offset="1" stop-color="#f2788a"/></radialGradient>` +
    `<clipPath id="gvC§"><circle cx="84" cy="108" r="54"/></clipPath>`,
    ground(66) +
    `<circle cx="84" cy="108" r="54" fill="url(#gvA§)"/>` +
    `<g clip-path="url(#gvC§)"><circle cx="116" cy="142" r="58" fill="#3f6f1c" opacity=".28"/></g>` +
    `<ellipse cx="62" cy="84" rx="12" ry="18" transform="rotate(35 62 84)" fill="#fff" opacity=".35"/>` +
    `<path d="M84 55C84 46 88 40 94 36" stroke="#5c4120" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<path d="M92 38C104 20 132 18 144 28C128 42 106 46 92 38Z" fill="#3f8f3f"/>` +
    `<circle cx="144" cy="140" r="38" fill="#8fbf3f"/><circle cx="144" cy="140" r="33" fill="url(#gvF§)"/>` +
    `<circle cx="144" cy="140" r="9" fill="#f9a3ae"/>` + seeds +
    `<path d="M112 120A38 38 0 0 1 172 114" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`
  );

  /* ---------- Pineapple ---------- */
  const pB = `<ellipse cx="100" cy="132" rx="42" ry="50"/>`;
  const pineapple = svg(
    lg("ppA", "#ffd256", "#d4801c", .2, 0, .8, 1) +
    `<pattern id="ppP§" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45 100 130)"><path d="M0 0H18M0 0V18" stroke="#8a4f0e" stroke-width="1.8" opacity=".55"/><circle cx="9" cy="9" r="2" fill="#8a4f0e" opacity=".45"/></pattern>` +
    `<clipPath id="ppC§">${pB}</clipPath>`,
    ground(52, 184) +
    `<g fill="#2e7438"><path d="M94 88C78 78 62 74 46 76C62 66 84 70 100 86Z"/><path d="M106 88C122 78 138 74 154 76C138 66 116 70 100 86Z"/></g>` +
    `<g fill="#3c9447"><path d="M96 86C84 66 72 52 58 42C78 46 94 62 104 84Z"/><path d="M104 86C116 66 128 52 142 42C122 46 106 62 96 84Z"/></g>` +
    `<path d="M100 88C95 62 97 38 100 12C104 38 106 62 102 88Z" fill="#4caf55"/>` +
    `<ellipse cx="100" cy="132" rx="42" ry="50" fill="url(#ppA§)"/>` +
    `<ellipse cx="100" cy="132" rx="42" ry="50" fill="url(#ppP§)"/>` +
    `<g clip-path="url(#ppC§)"><ellipse cx="134" cy="160" rx="44" ry="60" fill="#8a4a0c" opacity=".28"/></g>` +
    `<ellipse cx="80" cy="110" rx="9" ry="20" transform="rotate(20 80 110)" fill="#fff" opacity=".32"/>`
  );

  /* ---------- Eggplant ---------- */
  const eP = "M80 60C58 80 46 128 66 158C86 186 142 182 160 152C176 126 160 102 132 90C112 82 102 70 98 60Z";
  const eggplant = svg(
    lg("egA", "#8e47ad", "#36104a", .1, 0, .9, 1) +
    `<clipPath id="egC§"><path d="${eP}"/></clipPath>`,
    ground(58) +
    `<path d="${eP}" fill="url(#egA§)"/>` +
    `<g clip-path="url(#egC§)"><ellipse cx="140" cy="168" rx="60" ry="40" fill="#1c0628" opacity=".4"/></g>` +
    `<path d="M70 100C64 120 66 140 80 154" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".28"/>` +
    `<path d="M66 60C74 74 98 80 116 66C110 82 96 88 86 90C80 80 72 70 66 60Z" fill="#4f9a3c"/>` +
    `<path d="M88 64L70 80L90 74L94 92L100 74L118 80Z" fill="#3d8430"/>` +
    `<path d="M90 64C90 48 96 38 108 30" stroke="#3f7f30" stroke-width="7" fill="none" stroke-linecap="round"/>`
  );

  /* ---------- Bamboo shoot ---------- */
  const bP = "M100 24C114 60 140 112 140 156C126 170 74 170 60 156C60 112 86 60 100 24Z";
  const bamboo = svg(
    lg("bbA", "#ecd08f", "#a3713a", 0, 0, 1, 0) +
    lg("bbS", "#8a5c33", "#5c3a1e", 0, 0, 0, 1) +
    `<clipPath id="bbC§"><path d="${bP}"/></clipPath>`,
    `<ellipse cx="100" cy="166" rx="74" ry="16" fill="url(#bbS§)"/>` +
    `<path d="${bP}" fill="url(#bbA§)"/>` +
    `<g clip-path="url(#bbC§)"><path d="M104 20C120 70 150 120 150 170H110C112 120 108 70 104 20Z" fill="#6a4318" opacity=".22"/></g>` +
    `<g stroke="#7a5226" stroke-width="2.6" fill="none" opacity=".75" stroke-linecap="round">` +
    `<path d="M62 150Q100 118 138 140"/><path d="M66 124Q100 94 132 110"/><path d="M75 98Q100 72 124 84"/><path d="M85 72Q100 52 114 60"/></g>` +
    `<path d="M100 24C97 40 92 52 88 60C94 50 100 46 106 44C104 36 102 30 100 24Z" fill="#a8b956"/>` +
    `<path d="M100 26C96 16 92 12 84 8" stroke="#94a447" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<path d="M76 120C76 100 84 80 92 62" stroke="#fff" stroke-width="5" fill="none" opacity=".3" stroke-linecap="round"/>` +
    `<ellipse cx="46" cy="164" rx="8" ry="4" fill="#4a2e17"/><ellipse cx="156" cy="168" rx="10" ry="4" fill="#4a2e17"/>`
  );

  /* ---------- Banyan ---------- */
  const banyan = svg(
    lg("bnA", "#6cc165", "#1f6a34", .2, 0, .8, 1) +
    lg("bnT", "#8a5f38", "#5a3a1e", 0, 0, 1, 0),
    ground(86, 182) +
    `<g stroke="#7a5432" stroke-linecap="round" fill="none">` +
    `<path d="M34 108V180M46 112V180M60 116V180M140 116V180M154 112V180M166 108V180" stroke-width="2.5"/>` +
    `<path d="M52 114V180M148 114V180" stroke-width="6"/></g>` +
    `<path d="M86 180C90 152 88 130 80 112H120C112 130 110 152 114 180Z" fill="url(#bnT§)"/>` +
    `<path d="M100 112C104 140 106 160 104 180H114C110 152 112 130 120 112Z" fill="#3e2612" opacity=".35"/>` +
    `<g fill="url(#bnA§)"><circle cx="58" cy="86" r="34"/><circle cx="142" cy="86" r="34"/><circle cx="100" cy="68" r="44"/>` +
    `<circle cx="34" cy="104" r="22"/><circle cx="166" cy="104" r="22"/><ellipse cx="100" cy="102" rx="66" ry="20"/></g>` +
    `<ellipse cx="100" cy="112" rx="72" ry="10" fill="#174f27" opacity=".55"/>` +
    `<g fill="#9ad98a" opacity=".45"><circle cx="84" cy="50" r="14"/><circle cx="46" cy="72" r="10"/><circle cx="130" cy="70" r="9"/></g>`
  );

  /* ---------- Burmese teak ---------- */
  const teak = svg(
    lg("tkA", "#7cb957", "#2a6630", .2, 0, .8, 1) +
    lg("tkT", "#93633a", "#5b3b1f", 0, 0, 1, 0),
    ground(48, 184) +
    `<path d="M93 182C96 144 96 112 97 76H105C106 112 106 144 109 182Z" fill="url(#tkT§)"/>` +
    `<path d="M101 76C102 112 103 144 105 182H109C106 144 106 112 105 76Z" fill="#3a2410" opacity=".35"/>` +
    `<path d="M98 120L74 100M104 108L130 90" stroke="#6b4626" stroke-width="4" stroke-linecap="round"/>` +
    `<g fill="url(#tkA§)"><ellipse cx="100" cy="70" rx="46" ry="54"/><ellipse cx="66" cy="98" rx="28" ry="22"/><ellipse cx="136" cy="90" rx="28" ry="24"/></g>` +
    `<g fill="#3f8a3a"><ellipse cx="46" cy="96" rx="20" ry="11" transform="rotate(-25 46 96)"/><ellipse cx="156" cy="84" rx="20" ry="11" transform="rotate(25 156 84)"/></g>` +
    `<g stroke="#2a6630" stroke-width="1.6"><path d="M30 104L62 88"/><path d="M140 76L172 92"/></g>` +
    `<ellipse cx="104" cy="118" rx="44" ry="8" fill="#1d4f22" opacity=".45"/>` +
    `<g fill="#aee08a" opacity=".45"><circle cx="84" cy="44" r="12"/><circle cx="60" cy="88" r="8"/></g>` +
    `<g fill="#f7eed2"><circle cx="88" cy="22" r="3.4"/><circle cx="96" cy="16" r="3.4"/><circle cx="104" cy="14" r="3.4"/><circle cx="112" cy="20" r="3.4"/><circle cx="100" cy="24" r="3"/><circle cx="118" cy="28" r="3"/><circle cx="82" cy="30" r="3"/></g>`
  );

  /* ---------- Placeholder for words without a drawing ---------- */
  const _blank = svg("",
    ground(50) +
    `<circle cx="100" cy="100" r="56" fill="currentColor" opacity=".12"/>` +
    `<path d="M76 124L92 104L104 116L116 98L132 124Z" fill="currentColor" opacity=".35"/>` +
    `<circle cx="84" cy="84" r="8" fill="currentColor" opacity=".35"/>`
  );

  window.ART = { mango, guava, pineapple, eggplant, bamboo, banyan, teak, _blank };
})();
