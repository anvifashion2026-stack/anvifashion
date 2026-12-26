/* Add this one file to your site; it loads the rest in order. */
(function () {
  const base = document.currentScript.src.replace(/[^/]*$/, "");
  for (const name of ["config", "resolver", "themes", "scenes", "engine"]) {
    const s = document.createElement("script");
    s.src = `${base}festival-${name}.js`; s.async = false;
    document.head.appendChild(s);
  }
})();
