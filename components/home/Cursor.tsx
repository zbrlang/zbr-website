"use client";

import { useEffect, useRef } from "react";

const last = { x: -200, y: -200 };

export default function Cursor() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!, g = c.getContext("2d")!;
    let mx = last.x, my = last.y, rx = mx, ry = my, radius = 18, hot = false, raf = 0, spin = 0;
    const tail = Array.from({ length: 22 }, () => ({ x: mx, y: my }));
    let sparks: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
    const size = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    size();
    const move = (e: PointerEvent) => {
      mx = last.x = e.clientX; my = last.y = e.clientY;
      show(true);
      hot = !!(e.target as HTMLElement).closest?.("a, button, input, textarea, select, .globe, .giant");
    };
    const show = (on: boolean) => document.documentElement.classList.toggle("own-cursor", on);
    const gone = () => show(false);
    if (mx > -200) show(true);
    const down = () => {
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2, v = 4 + Math.random() * 7;
        sparks.push({ x: mx, y: my, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 });
      }
    };
    const frame = () => {
      g.clearRect(0, 0, c.width, c.height);
      g.strokeStyle = g.fillStyle = "#fff";
      g.lineCap = "round";
      let px = mx, py = my;
      tail.forEach((t, i) => {
        t.x += (px - t.x) * 0.45; t.y += (py - t.y) * 0.45;
        if (i) { g.lineWidth = (1 - i / tail.length) * 9; g.beginPath(); g.moveTo(px, py); g.lineTo(t.x, t.y); g.stroke(); }
        px = t.x; py = t.y;
      });
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      radius += ((hot ? 42 : 18) - radius) * 0.18;
      spin += hot ? 0.07 : 0.02;
      g.lineWidth = 1.5;
      g.setLineDash(hot ? [10, 8] : []);
      g.lineDashOffset = -spin * 40;
      g.beginPath(); g.arc(rx, ry, radius, 0, Math.PI * 2); g.stroke();
      g.setLineDash([]);
      g.beginPath(); g.arc(mx, my, 5, 0, Math.PI * 2); g.fill();
      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        g.lineWidth = 3 * s.life;
        g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x + s.vx * 3, s.y + s.vy * 3); g.stroke();
        s.x += s.vx; s.y += s.vy; s.vx *= 0.9; s.vy *= 0.9; s.life -= 0.03;
      }
      raf = requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("dragstart", gone);
    window.addEventListener("blur", gone);
    document.documentElement.addEventListener("pointerleave", gone);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("dragstart", gone);
      window.removeEventListener("blur", gone);
      document.documentElement.removeEventListener("pointerleave", gone);
      show(false);
    };
  }, []);
  return <canvas ref={ref} className="cursor" aria-hidden="true" />;
}
