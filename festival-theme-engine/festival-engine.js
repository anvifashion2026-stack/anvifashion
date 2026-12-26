/* Theme manager, greeting banner, animation controller and visitor controls. */
(function () {
  "use strict";
  const R = window.FestivalResolver, THEMES = window.FESTIVAL_THEMES;
  const PALETTE = { snow: ["#fff", "#dbeafe"], fireworks: ["#fde047", "#c084fc", "#e2e8f0", "#60a5fa"], petals: ["#f59e0b", "#f97316", "#ec4899", "#facc15"],
    tricolour: ["#ff9933", "#ffffff", "#138808"], stars: ["#fde68a", "#fff7cc"], gulal: ["#ec4899", "#facc15", "#22c55e", "#3b82f6"], embers: ["#fbbf24", "#f97316"], confetti: ["#fde047", "#ec4899", "#22d3ee", "#a3e635", "#c084fc"], marigold: ["#f59e0b", "#f97316", "#facc15"] };
  const config = () => window.FESTIVAL_CONFIG;
  const memory = {};
  const store = {
    get: k => { try { return localStorage.getItem(k) ?? memory[k]; } catch (e) { return memory[k]; } },
    set: (k, v) => { memory[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const systemStill = matchMedia("(prefers-reduced-motion: reduce)");

  const CSS = `
  :host{all:initial;display:block;font-family:system-ui,"Noto Sans Tamil","Noto Sans Devanagari",sans-serif;transition:opacity .6s}
  .layer{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147483000}
  canvas{position:absolute;inset:0;width:100%;height:100%}
  .head{position:absolute;top:0;left:0;width:100%;height:34px;z-index:2}
  .scene{position:absolute;left:0;right:0;bottom:0;width:100%;height:min(130px,17vh)}
  .hero .scene{height:100%;max-height:280px;opacity:.95}
  .sky{position:absolute;top:42px;left:0;width:100%;height:100px;overflow:visible}.hero .sky{top:42px}
  .scene{overflow:visible}
  .ltr{animation:ltr linear infinite}.rtl{animation:rtl linear infinite}
  .step{transform-origin:top!important;animation:step .45s ease-in-out infinite alternate}
  .roll{animation:spin 2s linear infinite}.whirl{animation:spin .8s linear infinite}.tick{animation:spin 60s steps(60) infinite}.rotor{animation:rotor .15s linear infinite alternate}
  .twirl{animation:twirl 1.2s ease-in-out infinite alternate}.launch{animation:launch 3.2s ease-in infinite backwards}
  .splash{animation:splash 3.5s ease-out infinite backwards}
  @keyframes splash{0%{transform:scale(.2);opacity:0}15%{transform:scale(1.08);opacity:1}22%{transform:scale(1)}80%{opacity:1}100%{opacity:.25}}
  .spray{animation:spray 1.4s ease-out infinite backwards}.float{animation:float 12s linear infinite backwards}.ripple{animation:ripple 3s ease-out infinite backwards}
  @keyframes ltr{from{transform:translateX(-260px)}to{transform:translateX(1060px)}}@keyframes rtl{from{transform:translateX(1060px)}to{transform:translateX(-260px)}}
  @keyframes step{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}@keyframes rotor{to{transform:scaleX(.2)}}
  @keyframes twirl{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}@keyframes launch{0%{transform:translateY(40px);opacity:1}80%{opacity:1}100%{transform:translateY(-80px);opacity:0}}
  @keyframes spray{from{transform:translate(0,0);opacity:1}to{transform:translate(var(--dx),-55px);opacity:0}}
  @keyframes float{0%{transform:translateY(20px);opacity:0}15%{opacity:1}100%{transform:translateY(-105px);opacity:0}}@keyframes ripple{from{transform:scale(.3);opacity:1}to{transform:scale(3);opacity:0}}
  .hero{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
  .assets{position:fixed;right:8px;bottom:8px;display:flex;gap:8px;pointer-events:none;z-index:2147483000}
  figure{margin:0;text-align:center;font-size:11px;color:#521E2A;background:#FAF6F0;border:1px solid #D9BF94;border-radius:8px;padding:4px}figure img{height:70px;display:block;margin:auto}
  .card{position:fixed;left:12px;bottom:calc(min(130px,17vh) + 8px);max-width:min(340px,calc(100vw - 24px));box-sizing:border-box;z-index:2147483001;padding:10px 14px;border-radius:14px;background:linear-gradient(135deg,#FAF6F0,#F3ECE3);color:#521E2A;border:1.5px solid #B08D57;box-shadow:0 8px 30px rgba(82,30,42,.35),inset 0 0 0 1px #D9BF94;font-size:13px;line-height:1.45}
  .card b{display:block;font-size:15px;color:#6E2A3A}.card span{display:block;color:#26201C}.card small{color:#6E2A3A;opacity:.9}
  .countdown{display:block;margin-top:6px;font-size:11px;color:#6E2A3A}
  .bar{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}
  button{font:inherit;font-size:12px;border:1px solid #B08D57;border-radius:999px;min-height:28px;padding:2px 10px;cursor:pointer;background:#6E2A3A;color:#FAF6F0}button:hover{background:#521E2A}
  button:focus-visible{outline:3px solid #D9BF94;outline-offset:2px}
  .card[hidden]{display:none}
  .mini{position:fixed;left:12px;bottom:12px;z-index:2147483001;width:44px;height:44px;padding:0;font-size:22px;background:linear-gradient(135deg,#6E2A3A,#521E2A);border:1.5px solid #B08D57;box-shadow:0 6px 18px rgba(82,30,42,.4)}
  .mini.off{filter:grayscale(1);opacity:.55}
  .pill{bottom:12px;background:linear-gradient(135deg,#FAF6F0,#F0E1D3);color:#521E2A}
  g[class]{transform-box:fill-box;transform-origin:center}
  .light{animation:light 1.6s ease-in-out infinite alternate backwards}.flame{transform-origin:bottom!important;animation:flame .5s ease-in-out infinite alternate}
  .sway{transform-origin:bottom!important;animation:sway 3s ease-in-out infinite alternate}.wave{transform-origin:left!important;animation:wave 1.4s ease-in-out infinite alternate}
  .bob{animation:bob 2s ease-in-out infinite alternate}.spin{animation:spin 24s linear infinite}.rise{animation:rise 6s ease-out both}
  .steam{animation:steam 2.6s linear infinite}.cross{animation:cross 18s linear infinite}.bloom{animation:bloom 3s ease-out infinite both}.flow{animation:flow 5s ease-in-out infinite alternate}
  @keyframes light{from{opacity:.35}to{opacity:1}}@keyframes flame{to{transform:scale(.92,1.1)}}@keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
  @keyframes wave{to{transform:skewY(4deg) scaleX(.95)}}@keyframes bob{to{transform:translateY(-6px)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes rise{from{transform:translateY(60px)}}
  @keyframes steam{from{opacity:.8}to{opacity:0;transform:translateY(-24px)}}@keyframes cross{from{transform:translateX(-200px)}to{transform:translateX(900px)}}
  @keyframes bloom{0%{opacity:0;transform:scale(.2)}30%{opacity:1}100%{opacity:0;transform:scale(1.3)}}@keyframes flow{to{transform:translateX(60px)}}
  .still *,.still{animation:none!important}.still .move{transform:translateX(var(--x))}
  @media(max-width:600px){.scene{height:min(100px,13vh)}.card{bottom:calc(min(100px,13vh) + 6px);font-size:12px}.card .extra{display:none}}`;

  const head = kind => {
    if (kind === "none") return "";
    let body = "";
    for (let i = 0; i < 40; i++) {
      const x = i * 40 + 20;
      body += kind === "lights" ? `<g class="light" style="animation-delay:${i % 4 * .3}s"><ellipse cx="${x}" cy="14" rx="5" ry="8" fill="${["#ef4444", "#22c55e", "#60a5fa", "#facc15"][i % 4]}"/></g>`
        : kind === "toran" ? `<path d="M${x} 4q-8 12 0 24q8-12 0-24" fill="#15803d"/><circle cx="${x - 20}" cy="6" r="6" fill="${i % 2 ? "#f97316" : "#facc15"}"/>`
        : kind === "streamer" ? `<path d="M${x} 0q14 8 0 14t0 14" fill="none" stroke="${["#fde047", "#ec4899", "#22d3ee", "#c084fc"][i % 4]}" stroke-width="4"/>`
        : kind === "scallop" ? `<path d="M${x - 20} 0q0 22 20 22t20-22" fill="#9d174d" stroke="#fbbf24" stroke-width="2.5"/><circle cx="${x}" cy="24" r="3.5" fill="#fde047"/>`
        : kind === "chakra" ? `<circle cx="${x}" cy="13" r="8" fill="#fff" stroke="#000080" stroke-width="2"/><path d="M${x - 7} 13h14M${x} 6v14M${x - 5} 8l10 10M${x - 5} 18l10-10" stroke="#000080"/>`
        : `<path d="M${x - 20} 0h40l-20 22z" fill="${["#FF9933", "#fff", "#138808"][i % 3]}"/>`;
    }
    return `<svg class="head" viewBox="0 0 1600 30" preserveAspectRatio="xMidYMin slice"><path d="M0 4H1600" stroke="#854d0e"/>${body}</svg>`;
  };

  function particles(canvas, fx, amount) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};
    const rand = (a, b) => a + Math.random() * (b - a), pick = () => PALETTE[fx][Math.random() * PALETTE[fx].length | 0];
    const burstFx = fx === "fireworks" || fx === "gulal", up = fx === "embers";
    let w, h, id, last = 0, clock = 0, list = [];
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener("resize", size);
    const one = anywhere => ({ x: rand(0, w), y: anywhere ? rand(0, h) : up ? h + 8 : -8, vx: rand(-.4, .4), vy: fx === "stars" ? 0 : up ? -rand(.6, 1.4) : rand(.5, 1.4), r: rand(1.5, 3.5), a: rand(0, 6), c: pick(), life: 1, fade: 0 });
    if (!burstFx) list = Array.from({ length: Math.round((w < 600 ? 25 : w < 1000 ? 45 : 80) * amount) }, () => one(true));
    const burst = () => {
      const x = rand(w * .1, w * .9), y = rand(h * .1, h * .4), c = pick();
      if (fx === "gulal") return list.push({ x, y: rand(0, h), vx: 0, vy: 0, r: rand(28, 58), c, life: 1, fade: .008, a: 0, a0: rand(0, 6.28), arms: Array.from({ length: 11 }, (_, j) => j % 2 ? rand(.55, .8) : rand(.95, 1.5)) });
      for (let i = 0; i < Math.round((w < 600 ? 24 : 40) * amount); i++) { const a = rand(0, 6.28), s = rand(1, 3.5); list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2, c, life: 1, fade: rand(.012, .022) }); }
    };
    function frame(time) {
      id = requestAnimationFrame(frame);
      const k = Math.min((time - last) / 16.7 || 1, 3); last = time; clock += k;
      ctx.clearRect(0, 0, w, h);
      if (burstFx && clock > 80 / amount) { clock = 0; burst(); }
      list.forEach((p, i) => {
        p.x += p.vx * k; p.y += p.vy * k; p.life -= p.fade * k; p.a += .03 * k;
        if (fx === "fireworks") p.vy += .03 * k; else if (p.y > h + 10 || p.y < -10) list[i] = p = one(false);
        ctx.globalAlpha = Math.max(p.life, 0) * (fx === "gulal" ? .42 : .85);
        ctx.fillStyle = p.c; ctx.shadowColor = fx === "snow" ? "#64748b" : p.c; ctx.shadowBlur = fx === "gulal" ? 6 : 4;
        ctx.beginPath();
        if (fx === "gulal") {
          const at = (a, d) => [p.x + Math.cos(a) * d, p.y + Math.sin(a) * d], n = p.arms.length, step = 6.283 / n;
          const dot = (a, d, s) => { const c = at(a, d); ctx.moveTo(c[0] + s, c[1]); ctx.arc(c[0], c[1], s, 0, 6.283); };
          ctx.moveTo(...at(p.a0, p.r * .65));
          p.arms.forEach((len, j) => ctx.quadraticCurveTo(...at(p.a0 + (j + .5) * step, p.r * len), ...at(p.a0 + (j + 1) * step, p.r * .65)));
          p.arms.forEach((len, j) => {
            const a = p.a0 + j * step;
            if (j % 2) return dot(a + .2, p.r * (len + .5), p.r * .07);
            const s = p.r * .15, base = at(a, p.r * .3), tip = at(a, p.r * (len + .2)), dx = -Math.sin(a) * s * .6, dy = Math.cos(a) * s * .6;
            ctx.moveTo(base[0] - dx, base[1] - dy); ctx.lineTo(tip[0] - dx, tip[1] - dy); ctx.lineTo(tip[0] + dx, tip[1] + dy); ctx.lineTo(base[0] + dx, base[1] + dy); ctx.closePath();
            dot(a, p.r * (len + .2), s);
          });
        } else if (fx === "confetti") ctx.rect(p.x, p.y, p.r * 2.4, p.r * 1.2 * Math.abs(Math.cos(p.a * 3)) + 1); else if (fx === "petals" || fx === "marigold") ctx.ellipse(p.x, p.y, p.r * 1.6, p.r * .8, p.a, 0, 6.3); else ctx.arc(p.x, p.y, p.r, 0, 6.3);
        ctx.fill();
      });
      list = list.filter(p => p.life > 0);
    }
    id = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); };
  }

  /* ---------- theme manager ---------- */
  let key = "", teardown = () => {};

  function mount(parent) {
    const host = document.createElement("festival-theme");
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>${CSS}</style><div></div>`;
    host.style.opacity = "0";
    parent.appendChild(host);
    setTimeout(() => host.style.opacity = "1", 30);
    return { host, box: shadow.lastElementChild, shadow };
  }
  const retire = host => { host.style.opacity = "0"; setTimeout(() => host.remove(), 600); };
  const button = (label, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.onclick = fn; return b; };

  function show(id, info) {
    const t = THEMES[id], cfg = config(), root = document.documentElement;
    const hidden = store.get("festival-hidden") === id;
    const still = systemStill.matches || store.get("festival-still") === "1";
    const hosts = [], stops = [], timers = [];
    const main = mount(document.body); hosts.push(main.host);
    const redraw = () => { key = ""; check(); };
    if (hidden) {
      main.box.innerHTML = `<div class="card pill"></div>`;
      main.box.firstChild.append(button(`${t.icon} Show ${t.name} theme`, () => { store.set("festival-hidden", ""); redraw(); }));
    } else {
      root.style.setProperty("--festival-accent", t.c1);
      root.style.setProperty("--festival-accent-2", t.c2);
      root.dataset.festival = id;
      const scene = `<svg class="scene" viewBox="0 0 800 200" preserveAspectRatio="xMidYMax meet">${window.FestivalScenes.draw(id, info.year)}</svg>`;
      const above = window.FestivalScenes.sky(id);
      const sky = above ? `<svg class="sky" viewBox="0 0 800 100" preserveAspectRatio="xMidYMin meet">${above}</svg>` : "";
      // Optional: <section data-festival-hero> puts the scene inside your hero, behind its content.
      const hero = document.querySelector("[data-festival-hero]");
      main.box.className = still ? "still" : "";
      main.box.innerHTML = `<div class="layer" aria-hidden="true"><canvas></canvas>${hero ? "" : scene}</div><div class="assets"></div>
        <div class="card" role="status" ><b></b><div class="extra"></div><small></small><span class="countdown" aria-live="off"></span><div class="bar"></div></div>`;
      if (hero) {
        const style = hero.getAttribute("style");
        if (getComputedStyle(hero).position === "static") hero.style.position = "relative";
        hero.style.isolation = "isolate";
        const inner = mount(hero); hosts.push(inner.host);
        inner.host.style.cssText += ";position:absolute;inset:0;pointer-events:none;z-index:-1";
        inner.box.className = "hero" + (still ? " still" : "");
        inner.box.setAttribute("aria-hidden", "true");
        inner.box.innerHTML = sky + scene + head(t.head);
        stops.push(() => style === null ? hero.removeAttribute("style") : hero.setAttribute("style", style));
      }
      const $ = s => main.shadow.querySelector(s);
      // Particles start below the sticky header + announcement bar (hero top on homepage).
      const canvasEl = $("canvas");
      const clearEls = [...document.querySelectorAll("header,.festival-announcement")];
      let clearTick = false;
      const applyClearance = () => {
        clearTick = false;
        let b = 0;
        for (const el of clearEls) { const r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) b = Math.max(b, r.bottom); }
        canvasEl.style.clipPath = `inset(${Math.max(0, Math.min(b, innerHeight))}px 0 0 0)`;
      };
      const queueClearance = () => { if (!clearTick) { clearTick = true; requestAnimationFrame(applyClearance); } };
      applyClearance();
      addEventListener("scroll", queueClearance, { passive: true });
      addEventListener("resize", queueClearance);
      stops.push(() => { removeEventListener("scroll", queueClearance); removeEventListener("resize", queueClearance); });
      const text = { ...t, ...(cfg.greetings || {})[id] };
      const langs = cfg.languages || ["en"];
      $("b").textContent = `${t.icon} ${text[langs[0]] || text.en}`;
      for (const l of langs.slice(1)) { const s = document.createElement("span"); s.lang = l; s.textContent = text[l] || ""; $(".extra").appendChild(s); }
      $("small").textContent = "– " + cfg.brand;
      $(".bar").append(
        button(still ? "Play animation" : "Reduce motion", () => { store.set("festival-still", still ? "0" : "1"); redraw(); }),
        button("Hide theme", () => { store.set("festival-hidden", id); redraw(); }));
      if (systemStill.matches) $(".bar").firstChild.remove();
      for (const a of (cfg.assets || {})[id] || []) {
        const f = document.createElement("figure"), img = new Image(), c = document.createElement("figcaption");
        img.alt = c.textContent = a.caption || ""; img.onerror = () => f.remove(); img.src = a.src;
        f.append(img, c); $(".assets").appendChild(f);
      }
      if (info.midnight) {   // live countdown on 31 December
        const clock = document.createElement("span"); $("small").before(clock);
        const tick = () => {
          const s = Math.max(0, Math.floor((info.midnight - Date.now()) / 1000));
          clock.textContent = `⏳ ${info.year} begins in ${[s / 3600, s / 60 % 60, s % 60].map(n => String(Math.floor(n)).padStart(2, "0")).join(":")}`;
          if (!s) check();
        };
        tick(); timers.push(setInterval(tick, 1000));
      }
      // Countdown, then shrink to the theme icon; tap the icon to hide/unhide the theme.
      if (!info.midnight) {
        const card = $(".card"), note = $(".countdown");
        let remaining = 8, themeOff = false;
        const renderNote = () => note.textContent = `⏳ This pop-up will hide automatically in ${remaining}s. Click the theme icon to hide/unhide the theme.`;
        const toggle = button(t.icon, () => {
          themeOff = !themeOff;
          for (const el of [$(".layer"), $(".assets"), hosts[1]]) if (el) el.style.display = themeOff ? "none" : "";
          toggle.classList.toggle("off", themeOff);
          toggle.setAttribute("aria-pressed", String(themeOff));
          const label = `${themeOff ? "Unhide" : "Hide"} ${t.name} theme`;
          toggle.setAttribute("aria-label", label); toggle.title = label;
        });
        toggle.className = "mini"; toggle.setAttribute("aria-pressed", "false");
        toggle.setAttribute("aria-label", `Hide ${t.name} theme`); toggle.title = `Hide ${t.name} theme`;
        const shrink = () => { card.hidden = true; main.box.appendChild(toggle); };
        renderNote();
        timers.push(setInterval(() => {
          if (card.hidden || card.matches(":hover, :focus-within")) return;
          if (--remaining <= 0) shrink(); else renderNote();
        }, 1000));
      } else $(".countdown").remove();
      if (!still) stops.push(particles($("canvas"), t.fx, cfg.intensity || 1));
    }
    return () => {
      timers.forEach(clearInterval); stops.forEach(f => f()); hosts.forEach(retire);
      delete root.dataset.festival;
      root.style.removeProperty("--festival-accent"); root.style.removeProperty("--festival-accent-2");
    };
  }

  function teaser(next) {
    const t = THEMES[next.id], m = mount(document.body);
    m.box.innerHTML = `<div class="card pill" role="status"><span></span></div>`;
    m.box.querySelector("span").textContent = `${t.icon} ${t.name} celebrations begin ${next.days === 1 ? "tomorrow" : `in ${next.days} days`}!`;
    m.box.firstChild.append(button("Close", () => { store.set("festival-teaser", next.id); key = ""; check(); }));
    return () => retire(m.host);
  }

  let preview = null;   // { date, id } affects only this browser tab
  function state() {
    const cfg = config(), q = new URLSearchParams(location.search);
    const asked = preview?.date || q.get("date");
    const simulated = R.valid(asked) ? asked : null;
    const date = simulated || R.todayIn(cfg.timeZone);
    let id = preview?.id || q.get("festival") || (simulated ? null : cfg.override) || R.resolve(date, cfg.schedule, cfg.region);
    if (id && !Object.hasOwn(THEMES, id)) id = null;
    let year = +date.slice(0, 4);
    if (date.slice(5) >= "12-01") year++;
    let midnight = null;
    if (id === "newyear" && date.slice(5) === "12-31" && !simulated && cfg.timeZone === "Asia/Kolkata") midnight = Date.parse(`${year}-01-01T00:00:00+05:30`);
    const off = (preview?.id || q.get("festival") || cfg.override) === "off";
    const next = !id && !off && R.upcoming(date, cfg.schedule, cfg.region, cfg.countdownDays || 0);
    return { id, year, midnight, next: next && store.get("festival-teaser") !== next.id ? next : null };
  }
  function check() {
    const s = state();
    const next = JSON.stringify([s.id, s.year, !!s.midnight, s.next]);
    if (next === key) return;
    key = next;
    teardown();
    teardown = s.id ? show(s.id, s) : s.next ? teaser(s.next) : () => {};
  }

  function start() {
    check();
    setInterval(check, 30000);      // catches midnight while the page stays open
    for (const e of ["visibilitychange", "focus", "pageshow"]) addEventListener(e, check);
    systemStill.addEventListener("change", () => { key = ""; check(); });
  }
  window.FestivalTheme = {
    ids: Object.keys(THEMES),
    preview(options) { preview = options; key = ""; check(); },
    refresh() { key = ""; check(); }
  };
  if (document.body) start(); else addEventListener("DOMContentLoaded", start);
})();
