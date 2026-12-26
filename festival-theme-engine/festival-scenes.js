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

  const SCENES = {
    christmas: () => at(20, 52, anim("cross", sleigh), .8) + at(90, 200, tree) + at(165, 200, gift("#dc2626", "#facc15")) + at(212, 200, gift("#166534", "#f87171"), .75) + at(700, 200, cottage, 1.2) + at(625, 200, candy) + at(765, 200, candy) + at(540, 60, wreath) + at(285, 50, bell) + at(315, 62, bell),
    newyear: (year) => firework(120, 70, "#fde047", 0) + firework(680, 60, "#c084fc", .9) + firework(260, 45, "#e2e8f0", 1.7) + firework(560, 90, "#60a5fa", 2.4) +
      `<text x="400" y="150" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="56" fill="#fde047" stroke="#312e81" stroke-width="6" paint-order="stroke">Welcome ${year}</text>` +
      [[50, "#eab308"], [90, "#7c3aed"], [710, "#cbd5e1"], [755, "#1d4ed8"]].map(([x, c], i) => at(x, 200, balloon(c, i * .3))).join(""),
    bhogi: () => fields + at(400, 190, path("M-60 0l120-16M60 0l-120-16", "none", "#78350f", 12) + anim("flame", path("M-42-10q-6-40 18-58q0 22 12 26q2-44 24-66q-2 36 18 46q10-12 6-28q34 46 6 80z", "#ea580c") + path("M-18-10q0-30 20-48q22 24 16 48z", "#fbbf24"))) + at(110, 190, cottage, 1.3) + at(690, 190, cottage, 1.3),
    pongal: () => at(130, 120, sunrise) + at(250, 50, bird) + at(285, 38, bird) + at(600, 55, bird) + fields + at(560, 164, cottage) + at(630, 168, cottage, .8) + at(40, 198, cane) + at(742, 198, cane) +
      at(215, 194, banana, .9) + at(400, 188, pot, 1.15) + at(545, 196, cow) + `<g transform="translate(300 188) scale(1 .3)">${kolam}</g>`,
    republic: () => redFort + at(400, 100, flag, .72),
    independence: () => redFort + at(400, 100, flag, .72) + at(80, 200, balloon("#FF9933", 0)) + at(115, 200, balloon("#138808", .5)) + at(700, 200, balloon("#FF9933", .9)),
    gandhi: () => at(200, 145, anim("spin", charkha)) + path("M200 145L330 185H150", "none", "#a16207", 6) + at(470, 196, flag) + at(640, 198, banana),
    diwali: () => at(120, 0, lantern("#e11d48")) + at(250, 0, lantern("#7c3aed")) + at(550, 0, lantern("#ea580c")) + at(680, 0, lantern("#0d9488")) + firework(380, 60, "#fbbf24", 0) +
      `<g transform="translate(400 178) scale(1 .42)">${rangoli(["#be123c", "#f59e0b", "#0d9488", "#7c3aed", "#facc15"])}</g>` + diyas([50, 115, 180, 245, 310, 490, 555, 620, 685, 750]),
    karthigai: () => `<g transform="translate(400 172) scale(1 .4)">${kolam}</g>` + diyas([40, 100, 160, 220, 280, 340, 460, 520, 580, 640, 700, 760]) + at(400, 196, lamp, 1.6),
    tamilnewyear: () => at(90, 198, banana) + at(710, 198, banana) + at(230, 196, lamp, 1.5) + at(570, 196, lamp, 1.5) + `<g transform="translate(400 170) scale(1.4 .5)">${path("M-48 0a48 48 0 1 0 96 0a48 48 0 1 0-96 0", "#9a3412")}${kolam}</g>` + at(320, 192, fruit) + at(490, 192, fruit),
    holi: () => [[140, "#db2777", 40], [600, "#2563eb", -40]].map(([x, c, r]) => `<g transform="translate(${x} 185) rotate(${r})">${rect(-11, -80, 22, 80, c, 5)}${rect(-5, -100, 10, 22, "#facc15")}${rect(-18, 0, 36, 10, "#475569")}</g>`).join("") +
      [[250, "#ec4899"], [340, "#facc15"], [430, "#22c55e"], [520, "#f97316"]].map(([x, c], i) => at(x, 195, path("M-30 0q30-46 60 0z", c) + anim("bob", circle(0, -34, 7, c), i * .3))).join(""),
    ganesh: () => at(400, 198, temple) + at(270, 196, lamp) + at(530, 196, lamp) + [80, 140, 200, 600, 660, 720].map(x => at(x, 185, flower("#f97316"), 1.6)).join("") + diyas([40, 760]),
    navaratri: () => at(400, 200, [0, 1, 2].map(i => rect(-90 + i * 25, -30 - i * 30, 180 - i * 50, 30, "#9f1239") + rect(-90 + i * 25, -30 - i * 30, 180 - i * 50, 5, "#facc15") + many(5 - i, j => at(-60 + i * 30 + j * 30, -38 - i * 30, flower(["#f97316", "#22c55e", "#60a5fa"][i])))).join("")) +
      at(150, 190, stick(-35, "#0d9488") + stick(35, "#c026d3")) + at(650, 190, stick(-35, "#c026d3") + stick(35, "#0d9488")) + diyas([260, 540]),
    ayudha: () => at(400, 196, lamp, 1.5) + at(180, 130, anim("spin", `<g fill="none" stroke="#94a3b8" stroke-width="12"><circle r="30"/>${many(8, i => `<path d="M0-32V-46" transform="rotate(${i * 45})"/>`)}</g>`)) + at(600, 190, stick(45, "#64748b") + stick(-45, "#78716c")) + at(70, 198, banana) + at(730, 198, banana) + at(290, 192, fruit) + at(510, 192, fruit),
    saraswati: () => at(400, 188, book, 1.8) + at(230, 196, lamp, 1.5) + at(570, 196, lamp, 1.5) + [90, 150, 650, 710].map(x => at(x, 185, flower("#fff"), 1.8)).join(""),
    onam: () => water + at(620, 178, anim("bob", boat)) + at(110, 160, anim("spin", pookalam), 1.1) + at(755, 198, banana, .8),
    shivaratri: () => at(400, 110, anim("light", `<text text-anchor="middle" font-size="90" fill="#fde68a">ॐ</text>`)) + diyas([90, 170, 250, 550, 630, 710]),
    eid: () => at(660, 70, moon) + at(150, 0, lantern("#d4a017"), 1.2) + at(260, 0, lantern("#0d9488")) + at(520, 0, lantern("#d4a017")) + rect(300, 140, 200, 60, "#065f46") + path("M340 140q60-90 120 0z", "#047857") + rect(285, 100, 14, 100, "#047857") + rect(501, 100, 14, 100, "#047857"),
    aadi: () => water + at(90, 176, banana, .7) + [220, 340, 460, 580].map((x, i) => at(x, 182, anim("bob", diya(i * .2) + at(34, -4, flower("#f472b6")), i * .4))).join(""),
    rakhi: () => [200, 400, 600].map((x, i) => at(x, 130, path("M-90 0q45 20 90 0t90 0", "none", "#e11d48", 4) + anim("spin", rangoli(["#f59e0b", "#e11d48", "#7c3aed"])), .75)).join("")
  };
  window.FestivalScenes = { draw: (id, year) => SCENES[id] ? SCENES[id](year) : "" };
})();
