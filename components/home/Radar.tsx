"use client";

import Link from "next/link";
import { useState } from "react";
import { Flip } from "./Fx";

export default function Radar({ triggers }: { triggers: { name: string; description: string }[] }) {
  const [i, setI] = useState(Math.max(0, triggers.findIndex((t) => t.name === "onMemberJoin")));
  const active = triggers[i];
  return (
    <section className="section split">
      <div className="radar" role="group" aria-label="Event triggers">
        <div className="sweep" aria-hidden="true" />
        {triggers.map((t, n) => {
          const a = n * 2.39996, r = 8 + 40 * Math.sqrt((n + 0.5) / triggers.length);
          return (
            <button
              key={t.name}
              aria-label={t.name}
              aria-pressed={n === i}
              style={{ left: `${(50 + Math.cos(a) * r).toFixed(2)}%`, top: `${(50 + Math.sin(a) * r).toFixed(2)}%`, animationDelay: `${((n * 5) / triggers.length) % 1 * 4}s` }}
              onClick={() => setI(n)}
              onPointerEnter={() => setI(n)}
            />
          );
        })}
      </div>
      <div>
        <Flip text="Event Driven" />
        <p className="lead">{triggers.length} event triggers. Touch a blip.</p>
        <div className="signal" aria-live="polite">
          <strong key={active.name}>{active.name}</strong>
          <p>{active.description.replace(/`/g, "")}</p>
          <Link href={`/docs/triggers/events/${active.name}`}>Read about {active.name}</Link>
        </div>
        <div className="steps">
          <button onClick={() => setI((i + triggers.length - 1) % triggers.length)}>Previous</button>
          <button onClick={() => setI((i + 1) % triggers.length)}>Next</button>
        </div>
      </div>
    </section>
  );
}
