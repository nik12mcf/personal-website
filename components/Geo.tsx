"use client";

import { useEffect, useState } from "react";

/**
 * Playful "locating you" flourish, echoing wentao.gg. Purely cosmetic — it
 * pings a public geo-IP endpoint and falls back gracefully if blocked.
 */
export default function Geo() {
  const [label, setLabel] = useState("locating you…");

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!active) return;
        const city = d.city as string | undefined;
        const region = d.region_code || d.country_code;
        setLabel(city ? `${city}, ${region}` : "hidden 🕵️");
      })
      .catch(() => active && setLabel("hidden 🕵️"));

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <span className="font-mono text-accent-dim" suppressHydrationWarning>
      {label}
    </span>
  );
}
