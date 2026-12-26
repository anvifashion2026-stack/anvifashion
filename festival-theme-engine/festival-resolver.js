/* FestivalDateResolver: pure date logic, no page access. */
(function (root) {
  const DAY = 864e5;
  function todayIn(timeZone, now = new Date()) {
    const p = {};
    for (const x of new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now)) p[x.type] = x.value;
    return `${p.year}-${p.month}-${p.day}`;
  }
  const valid = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
  const addDays = (iso, n) => new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);

  function resolve(iso, schedule, region) {
    const t = Date.parse(iso), year = +iso.slice(0, 4), md = iso.slice(5);
    let best = null;
    for (const r of schedule) {
      if (r.enabled === false || (region && r.regions && !r.regions.includes(region))) continue;
      const hit = r.from
        ? (r.from <= r.to ? md >= r.from && md <= r.to : md >= r.from || md <= r.to)
        : [year - 1, year, year + 1].some(y => {
            const d = r.dates[y] && Date.parse(`${y}-${r.dates[y]}`);
            return d && t >= d - (r.before || 0) * DAY && t <= d + (r.after || 0) * DAY;
          });
      if (hit && (!best || (r.priority || 1) > (best.priority || 1))) best = r;
    }
    return best ? best.id : null;
  }
  /* Next festival starting within `limit` days. */
  function upcoming(iso, schedule, region, limit) {
    for (let n = 1; n <= limit; n++) {
      const id = resolve(addDays(iso, n), schedule, region);
      if (id) return { id, days: n };
    }
    return null;
  }
  const api = { todayIn, valid, addDays, resolve, upcoming };
  if (typeof module !== "undefined") module.exports = api; else root.FestivalResolver = api;
})(this);
