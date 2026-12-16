"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flip, Tilt } from "./Fx";

const POINTS = [
  ["Rust Core", "Blazing fast execution and memory safety."],
  ["Hot Reload", "Live updates without engine restarts."],
];
const CHIPS = ["MEM_ALLOC", "GW_SHARD", "AST_PARSER", "TOKIO_ASYNC"];

export default function Engine() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spin = useTransform(scrollYProgress, [0, 1], [-140, 220]);

  return (
    <section ref={ref} className="section split">
      <div>
        <Flip text="High performance. Low friction." />
        <p className="lead">
          ZBR is powered by a high-performance runtime engine built in Rust that parses and executes bot logic. Built on{" "}
          <a href="https://github.com/serenity-rs/serenity">Serenity</a> and <a href="https://tokio.rs">Tokio</a>, it handles the
          Discord gateway with native speed.
        </p>
        <div className="duo">
          {POINTS.map(([title, text]) => (
            <Tilt key={title} className="card" amount={18}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Tilt>
          ))}
        </div>
      </div>
      <div className="core" aria-hidden="true">
        <motion.div className="gyro" style={{ rotateZ: spin }}>
          <div className="ring r1" /><div className="ring r2" /><div className="ring r3" />
          <div className="cube">
            {["front", "back", "left", "right", "top", "bottom"].map((f) => <div key={f} className={f}>Z</div>)}
          </div>
        </motion.div>
        {CHIPS.map((c, i) => <span key={c} className={`chip c${i}`}>{c}</span>)}
      </div>
    </section>
  );
}
