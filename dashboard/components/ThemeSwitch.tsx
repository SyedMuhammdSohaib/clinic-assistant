"use client";

import { useEffect, useState } from "react";
import { THEME_SCRIPT, type ThemePref } from "@/lib/theme";

const OPTIONS: { value: ThemePref; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

// The saved choice is read only after the page has loaded, so the server and the first
// browser render are the same (no hydration warning).
export function ThemeSwitch() {
  const [pref, setPref] = useState<ThemePref | null>(null);
  useEffect(() => {
    // Some pages (a 404 inside a patient link) are rebuilt in the browser without running the
    // head script; run the same code once here so the saved choice still applies.
    if (!window.clinicTheme) new Function(THEME_SCRIPT)();
    setPref(window.clinicTheme?.get() ?? "system");
  }, []);

  function choose(value: ThemePref) {
    window.clinicTheme?.set(value);
    setPref(value);
  }

  return (
    <div className="theme-switch" role="group" aria-labelledby="theme-label">
      <span id="theme-label" className="side-label">Colours</span>
      <div className="segmented">
        {OPTIONS.map((o) => (
          <button key={o.value} type="button" aria-pressed={pref === o.value} onClick={() => choose(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
