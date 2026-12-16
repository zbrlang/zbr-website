"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!seen || reduce) return;
    const run = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); } });
    return () => run.stop();
  }, [seen, reduce, to]);
  return <b ref={ref}>{to}</b>;
}

export default function Stats({ functions, triggers }: { functions: number; triggers: number }) {
  const stats = [[functions, "functions"], [triggers, "event triggers"], [18, "editor and tool extensions"], [6, "platforms for the CLI"]] as const;
  return (
    <section className="stats">
      {stats.map(([n, label]) => (
        <div key={label} data-rise>
          <Count to={n} />
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
