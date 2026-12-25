/* Festival theme: drop-in, no libraries, no API keys.
   Usage:  <script src="festival-theme.js" defer></script>
   Force a theme:  <script src="festival-theme.js" data-theme="diwali" defer></script>
   Preview:        yourpage.html?festival=holi                                   */
(() => {
  const THEMES = {
    newyear:      { text: "Happy New Year!",        colors: ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"], motion: "burst" },
    pongal:       { text: "Happy Pongal!",          colors: ["#ffb703", "#fb8500", "#8ac926"],            motion: "fall"  },
    republic:     { text: "Happy Republic Day!",    colors: ["#ff9933", "#ffffff", "#138808"],            motion: "fall"  },
    holi:         { text: "Happy Holi!",            colors: ["#ff006e", "#8338ec", "#3a86ff", "#ffbe0b"], motion: "burst" },
    independence: { text: "Happy Independence Day!",colors: ["#ff9933", "#ffffff", "#138808"],            motion: "rise"  },
    diwali:       { text: "Happy Diwali!",          colors: ["#ffd60a", "#ff7b00", "#ff2e63"],            motion: "burst" },
    christmas:    { text: "Merry Christmas!",       colors: ["#ffffff", "#dbeafe", "#bfdbfe"],            motion: "fall"  }
  };

  // [theme, "MM-DD" start, "MM-DD" end]. Add Holi and Diwali each year, as their dates move.
  const CALENDAR = [
    ["newyear",      "12-30", "12-31"],
    ["newyear",      "01-01", "01-05"],
    ["pongal",       "01-13", "01-17"],
    ["republic",     "01-25", "01-26"],
    ["independence", "08-14", "08-15"],
    ["christmas",    "12-15", "12-29"]
  ];

  const script = document.currentScript;
  const now = new Date();
  const today = String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  const name =
    new URLSearchParams(location.search).get("festival") ||
    script?.dataset.theme ||
    CALENDAR.find(([, from, to]) => today >= from && today <= to)?.[0];
  if (!Object.hasOwn(THEMES, name)) return;
  const theme = THEMES[name];

  function start() {
    // Greeting banner
    const banner = document.createElement("div");
    banner.textContent = theme.text + "  ✕";
    banner.setAttribute("role", "button");
    banner.setAttribute("aria-label", "Close festival theme");
    banner.tabIndex = 0;
    banner.style.cssText =
      "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:10000;" +
      "padding:10px 18px;border-radius:999px;cursor:pointer;white-space:nowrap;" +
      "font:600 16px system-ui,sans-serif;color:#fff;background:#111c;" +
      "border:2px solid " + theme.colors[0];
    document.body.appendChild(banner);

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let w, h, frame = 0, id, parts = [];
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = () => theme.colors[Math.floor(Math.random() * theme.colors.length)];

    function resize() {
      const d = window.devicePixelRatio || 1;
      w = innerWidth; h = innerHeight;
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    addEventListener("resize", resize);
    resize();

    const drift = (anywhere) => ({
      x: rand(0, w),
      y: anywhere ? rand(0, h) : theme.motion === "rise" ? h + 10 : -10,
      vx: rand(-0.4, 0.4),
      vy: rand(0.6, 1.8) * (theme.motion === "rise" ? -1 : 1),
      r: rand(1.5, 4), color: pick(), life: 1, decay: 0
    });

    function burst() {
      const x = rand(w * 0.15, w * 0.85), y = rand(h * 0.1, h * 0.5), color = pick();
      for (let i = 0; i < 50; i++) {
        const a = rand(0, Math.PI * 2), s = rand(1, 4);
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2.5, color, life: 1, decay: rand(0.01, 0.02) });
      }
    }

    if (theme.motion !== "burst") parts = Array.from({ length: w < 600 ? 60 : 140 }, () => drift(true));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      if (theme.motion === "burst" && frame++ % 50 === 0) burst();
      parts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.life -= p.decay;
        if (p.decay) p.vy += 0.03;
        else if (p.y > h + 12 || p.y < -12) parts[i] = drift(false);
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.shadowColor = theme.motion === "fall" ? "#64748b" : p.color;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      parts = parts.filter((p) => p.life > 0);
      id = requestAnimationFrame(draw);
    }

    function stop() {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
      canvas.remove();
      banner.remove();
    }
    banner.onclick = stop;
    banner.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); stop(); } };

    // Respect visitors who turn off motion: banner only.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
  }

  if (document.body) start();
  else addEventListener("DOMContentLoaded", start);
})();
