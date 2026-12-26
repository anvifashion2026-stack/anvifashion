const assert = require("assert");
global.window = {};
require("./festival-config.js");
const { resolve, todayIn, valid, upcoming } = require("./festival-resolver.js");
const s = window.FESTIVAL_CONFIG.schedule;
for (const [date, want] of [
  ["2026-12-21", null], ["2026-12-22", "christmas"], ["2026-12-25", "christmas"], ["2026-12-27", "christmas"],
  ["2026-12-28", "newyear"], ["2026-12-31", "newyear"], ["2027-01-01", "newyear"], ["2027-01-02", "newyear"], ["2027-01-03", null],
  ["2027-01-15", "pongal"], ["2027-01-26", "republic"], ["2027-03-21", "holi"], ["2027-03-24", null], ["2027-09-02", "ganesh"],
  ["2027-10-08", "ayudha"], ["2027-10-09", "saraswati"], ["2027-10-25", "diwali"], ["2027-10-30", "diwali"], ["2027-10-31", null],
  ["2028-02-29", null], ["2028-12-25", "christmas"]
]) assert.strictEqual(resolve(date, s, "TN"), want, date);
assert.strictEqual(resolve("2027-01-13", s, "KL"), null, "region filter");
assert.strictEqual(resolve("2026-12-25", [{ ...s[0], enabled: false }], "TN"), null, "disabled rule");
assert.strictEqual(todayIn("Asia/Kolkata", new Date("2026-12-27T18:29:59Z")), "2026-12-27");
assert.strictEqual(todayIn("Asia/Kolkata", new Date("2026-12-27T18:30:00Z")), "2026-12-28");
assert.strictEqual(valid("2027-02-30"), false);
assert.deepStrictEqual(upcoming("2027-01-09", s, "TN", 7), { id: "bhogi", days: 4 });
console.log("All date checks passed");
