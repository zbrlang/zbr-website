"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { Flip } from "./Fx";

const STEPS = [
  { title: "Install the CLI", command: "npm i -g @zbrlang/zbr", output: ["added 1 package in 0.8s", "zbr version", "zbr v1.10.0"],
    description: "Install ZBR CLI, directly from npm." },
  { title: "Initialize Project", command: "zbr init", output: ["Creating commands/ folder...", "Creating zbr.json config...", "Creating .env template...", "Done! Ready to write commands."],
    description: "Set up your workspace instantly. No framework knowledge or boilerplate handlers required. Just logic." },
  { title: "Run the Engine", command: "zbr run", output: ["Watching commands/ directory...", "Connected to Discord Gateway", "Bot is live: ZBR-Bot#1234", "Hot reloading active."],
    description: "Launch your bot. ZBR Runtime Engine watches your files, save a command and the changes are live instantly on Discord." },
];

type Step = (typeof STEPS)[number];

function Card({ step, i, progress }: { step: Step; i: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / 3, 1], [1, 1 - (STEPS.length - 1 - i) * 0.06]);
  return (
    <motion.article className="pile" style={{ scale, top: `${90 + i * 34}px` }}>
      <div>
        <b>{i + 1}</b>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
      <motion.div className="term" initial="off" whileInView="on" viewport={{ once: true, amount: 0.3 }}>
        <div className="cmd" aria-label={step.command}>
          $ {step.command.split("").map((c, n) => (
            <motion.span key={n} aria-hidden="true" variants={{ off: { opacity: 0 }, on: { opacity: 1, transition: { delay: 0.3 + n * 0.04, duration: 0 } } }}>{c}</motion.span>
          ))}
          <i className="caret" />
        </div>
        {step.output.map((line, n) => (
          <motion.div key={line} variants={{ off: { opacity: 0, x: -50 }, on: { opacity: 1, x: 0, transition: { delay: 1 + n * 0.15 } } }}>
            {line}
          </motion.div>
        ))}
      </motion.div>
    </motion.article>
  );
}

export default function QuickStart() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"cli" | "webapp">("cli");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="section quick">
      <Flip text="From install to live in seconds." />
      <p className="lead">Choose your path to get started with ZBR.</p>
      <div className="toggle">
        <button aria-pressed={mode === "webapp"} onClick={() => setMode("webapp")}>Webapp Editor (Recommended)</button>
        <button aria-pressed={mode === "cli"} onClick={() => setMode("cli")}>CLI (Technical)</button>
      </div>
      <div ref={ref}>
        {mode === "cli" ? (
          STEPS.map((s, i) => <Card key={s.title} step={s} i={i} progress={scrollYProgress} />)
        ) : (
          <article className="pile solo">
            <div>
              <h3>Visual Webapp Editor</h3>
              <p>Build commands and manage variables visually in the browser. Use the Run button for rapid cloud testing, or export as ZIP to host yourself for 24/7 production.</p>
              <a className="btn solid" href="https://app.zbrlang.tech">Open Webapp</a>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
