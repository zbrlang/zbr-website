"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1200);
      setN(Math.round((1 - Math.pow(1 - k, 3)) * 100));
      if (k < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setGone(true), 900);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (gone) return null;
  return (
    <div className={`loader ${n === 100 ? "lift" : ""}`} aria-hidden="true">
      <span>zbr run</span>
      <b>{n}</b>
    </div>
  );
}
