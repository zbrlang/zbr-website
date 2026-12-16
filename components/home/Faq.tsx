"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Flip } from "./Fx";

const FAQS = [
  ["What is ZBR?", "ZBR is a scripting language for building Discord bots. You write simple .zbr files with ZBR functions, run zbr run, and your bot is online, no coding required."],
  ["Is it faster than JavaScript?", "ZBR runs on a high-performance Rust backend so the runtime engine itself is fast, but speed isn't really the point, simplicity is. You don't write Rust or JS, you write ZBR syntax like Zban{userID} and the engine handles everything."],
  ["Can I use it with existing projects?", "ZBR is standalone, you install it via npm, add your bot token to .env, write .zbr command files, and run it. It's not designed to integrate with existing codebases, it's its own self-contained bot runtime."],
  ["Is it free to use?", "Installing and running the official CLI is free. The source is visible on GitHub under an All Rights Reserved license, so it isn't open source. Read the license before any commercial use."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq">
      <Flip text="Frequently Asked" />
      <p className="lead">Everything you need to know about ZBR.</p>
      <div className="qmark" aria-hidden="true" style={{ rotate: `${((open ?? -1) + 1) * 90}deg` }}>?</div>
      <div className="stack">
        {FAQS.map(([q, a], i) => (
          <motion.div key={q} initial={{ opacity: 0, rotateX: -60, y: 60 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: "spring", damping: 15 }}>
            <div className={`row ${open === i ? "open" : ""}`}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                {q}<span>+</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <span>{a}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
