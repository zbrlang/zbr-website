"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import { Flip } from "./Fx";

const ITEMS = [
  ["Functional Syntax", "Concise function-based logic like Ztitle{args}."],
  ["SQLite Persistence", "Native state management with ZsetVar and ZgetVar."],
  ["In-Process Engine", "Code executes directly in the gateway process, no separate server needed."],
];

const LINES = [
  "#trigger !ping", "#name Ping", "#type prefix", "// This is a comment", "Zreply{Pong! Latency: Zpingms}",
  "", "#trigger /userinfo", "#type slash", "#description Get info about a user", "Ztitle{Zusername{Zoption{user}}}", "Zdescription{Joined: ZuserJoined{Zoption{user}}}",
];

function Line({ text, i, progress }: { text: string; i: number; progress: MotionValue<number> }) {
  const range = [i * 0.03, 0.55 + i * 0.035];
  const x = useTransform(progress, range, [(i % 2 ? 1 : -1) * (160 + i * 30), 0]);
  const rotate = useTransform(progress, range, [(i % 3 - 1) * 35, 0]);
  const z = useTransform(progress, range, [300, 0]);
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <motion.div style={{ x, rotate, z, opacity }} className={text.startsWith("Z") ? "fn" : "meta"}>
      {text || " "}
    </motion.div>
  );
}

export default function Syntax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 25%"] });

  return (
    <section className="section split">
      <div>
        <Flip text="Built for speed. Designed for humans." />
        <p className="lead">ZBR uses a functional, tag-based syntax that feels familiar but removes all the boilerplate of traditional Discord libraries.</p>
        <ul className="rows">
          {ITEMS.map(([t, d], i) => (
            <motion.li key={t} initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, type: "spring" }}>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.li>
          ))}
        </ul>
      </div>
      <div ref={ref} className="flyer">
        <div className="file">example.zbr</div>
        {LINES.map((l, i) => <Line key={i} text={l} i={i} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
