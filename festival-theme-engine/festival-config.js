/* One central settings file. Edit by hand, or use admin.html and download it. */
window.FESTIVAL_CONFIG = {
  brand: "ANVI Fashion Jewellery",
  timeZone: "Asia/Kolkata",
  region: "TN",            // rules with a "regions" list show only for these regions
  languages: ["en", "ta", "hi"],
  override: null,          // null = automatic, "off" = original theme, or a festival id
  intensity: 1,            // 0.3 (light) to 1.5 (rich)
  countdownDays: 7,        // "coming soon" banner; 0 turns it off
  greetings: {},           // e.g. { diwali: { en: "Happy Deepavali from all of us!" } }
  assets: {},              // your own licensed images, e.g.
                           // { republic: [{ src: "img/gandhi.png", caption: "Mahatma Gandhi" }],
                           //   ganesh:   [{ src: "img/ganesha.png", caption: "Sri Vinayagar" }] }

  // Fixed festivals: from/to "MM-DD". Moving festivals: verified date per year + days before/after.
  // Higher priority wins an overlap (Tamil festivals are 3).
  schedule: [
    { id: "christmas",    from: "12-22", to: "12-27" },
    { id: "newyear",      from: "12-28", to: "01-02" },
    { id: "bhogi",        from: "01-13", to: "01-13", priority: 3, regions: ["TN"] },
    { id: "pongal",       from: "01-14", to: "01-17", priority: 3 },
    { id: "republic",     from: "01-24", to: "01-27", priority: 2 },
    { id: "tamilnewyear", from: "04-13", to: "04-15", priority: 3, regions: ["TN"] },
    { id: "independence", from: "08-13", to: "08-16", priority: 2 },
    { id: "gandhi",       from: "10-01", to: "10-03", priority: 2 },

    // 2027 dates. Add later years after checking official lists.
    { id: "shivaratri", dates: { 2027: "03-06" }, before: 1, after: 0 },
    { id: "eid",        dates: { 2027: "03-10" }, before: 1, after: 1 },
    { id: "holi",       dates: { 2027: "03-22" }, before: 1, after: 1 },
    { id: "eid",        dates: { 2027: "05-17" }, before: 1, after: 1 },
    { id: "aadi",       dates: { 2027: "08-03" }, before: 1, after: 0, priority: 3, regions: ["TN"] },
    { id: "rakhi",      dates: { 2027: "08-17" }, before: 1, after: 0 },
    { id: "ganesh",     dates: { 2027: "09-04" }, before: 2, after: 2 },
    { id: "onam",       dates: { 2027: "09-12" }, before: 2, after: 1 },
    { id: "navaratri",  dates: { 2027: "09-30" }, before: 0, after: 9 },
    { id: "ayudha",     dates: { 2027: "10-08" }, before: 1, after: 0, priority: 3 },
    { id: "saraswati",  dates: { 2027: "10-09" }, before: 0, after: 0, priority: 3 },  // Vijaya Dasami / Vidyarambham
    { id: "diwali",     dates: { 2027: "10-28" }, before: 3, after: 2, priority: 3 },
    { id: "karthigai",  dates: { 2027: "12-11" }, before: 1, after: 1, priority: 3, regions: ["TN"] }
  ]
};
