/* Colour theme: System (default), Light or Dark. Loaded in <head> before the stylesheet, so the
   right colours are there from the first paint. Plain ES5; works without localStorage. */
(function () {
  "use strict";
  var KEY = "theme";
  var BAR = { light: "#0b5c57", dark: "#0f3e3b" };  // the top bar colour, for the browser's own bar
  var pref = "system";
  try {
    var saved = window.localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") pref = saved;
  } catch (e) { /* private mode or storage off: follow the system */ }

  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function resolve(p) { return p === "system" ? (mq && mq.matches ? "dark" : "light") : p; }

  function apply(p) {
    var mode = resolve(p);
    var root = document.documentElement;
    root.setAttribute("data-theme", mode);
    root.style.colorScheme = mode;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", BAR[mode]);
  }
  apply(pref);

  window.clinicTheme = {
    get: function () { return pref; },
    mode: function () { return resolve(pref); },
    set: function (p) {
      pref = p === "light" || p === "dark" ? p : "system";
      try {
        if (pref === "system") window.localStorage.removeItem(KEY); else window.localStorage.setItem(KEY, pref);
      } catch (e) { /* still applied for this visit */ }
      apply(pref);
    },
  };

  if (mq) {
    var follow = function () { if (pref === "system") apply(pref); };
    if (mq.addEventListener) mq.addEventListener("change", follow); else if (mq.addListener) mq.addListener(follow);
  }
})();
