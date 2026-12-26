/* FestivalAssetManager: original SVG artwork. Each scene is drawn on an 800 x 200 canvas. */
(function () {
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const at = (x, y, body, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const anim = (cls, body, delay = 0) => `<g class="${cls}" style="animation-delay:${delay}s">${body}</g>`;
  const circle = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const rect = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
  const path = (d, f, s = "none", w = 0) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;

  /* --- shared pieces; origin is the bottom centre --- */
  const diya = (d = 0) => anim("light", anim("flame", path("M0-38q11 13 0 22q-11-9 0-22", "#fbbf24") + path("M0-30q5 7 0 12q-5-5 0-12", "#fff7cc")), d) +
    path("M-22-16q22 9 44 0q-5 16-22 16t-22-16", "#b45309") + path("M-16-11q16 6 32 0", "none", "#fde68a", 2);
  const flower = (c) => many(6, i => `<ellipse cy="-6" rx="3.5" ry="6" fill="${c}" transform="rotate(${i * 60})"/>`) + circle(0, 0, 3.5, "#fde047");
  const rangoli = (colors) => colors.map((c, i) => circle(0, 0, 48 - i * 10, c)).join("") +
    many(12, i => `<ellipse cy="-30" rx="5" ry="13" fill="#fff" opacity=".8" transform="rotate(${i * 30})"/>`);
  const kolam = at(0, 0, path(many(8, i => { const a = i * Math.PI / 4, x = Math.cos(a) * 42, y = Math.sin(a) * 42; return `M0 0Q${x - y / 2} ${y + x / 2} ${x} ${y}Q${x + y / 2} ${y - x / 2} 0 0`; }), "none", "#fff", 2) +
    many(8, i => circle(Math.cos(i * Math.PI / 4) * 30, Math.sin(i * Math.PI / 4) * 30, 2.5, "#fff")));
  const lamp = path("M-16 0h32l-5-7h-22zM-3-7v-38h6v38z", "#d4a017") + path("M-18-45q18 14 36 0z", "#eab308") + anim("flame", path("M0-70q9 12 0 22q-9-10 0-22", "#fb923c")) + circle(0, -74, 0, "none");
  const banana = path("M0 0V-95", "none", "#65a30d", 7) + [[-60, 0], [55, .4], [-12, .8]].map(([r, d]) =>
    at(0, -90, anim("sway", path("M0 0C-26-25-18-62 0-72C18-62 26-25 0 0", "#3f8f29") + path("M0 0V-68", "none", "#bbf7d0", 1.5), d), 1).replace('scale(1)', `rotate(${r})`)).join("");
  const cane = many(3, i => at(i * 16, 0, anim("sway", path("M0 0V-140", "none", "#6b214f", 9) + many(5, j => path(`M-5 ${-22 - j * 26}h10`, "none", "#f0abfc", 2)) +
    path("M0-136q-34-26-22-48q6 28 22 38q2-32 26-40q-16 20-18 52", "#4d7c0f"), i * .5)));
  const bird = path("M-10 0q5-8 10 0q5-8 10 0", "none", "#1f2937", 2);
  const flag = path("M0 0V-132", "none", "#cbd5e1", 4) + circle(0, -134, 4, "#d4a017") + anim("wave",
    rect(2, -130, 90, 20, "#FF9933") + rect(2, -110, 90, 20, "#fff") + rect(2, -90, 90, 20, "#138808") +
    at(47, -100, `<circle r="9" fill="none" stroke="#000080" stroke-width="1.6"/>` + circle(0, 0, 1.8, "#000080") +
      many(24, i => `<path d="M0 0V-9" stroke="#000080" stroke-width=".7" transform="rotate(${i * 15})"/>`)));
  const chhatri = (x, y) => at(x, y, rect(-13, -22, 4, 22, "#fde8d0") + rect(9, -22, 4, 22, "#fde8d0") + path("M-18-22q18-30 36 0z", "#fff1e0") + circle(0, -39, 3, "#d4a017"));
  const redFort = rect(150, 112, 500, 88, "#a5331f") + many(25, i => rect(150 + i * 20.5, 104, 11, 10, "#a5331f", 3)) +
    [210, 320, 450, 560].map(x => rect(x, 78, 30, 122, "#b8402a") + chhatri(x + 15, 78)).join("") + rect(350, 92, 100, 108, "#8f2a19") +
    path("M376 200v-46q24-34 48 0v46z", "#3f130c") + many(6, i => path(`M${165 + i * 30 + (i > 2 ? 290 : 0)} 190v-30q9-16 18 0v30z`, "#5c1c11"));
  const tree = rect(-9, -22, 18, 22, "#78350f") + [["M-62-20L0-95L62-20z", "#14532d"], ["M-50-62L0-128L50-62z", "#166534"], ["M-37-100L0-156L37-100z", "#15803d"]].map(([d, c]) => path(d, c)).join("") +
    path("M-30-48Q5-35 38-58M-26-86Q2-76 26-94", "none", "#fbbf24", 2.5) +
    [[-30, -32], [22, -38], [-6, -55], [-24, -73], [20, -78], [0, -98], [-14, -114], [14, -118]].map(([x, y], i) => anim("light", circle(x, y, 5, ["#ef4444", "#facc15", "#60a5fa", "#fff"][i % 4]), i * .2)).join("") +
    anim("light", path("M0-178l6 13l14 2l-10 10l3 14l-13-7l-13 7l3-14l-10-10l14-2z", "#fde047"));
  const gift = (c, r) => rect(-20, -30, 40, 30, c, 3) + rect(-4, -30, 8, 30, r) + rect(-22, -34, 44, 8, c, 2) + path("M0-34q-20-18-12 0M0-34q20-18 12 0", "none", r, 4);
  const cottage = rect(-28, -34, 56, 34, "#fde68a") + path("M-38-32L0-60L38-32z", "#92400e") + rect(-8, -20, 16, 20, "#78350f");
  const wreath = `<circle r="24" fill="none" stroke="#15803d" stroke-width="13"/>` + many(8, i => circle(Math.cos(i * .8) * 24, Math.sin(i * .8) * 24, 3.5, "#dc2626")) + path("M0 22l-14 22M0 22l14 22", "none", "#dc2626", 6);
  const candy = path("M0 0V-46q0-16 14-16t14 14", "none", "#fff", 9) + `<path d="M0 0V-46q0-16 14-16t14 14" fill="none" stroke="#dc2626" stroke-width="9" stroke-dasharray="8 8"/>`;
  const bell = anim("sway", path("M-16 0q4-6 4-16q0-18 12-18t12 18q0 10 4 16z", "#eab308") + circle(0, 4, 5, "#a16207"));
  const deer = path("M-18-20h32q8 0 8-12l4-10h12v10h-8q-2 24-16 24h-28z", "#92400e") + path("M-14-12l-10 16M-4-12l-4 16M8-12l8 16M16-14l14 14", "none", "#78350f", 4) + path("M28-42l-6-18m3 9l-9-4M34-42l6-18m-3 9l9-4", "none", "#d6a45c", 2.5) + circle(39, -38, 2.5, "#ef4444");
  const sleigh = at(0, 0, path("M-70-10q-10-30 12-28q4 20 34 16l16-12q4 36-20 34h-30q-10 0-12-10", "#b91c1c") + path("M-72 8h62q14 0 14-14", "none", "#facc15", 4) +
    circle(-44, -36, 14, "#dc2626") + circle(-40, -54, 9, "#fcd9b6") + path("M-50-59q10-18 24-6l-4 5z", "#dc2626") + path("M-49-52q9 18 19 0z", "#fff") + circle(-26, -66, 4, "#fff") + circle(-66, -34, 13, "#166534") +
    path("M-12-20L48-26L108-32", "none", "#fde68a", 1.5) + at(48, -2, deer) + at(112, -10, deer));
  const firework = (x, y, c, d) => at(x, y, anim("bloom", many(14, i => `<path d="M0-12V-34" stroke="${c}" stroke-width="3" stroke-linecap="round" transform="rotate(${i * 25.7})"/>`), d));
  const balloon = (c, d) => anim("bob", path("M0 0q-8-24 0-44", "none", "#cbd5e1", 1.5) + `<ellipse cy="-64" rx="17" ry="21" fill="${c}"/>`, d);
  const cow = path("M-48-50q50-18 80 2v28h-80q-10-12 0-30", "#f5efe4") + path("M-40-22v22M-24-22v22M14-22v22M28-22v22", "none", "#e7dcc8", 8) + path("M-48-46q-14 8-10 30", "none", "#a8a29e", 3) +
    `<ellipse cx="42" cy="-54" rx="14" ry="18" fill="#f5efe4"/><ellipse cx="44" cy="-42" rx="10" ry="7" fill="#d6a48a"/>` + circle(37, -58, 2, "#1f2937") + circle(48, -58, 2, "#1f2937") +
    path("M33-68q-12-14-2-22", "none", "#dc2626", 5) + path("M50-68q12-14 2-22", "none", "#16a34a", 5) + many(7, i => circle(16 + i * 6, -38 + Math.sin(i / 6 * Math.PI) * 14, 4.5, i % 2 ? "#f97316" : "#facc15")) + circle(34, -18, 5, "#eab308");
  const pot = at(0, 0, rect(-46, -8, 92, 8, "#7f1d1d") + anim("flame", path("M-30-6q6-22 14 0q8-30 18 0q8-24 18 0q6-18 10 0z", "#f97316")) +
    path("M-30-78h60l-5 10c26 18 14 52-25 52s-51-34-25-52z", "#b45309") + path("M-43-45q43 14 86 0", "none", "#fef3c7", 4) + many(7, i => circle(-30 + i * 10, -34, 2.5, "#fde047")) +
    anim("bob", [[-20, -84, 11], [-2, -90, 15], [18, -84, 12], [30, -70, 6], [-31, -68, 6]].map(([x, y, r]) => circle(x, y, r, "#fffbeb")).join("")) +
    [-14, 6, 22].map((x, i) => anim("steam", path(`M${x}-108q-10-12 0-24t0-24`, "none", "#fff", 3), i * .8)).join("") + path("M-34-74q-24-6-28 12q22 6 28-12M34-74q24-6 28 12q-22 6-28-12", "#4d7c0f"));
  const fields = path("M0 170Q200 140 400 165T800 158V200H0z", "#4d7c0f") + path("M0 184Q220 166 430 184T800 178V200H0z", "#65a30d");
  const sunrise = anim("rise", many(12, i => `<path d="M0-48V-70" stroke="#fbbf24" stroke-width="4" transform="rotate(${i * 30})"/>`) + circle(0, 0, 40, "#fbbf24"));
  const lantern = c => anim("sway", path("M0 0V22", "none", "#d4a017", 1.5) + path("M-14 34L0 22l14 12v22L0 68L-14 56z", c) + circle(0, 45, 6, "#fde047") + path("M-6 68v12M0 68v16M6 68v12", "none", c, 2));
  const charkha = `<g fill="none" stroke="#a16207" stroke-width="5"><circle r="46"/>${many(8, i => `<path d="M0 0V-46" stroke-width="3" transform="rotate(${i * 45})"/>`)}</g>` + circle(0, 0, 8, "#78350f");
  const stick = (r, c) => `<g transform="rotate(${r})">${rect(-4, -90, 8, 90, c, 4)}${many(4, i => rect(-4, -80 + i * 18, 8, 6, "#fde047"))}</g>`;
  const book = path("M0-6q-22-16-46-4v-32q24-12 46 4q22-16 46-4v32q-24-12-46 4", "#fef3c7", "#7c2d12", 3);
  const temple = path("M-70 0V-80h14v-22h16v-22h20v-18q20-22 40 0v18h20v22h16v22h14V0z", "#7c2d12") + path("M-24 0V-52q24-34 48 0V0z", "#fbbf24") + many(5, i => rect(-52 + i * 4, -80 - i * 14, 104 - i * 8, 4, "#fde68a"));
  const pookalam = rangoli(["#166534", "#facc15", "#f97316", "#dc2626", "#7e22ce"]);
  const boat = path("M-90-14q90 22 180 0q-10 22-40 22h-100q-30 0-40-22", "#78350f") + many(6, i => circle(-60 + i * 24, -18, 6, "#fcd9b6") + path(`M${-60 + i * 24}-10l-12 24`, "none", "#d6a45c", 3));
  const water = [["#38bdf8", 174], ["#0284c7", 186]].map(([c, y], i) => anim("flow", path(`M-100 ${y}${"q25-10 50 0t50 0".repeat(10)}V200H-100z`, c), i)).join("");
  const diyas = (xs) => xs.map((x, i) => at(x, 198, diya(i * .45))).join("");
  const moon = path("M10-34a36 36 0 1 0 30 52a30 30 0 1 1-30-52", "#fde68a");
  const fruit = path("M-46-6h92l-12 8h-68z", "#d4a017") + [[-28, "#f59e0b"], [-8, "#eab308"], [12, "#f97316"], [30, "#84cc16"]].map(([x, c]) => circle(x, -18, 13, c)).join("");

  /* --- movement: dir 1 = left to right, -1 = right to left; x = resting place when motion is off --- */
  const move = (y, body, secs, dir = 1, x = 400, scale = 1, delay = -secs * x / 800) =>
    `<g transform="translate(0 ${y})"><g class="move ${dir > 0 ? "ltr" : "rtl"}" style="--x:${x}px;animation-duration:${secs}s;animation-delay:${delay}s"><g transform="scale(${dir * scale} ${scale})">${body}</g></g></g>`;
  const line = (d, c, w) => path(d, "none", c, w);
  const legs = (c, h = 20, w = 5) => anim("step", line(`M0 ${-h}l-4 ${h}`, c, w)) + anim("step", line(`M0 ${-h}l4 ${h}`, c, w), -.45);
  const person = (shirt, pant, extra = "") => legs(pant) + rect(-8, -44, 16, 26, shirt, 5) + circle(0, -53, 8, "#c98e6a") + extra;
  const soldier = person("#4d5d2a", "#2f3a1a", path("M-9-56q9-12 18 0z", "#3f4d22") + line("M-6-28l20-32", "#1f2937", 3));
  const wheel = x => at(x, -12, anim("roll", circle(0, 0, 11, "#1f2937") + line("M-8 0h16M0-8v16", "#9ca3af", 2)));
  const tank = rect(-70, -34, 130, 24, "#4d5d2a", 8) + path("M-34-34l10-22h48l12 22z", "#5b6e31") + rect(28, -52, 66, 8, "#3f4d22", 3) + [-52, -24, 4, 32].map(wheel).join("") + circle(-4, -45, 6, "#FF9933");
  const jet = path("M44 0L-10-7L-30-24H-40L-28-6L-44-4L-52-14H-58L-52 0L-58 14H-52L-44 4L-28 6L-40 24H-30L-10 7Z", "#cbd5e1") + circle(20, 0, 4, "#334155");
  const smoke = c => line("M-60 0H-230", c, 7);
  const flypast = [[0, -24, "#FF9933"], [50, 0, "#fff"], [0, 24, "#138808"]].map(([x, y, c]) => at(x, y, smoke(c) + jet)).join("");
  const chopper = anim("bob", `<ellipse rx="26" ry="14" fill="#5b6e31"/>` + rect(-62, -5, 40, 6, "#5b6e31") + anim("rotor", line("M-44-18H44", "#e5e7eb", 3)) + line("M0-13v-6M-16 20h36M-8 12v8M10 12v8", "#94a3b8", 3) + circle(12, -3, 6, "#bae6fd") +
    many(8, i => circle(-30 + i * 9, 30 + i % 3 * 12, 3.5, i % 2 ? "#f97316" : "#facc15")));
  const indiaGate = rect(318, 60, 164, 140, "#d6b98c") + rect(306, 44, 188, 20, "#c4a373") + rect(330, 26, 140, 18, "#d6b98c") + path("M362 200v-80q38-56 76 0v80z", "#4a3418") + rect(306, 92, 188, 7, "#c4a373") + anim("flame", path("M400 176q14 18 0 26q-14-8 0-26", "#fb923c"));
  const camel = legs("#b7823f", 34, 6) + at(-26, 0, legs("#a06f33", 34, 6)) + path("M-44-34q4-16 18-16q10-26 24 0q14 0 16 6l20-36q14-10 18 4h-12l-14 44q-34 14-70-2", "#c99553") + rect(-26, -58, 26, 14, "#be123c", 3) + circle(-13, -74, 7, "#c98e6a") + rect(-20, -68, 14, 14, "#1d4ed8") + path("M-21-79q8-10 16 0z", "#dc2626");
  const tableau = rect(-60, -30, 120, 18, "#9f1239", 4) + many(9, i => circle(-52 + i * 13, -30, 5, i % 2 ? "#facc15" : "#f97316")) + path("M-28-32v-26q28-40 56 0v26z", "#d4a017") + path("M-14-32v-22q14-20 28 0v22z", "#0f766e") + wheel(-38) + wheel(38);
  const kite = c => anim("sway", path("M0-22L18 0L0 26L-18 0Z", c) + line("M0-22V26M-18 0Q0-12 18 0", "#1f2937", 1.5) + line("M0 26q14 16 0 30t6 34", "#e5e7eb", 1));
  const skyline = many(17, i => { const h = 40 + i * 37 % 70, x = i * 48; return rect(x, 200 - h, 44, h, i % 2 ? "#312e81" : "#3730a3") + many(8, j => anim("light", rect(x + 8 + j % 2 * 18, 208 - h + (j >> 1) * 14, 8, 7, "#fde68a"), (i + j) % 5 * .3)); });
  const clock = year => rect(366, 70, 68, 130, "#1e1b4b") + path("M360 72L400 30L440 72Z", "#d4a017") + circle(400, 104, 26, "#fff") + line("M400 104V84", "#111827", 4) + at(400, 104, anim("tick", `<circle r="22" fill="none"/>` + line("M0 0V-20", "#be123c", 2))) +
    `<text x="400" y="164" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="24" fill="#fde047">${year}</text>`;
  const beam = (x, c, d) => at(x, 200, anim("sway", path("M0 0L-34-200H34Z", c).replace("<path", '<path opacity=".22"'), d));
  const house = rect(250, 92, 300, 108, "#7c2d12") + path("M236 94L400 36L564 94Z", "#b45309") + [285, 370, 455].map(x => path(`M${x} 176v-46q30-34 60 0v46z`, "#fbbf24")).join("") + many(15, i => anim("light", circle(248 + i * 22, 94, 4, ["#facc15", "#fb7185", "#4ade80"][i % 3]), i % 3 * .3));
  const anar = d => path("M-14 0L-6-26H6L14 0Z", "#b91c1c") + many(11, i => anim("spray", circle(0, -28, 3, i % 2 ? "#fde047" : "#fff7cc"), d + i * .13).replace("<g ", `<g data-n="${i}" `).replace('style="', `style="--dx:${(i - 5) * 7}px;`));
  const chakkaram = anim("whirl", `<circle r="26" fill="none" stroke="#fde047" stroke-width="5" stroke-dasharray="14 10"/><circle r="14" fill="none" stroke="#fb923c" stroke-width="5" stroke-dasharray="8 7"/>` + circle(0, 0, 5, "#ef4444"));
  const rocket = d => anim("launch", path("M0-22l7 14v20h-14v-20z", "#e11d48") + line("M0 12v26", "#d6a45c", 2) + path("M-5 40q5 22 10 0z", "#fde047"), d);
  const walkingCow = legs("#e7dcc8", 24, 8) + at(-34, 0, legs("#d6cbb8", 24, 8)) + at(0, -4, cow);
  const cart = path("M-60-40h70v18h-70z", "#92400e") + at(-30, -18, anim("roll", `<circle r="20" fill="none" stroke="#78350f" stroke-width="5"/>` + line("M-18 0h36M0-18v36M-13-13l26 26M-13 13l26-26", "#78350f", 2))) + many(4, i => line(`M${-52 + i * 14}-40l-8-34`, "#6b214f", 5)) + line("M10-32H52", "#78350f", 4) + at(86, 0, walkingCow);
  const farmer = person("#fef3c7", "#fff", path("M-8-58q8-12 16 0z", "#dc2626") + line("M4-40l18 10", "#c98e6a", 4));
  const peacock = legs("#a16207", 22, 3) + many(9, i => `<g transform="translate(-6 -34) rotate(${-100 + i * 13})"><ellipse cy="-34" rx="7" ry="32" fill="#0f766e"/>` + circle(0, -52, 5, "#1d4ed8") + circle(0, -52, 2, "#facc15") + `</g>`) + `<ellipse cy="-30" rx="17" ry="13" fill="#1d4ed8"/>` + line("M10-36q12-6 10-28", "#1d4ed8", 8) + circle(22, -66, 7, "#1d4ed8") + path("M28-68l9 3l-9 3z", "#facc15") + line("M20-72l-4-12M22-73v-13M24-72l5-12", "#0f766e", 2);
  const auto = path("M-44-16v-30q4-18 30-18h24q22 4 34 30v18z", "#facc15") + rect(-44, -26, 88, 12, "#15803d") + path("M-8-56h18l16 22h-34z", "#bae6fd") + many(8, i => circle(-36 + i * 10, -62 + Math.sin(i / 7 * 3.14) * -5, 4, i % 2 ? "#f97316" : "#fff")) + wheel(-24) + wheel(28);
  const mouse = `<ellipse cy="-14" rx="22" ry="13" fill="#9ca3af"/>` + circle(20, -20, 10, "#9ca3af") + circle(16, -31, 7, "#f9a8d4") + circle(24, -22, 2, "#111827") + line("M-22-14q-22 4-26-14", "#9ca3af", 3) + circle(36, -8, 7, "#fef3c7");
  const drummer = c => person(c, "#fff", `<ellipse cx="10" cy="-30" rx="9" ry="13" fill="#b45309" stroke="#fde68a" stroke-width="2"/>` + anim("sway", line("M4-40l18-8", "#fde68a", 3)));
  const dancer = (c, d) => anim("twirl", legs("#c98e6a", 18, 4) + path("M-22-16L-7-42H7L22-16Z", c) + line("M-20-19h40", "#facc15", 3) + circle(0, -52, 8, "#c98e6a") + circle(-7, -55, 4, "#111827") + line("M-6-38l-18-14M6-38l18-14", "#c98e6a", 4) + line("M-30-46l14-16M30-46l-14-16", "#fde047", 4), d);
  const skyLamp = (x, d) => at(x, 200, anim("float", path("M-14 0q-10-38 14-38t14 38z", "#fb923c") + circle(0, -6, 6, "#fde047"), d));
  const rider = (x, c) => person(c, "#fff") + at(14, -34, line("M0 0l16-6", "#c98e6a", 4) + many(7, i => anim("light", circle(22 + i * 7, -14 + i * 13 % 22, 5, c), i * .15)));

  /* Irregular paint splat: jagged arms plus flying drops. */
  const splat = c => {
    const xy = (a, r) => [(Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1)];
    const lobes = [38, 30, 42, 28, 36, 44, 31, 40, 29, 35], step = 6.283 / lobes.length;
    const blob = `M${xy(0, 26).join(" ")}` + lobes.map((r, i) => `Q${xy((i + .5) * step, r * 1.2).join(" ")} ${xy((i + 1) * step, 26).join(" ")}`).join("") + "Z";
    // [angle, length, neck width, blob at the end]
    const runs = [[.3, 58, 9, 8], [1.5, 68, 7, 6], [2.5, 52, 11, 9], [3.7, 64, 6, 7], [4.6, 50, 10, 6], [5.5, 62, 8, 8]];
    return path(blob, c) + runs.map(([a, len, w, end]) => line(`M0 0L${xy(a, len).join(" ")}`, c, w) + circle(...xy(a, len), end, c) + circle(...xy(a + .12, len + end + 12), end * .45, c)).join("") +
      [[.9, 60, 5], [2, 54, 3], [3.1, 70, 6], [4.1, 62, 3], [5.1, 72, 4], [6, 50, 3]].map(([a, d, r]) => circle(...xy(a, d), r, c)).join("");
  };
  /* King Mahabali: crown, moustache, gold ornaments, kasavu mundu and palm-leaf umbrella (olakkuda). */
  const mahabali = legs("#c98e6a", 22, 9) +
    line("M26-20V-128", "#92400e", 4) + at(26, -128, path("M-52 0Q0-52 52 0Q39-8 26 0Q13-8 0 0Q-13-8-26 0Q-39-8-52 0Z", "#d9b44a") + line("M0-26L-30-3M0-26V-2M0-26L30-3", "#92400e", 1.5) + circle(0, -28, 4, "#facc15")) +
    path("M-24-52h44l6 36h-54z", "#fffbeb") + line("M-27-18h53", "#d4a017", 5) + line("M-2-50v32", "#d4a017", 4) +
    `<ellipse cx="-1" cy="-62" rx="22" ry="20" fill="#c98e6a"/>` + line("M-20-72Q-4-44 20-72", "#facc15", 4) + line("M-15-78Q-2-62 13-78", "#eab308", 3) +
    line("M-18-70q-18 8-14 26", "#c98e6a", 8) + line("M17-70q14 6 9-8", "#c98e6a", 8) + circle(0, -92, 15, "#c98e6a") +
    path("M0-86q-10-6-19 3q10 2 19-1q9 3 19 1q-9-9-19-3z", "#111827") + circle(-5, -95, 2, "#111827") + circle(6, -95, 2, "#111827") + circle(0, -101, 2, "#dc2626") + circle(-15, -88, 3.5, "#facc15") + circle(15, -88, 3.5, "#facc15") +
    path("M-15-103L-19-120L-8-113L0-131L8-113L19-120L15-103Z", "#facc15", "#b45309", 1.5) + circle(0, -111, 3.5, "#dc2626");
  const onamStar = anim("light", path("M0-30L7-9L29-9L11 4L18 26L0 13L-18 26L-11 4L-29-9L-7-9Z", "#fde047") + circle(0, 0, 6, "#fff7cc")) +
    anim("spin", many(12, i => `<path d="M0-36V-48" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" transform="rotate(${i * 30})"/>`) + circle(0, 0, 50, "none"));

  const SCENES = {
    christmas: () => at(90, 200, tree) + at(165, 200, gift("#dc2626", "#facc15")) + at(212, 200, gift("#166534", "#f87171"), .75) + at(700, 200, cottage, 1.2) + at(625, 200, candy) + at(765, 200, candy) + at(540, 90, wreath) + at(285, 80, bell) + at(315, 92, bell) + move(198, person("#dc2626", "#111827", path("M-9-56l18 0l-4-16z", "#dc2626") + circle(0, -48, 7, "#fff") + circle(-13, -38, 10, "#78350f")), 24, 1, 420),
    newyear: (year) => beam(150, "#f0abfc", 0) + beam(400, "#fde047", .7) + beam(650, "#67e8f9", 1.3) + skyline + clock(year) + [[60, "#eab308"], [180, "#ec4899"], [620, "#22d3ee"], [740, "#a3e635"]].map(([x, c], i) => at(x, 200, anim("float", balloon(c, 0), i * 2.2))).join(""),
    diwali: () => house + at(120, 0, lantern("#e11d48")) + at(680, 0, lantern("#0d9488")) + at(90, 196, anar(0)) + at(710, 196, anar(.6)) + at(180, 172, chakkaram) + at(625, 172, chakkaram) + at(40, 130, rocket(0)) + at(765, 130, rocket(1.6)) +
      `<g transform="translate(400 190) scale(1 .3)">${rangoli(["#be123c", "#f59e0b", "#0d9488", "#7c3aed", "#facc15"])}</g>` + diyas([250, 310, 490, 550]),
    independence: () => redFort + at(400, 100, flag, .72) + move(70, kite("#FF9933"), 26, 1, 170) + move(55, kite("#138808"), 34, -1, 620) + move(198, tank, 22, 1, 200, .8) + many(8, i => move(199, soldier, 26, -1, 420 + i * 34, .9)),
    republic: () => indiaGate + at(150, 196, flag, .8) + at(650, 196, flag, .8) + move(198, camel, 30, 1, 120, .9) + move(198, camel, 30, 1, 210, .9) + move(199, tableau, 30, 1, 570) + many(5, i => move(199, drummer("#dc2626"), 30, 1, 320 + i * 34, .9)),
    pongal: () => at(130, 120, sunrise) + fields + at(560, 164, cottage) + at(640, 168, cottage, .8) + at(40, 198, cane) + at(742, 198, cane) + at(215, 194, banana, .9) + at(400, 188, pot, 1.15) + `<g transform="translate(300 188) scale(1 .3)">${kolam}</g>` +
      move(198, cart, 30, 1, 120, .8) + move(199, walkingCow, 24, -1, 640, .85) + move(199, farmer, 24, -1, 720, .9),
    bhogi: () => fields + at(400, 190, path("M-60 0l120-16M60 0l-120-16", "none", "#78350f", 12) + anim("flame", path("M-42-10q-6-40 18-58q0 22 12 26q2-44 24-66q-2 36 18 46q10-12 6-28q34 46 6 80z", "#ea580c") + path("M-18-10q0-30 20-48q22 24 16 48z", "#fbbf24"))) + at(110, 190, cottage, 1.3) + at(690, 190, cottage, 1.3) + many(4, i => move(199, drummer(["#16a34a", "#2563eb"][i % 2]), 22, 1, 150 + i * 40)),
    gandhi: () => at(400, 120, anim("spin", charkha)) + path("M400 120L530 185H330", "none", "#a16207", 6) + at(130, 196, flag) + at(690, 198, banana) + many(7, i => move(199, person("#f5f5f4", "#e7e5e4", line("M10-60V0", "#a16207", 3)), 40, 1, 60 + i * 42, .85)),
    shivaratri: () => at(400, 120, anim("light", `<text text-anchor="middle" font-size="100" fill="#fde68a">ॐ</text>`)) + at(400, 190, many(3, i => anim("ripple", `<circle r="${30}" fill="none" stroke="#a5b4fc" stroke-width="2"/>`, i))) + diyas([90, 170, 250, 550, 630, 710]),
    eid: () => at(660, 70, moon) + at(150, 0, lantern("#d4a017"), 1.2) + at(260, 0, lantern("#0d9488")) + at(520, 0, lantern("#d4a017")) + rect(300, 140, 200, 60, "#065f46") + path("M340 140q60-90 120 0z", "#047857") + rect(285, 100, 14, 100, "#047857") + rect(501, 100, 14, 100, "#047857") + move(199, camel, 34, -1, 180) + move(199, camel, 34, -1, 90, .7),
    holi: () => [[250, 125, "#ec4899", .9], [345, 160, "#facc15", .65], [440, 115, "#22c55e", .8], [540, 155, "#f97316", .75], [50, 70, "#8b5cf6", .7], [750, 80, "#06b6d4", .75]].map(([x, y, c, k], i) => at(x, y, anim("splash", splat(c), i * .5), k)).join("") +
      [[120, "#db2777", 40], [680, "#2563eb", -40]].map(([x, c, r]) => `<g transform="translate(${x} 185) rotate(${r})">${rect(-11, -80, 22, 80, c, 5)}${rect(-5, -100, 10, 22, "#facc15")}</g>`).join("") +
      move(199, rider(0, "#ec4899"), 14, 1, 200) + move(199, rider(0, "#22c55e"), 17, -1, 580) + move(199, drummer("#facc15"), 26, 1, 390),
    tamilnewyear: () => at(90, 198, banana) + at(710, 198, banana) + at(230, 196, lamp, 1.5) + at(570, 196, lamp, 1.5) + `<g transform="translate(400 170) scale(1.4 .5)">${path("M-48 0a48 48 0 1 0 96 0a48 48 0 1 0-96 0", "#9a3412")}${kolam}</g>` + at(320, 192, fruit) + at(490, 192, fruit) + move(199, peacock, 28, 1, 150),
    aadi: () => water + at(90, 176, banana, .7) + many(5, i => move(182, diya(i * .2) + at(34, -4, flower("#f472b6")), 30, 1, 80 + i * 160, .9)),
    rakhi: () => [200, 400, 600].map(x => at(x, 130, line("M-90 0q45 20 90 0t90 0", "#e11d48", 4) + anim("spin", rangoli(["#f59e0b", "#e11d48", "#7c3aed"])), .75)).join("") + move(199, person("#db2777", "#7c3aed", gift("#facc15", "#e11d48").replace(/^/, '<g transform="translate(18 -18) scale(.5)">') + "</g>"), 22, 1, 300),
    ganesh: () => at(400, 198, temple) + at(270, 196, lamp) + at(530, 196, lamp) + [80, 720].map(x => at(x, 185, flower("#f97316"), 1.6)).join("") + move(199, mouse, 14, 1, 160) + many(4, i => move(199, drummer(["#f97316", "#dc2626"][i % 2]), 28, -1, 560 + i * 42)),
    navaratri: () => at(400, 200, [0, 1, 2].map(i => rect(-90 + i * 25, -30 - i * 30, 180 - i * 50, 30, "#9f1239") + rect(-90 + i * 25, -30 - i * 30, 180 - i * 50, 5, "#facc15") + many(5 - i, j => at(-60 + i * 30 + j * 30, -38 - i * 30, flower(["#f97316", "#22c55e", "#60a5fa"][i])))).join("")) +
      [[90, "#0d9488"], [180, "#c026d3"], [260, "#ea580c"], [540, "#2563eb"], [620, "#e11d48"], [710, "#16a34a"]].map(([x, c], i) => at(x, 198, dancer(c, i * .25))).join(""),
    ayudha: () => at(400, 196, lamp, 1.5) + at(180, 110, anim("spin", `<g fill="none" stroke="#94a3b8" stroke-width="12"><circle r="30"/>${many(8, i => `<path d="M0-32V-46" transform="rotate(${i * 45})"/>`)}</g>`)) + at(600, 140, stick(45, "#64748b") + stick(-45, "#78716c")) + at(70, 198, banana) + at(730, 198, banana) + at(290, 192, fruit) + at(510, 192, fruit) + move(198, auto, 18, 1, 180),
    saraswati: () => at(400, 188, book, 1.8) + at(230, 196, lamp, 1.5) + at(570, 196, lamp, 1.5) + [90, 710].map(x => at(x, 185, flower("#fff"), 1.8)).join("") + move(199, peacock, 32, -1, 650),
    onam: () => water + at(690, 62, onamStar) + at(110, 160, anim("spin", pookalam), 1.1) + at(755, 198, banana, .8) + move(176, anim("bob", boat), 16, 1, 500) + move(194, anim("bob", boat, .6), 24, 1, 240, .65) + path("M390 200q80-30 160 0z", "#4d7c0f") + at(470, 188, anim("bob", mahabali), 1.1),
    karthigai: () => [120, 250, 540, 690].map((x, i) => skyLamp(x, i * 2)).join("") + `<g transform="translate(400 172) scale(1 .4)">${kolam}</g>` + diyas([40, 100, 160, 220, 280, 340, 460, 520, 580, 640, 700, 760]) + at(400, 196, lamp, 1.6)
  };

  /* Objects that cross the top of the page. Drawn on an 800 x 100 canvas. */
  const SKIES = {
    independence: () => move(50, flypast, 11, 1, 480, .8),
    republic: () => move(34, chopper, 20, 1, 220, .8) + move(34, chopper, 20, 1, 560, .8),
    christmas: () => move(80, sleigh, 20, 1, 400, .75),
    pongal: () => many(5, i => move(30 + i % 2 * 18, anim("bob", bird, i * .3), 22, -1, 420 + i * 34, 1.4)),
    saraswati: () => many(3, i => move(30 + i * 8, anim("bob", bird, i * .3), 24, 1, 300 + i * 40, 1.3))
  };
  window.FestivalScenes = { draw: (id, year) => SCENES[id] ? SCENES[id](year) : "", sky: id => SKIES[id] ? SKIES[id]() : "" };
})();
