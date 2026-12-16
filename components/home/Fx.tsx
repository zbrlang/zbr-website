"use client";

import { motion, useReducedMotion, useScroll, useSpring, useVelocity, useTransform, useMotionValue, useAnimationFrame } from "framer-motion";
import { ReactNode, useEffect, useRef } from "react";

export function Ambient() {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export function Flip({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <h2 className={`flip ${className}`} aria-label={text}>
      <motion.span aria-hidden="true" initial="down" whileInView="up" viewport={{ once: true, margin: "-60px" }}>
        {text.split(" ").map((word, i) => (
          <span className="mask" key={i}>
            <motion.span
              variants={{
                down: reduce ? {} : { y: "115%", rotate: 9 },
                up: { y: 0, rotate: 0, transition: { delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </h2>
  );
}

export function Tilt({ children, className = "", amount = 10 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const el = ref.current!, b = el.getBoundingClientRect();
        el.style.setProperty("--rx", `${(0.5 - (e.clientY - b.top) / b.height) * amount}deg`);
        el.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * amount}deg`);
      }}
      onPointerLeave={() => {
        ref.current!.style.setProperty("--rx", "0deg");
        ref.current!.style.setProperty("--ry", "0deg");
      }}
    >
      {children}
    </div>
  );
}

export function Band({ items, speed, className = "" }: { items: string[]; speed: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skewX = useTransform(velocity, [-2500, 2500], [14, -14]);
  const tx = useTransform(x, (v) => `${v}%`);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 250, 8);
    const next = x.get() - (speed * boost * delta) / 1000;
    x.set((((next % 50) + 50) % 50) - 50);
  });
  return (
    <div className={`band ${className}`}>
      <motion.div className="track" style={{ x: tx, skewX }}>
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1}>
            {[...items, ...items].map((t, i) => <span key={i}>{t}<i>✻</i></span>)}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
