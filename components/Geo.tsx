"use client";

import { useEffect, useState } from "react";

// Minecraft-flavored geo flourish: "locating spawn…" then your biome.
export default function Geo() {
  const [label, setLabel] = useState("locating spawn…");

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!active) return;
        const city = d.city as string | undefined;
        const region = d.region_code || d.country_code;
        setLabel(city ? `spawn: ${city}, ${region}` : "spawn: hidden 🕵️");
      })
      .catch(() => active && setLabel("spawn: the Overworld 🌍"));

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <span className="text-emerald" suppressHydrationWarning>
      {label}
    </span>
  );
}
