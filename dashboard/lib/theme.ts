// Colour theme: "system" (default), "light" or "dark". THEME_SCRIPT runs in <head> before the
// first paint, so the page never flashes the wrong colours. It works without localStorage.
export type ThemePref = "system" | "light" | "dark";

export const THEME_SCRIPT = `(function () {
  var KEY = "theme", pref = "system";
  try { var v = localStorage.getItem(KEY); if (v === "light" || v === "dark") pref = v; } catch (e) {}
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function resolve(p) { return p === "system" ? (mq && mq.matches ? "dark" : "light") : p; }
  function apply(p) {
    var mode = resolve(p), root = document.documentElement;
    root.setAttribute("data-theme", mode);
    root.style.colorScheme = mode;
  }
  apply(pref);
  window.clinicTheme = {
    get: function () { return pref; },
    set: function (p) {
      pref = p === "light" || p === "dark" ? p : "system";
      try { if (pref === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, pref); } catch (e) {}
      apply(pref);
    }
  };
  if (mq) {
    var follow = function () { if (pref === "system") apply(pref); };
    if (mq.addEventListener) mq.addEventListener("change", follow); else if (mq.addListener) mq.addListener(follow);
  }
})();`;

declare global {
  interface Window {
    clinicTheme?: { get: () => ThemePref; set: (p: ThemePref) => void };
  }
}
