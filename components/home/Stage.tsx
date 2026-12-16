"use client";

import { useEffect, useRef } from "react";

type Dot = { tx: number; ty: number; tz: number; x: number; y: number; vx: number; vy: number; r: number; p: number };

type Props = {
  title?: string;
  word?: string;
  fly?: boolean;
  children?: React.ReactNode;
};

export default function Stage({ title = "ZBR", word = "ZBR", fly = true, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = root.current!, c = canvas.current!, g = c.getContext("2d")!;
    const family = getComputedStyle(el).getPropertyValue("--f-display") || "sans-serif";
    let w = 0, h = 0, dpr = 1, raf = 0, mx = -9999, my = -9999, alive = true;
    let dots: Dot[] = [], dust: Dot[] = [];
    type Spot = { tx: number; ty: number; r: number };
    let plain: Spot[] = [], secret: Spot[] = [], love = false, start = 0;

    const aim = () => {
      const spots = love ? secret : plain;
      dots.forEach((d, i) => {
        Object.assign(d, spots[i % spots.length]);
        if (still) { d.x = d.tx; d.y = d.ty; }
      });
    };

    const build = () => {
      w = c.clientWidth; h = c.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr; c.height = h * dpr;

      const sample = (lines: string[]) => {
        const off = document.createElement("canvas");
        off.width = w; off.height = h;
        const o = off.getContext("2d", { willReadFrequently: true })!;
        const spacing = fly ? 0 : 0.06, fat = fly ? 0 : 0.008;
        const wide = (text: string) => { o.font = `900 100px ${family}`; return o.measureText(text).width / 100 + text.length * spacing + fat; };
        const size = Math.min((w * (fly ? 0.86 : 0.94)) / Math.max(...lines.map(wide)), (h * (fly ? (lines.length > 1 ? 0.66 : 0.8) : 0.55)) / lines.length);
        const stretch = fly ? 1 : Math.max(1, Math.min(narrow ? 1.8 : 1.35, (h * 0.75) / lines.length / (size * 1.1)));
        o.font = `900 ${size}px ${family}`;
        o.letterSpacing = `${size * spacing}px`;
        o.strokeStyle = "#fff";
        o.lineWidth = size * fat;
        o.lineJoin = "round";
        const step = Math.max(2, Math.min(5, Math.round(size / 40)));
        o.textAlign = "center";
        o.textBaseline = "middle";
        o.fillStyle = "#fff";
        o.setTransform(1, 0, 0, stretch, 0, (h / 2) * (1 - stretch));
        lines.forEach((line, i) => {
          const y = h / 2 + (i - (lines.length - 1) / 2) * size * 1.2;
          o.fillText(line, w / 2, y);
          if (fat) o.strokeText(line, w / 2, y);
        });
        const data = o.getImageData(0, 0, w, h).data;
        const spots: Spot[] = [];
        for (let y = 0; y < h; y += step) {
          for (let x = 0; x < w; x += step) {
            if (data[(y * w + x) * 4 + 3] < 128) continue;
            const tx = x - w / 2 + (Math.random() - 0.5) * 2, ty = y - h / 2 + (Math.random() - 0.5) * 2;
            spots.push({ tx, ty, r: step * (fly ? 0.4 + Math.random() * 0.28 : 0.5 + Math.random() * 0.25) });
          }
        }
        return spots;
      };
      const narrow = w < 720;
      plain = sample(!fly && narrow ? word.split(" ") : [word]);
      secret = fly ? sample(narrow ? ["I LOVE", "YOU", "FELI"] : ["I LOVE YOU", "FELI"]).sort(() => Math.random() - 0.5) : [];
      dots = Array.from({ length: Math.max(plain.length, secret.length) }, () => ({
        tx: 0, ty: 0, tz: (Math.random() - 0.5) * h * 0.1, x: 0, y: 0, vx: 0, vy: 0, r: 0, p: Math.random() * 6.3,
      }));
      aim();
      dots.forEach((d) => { d.x = d.tx; d.y = d.ty; });
      dust = Array.from({ length: Math.round(Math.min(240, (w * h) / 4000)) }, () => ({
        tx: 0, ty: 0, tz: Math.random(), x: (Math.random() - 0.5) * w, y: (Math.random() - 0.5) * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.8 + 0.4, p: Math.random() * 6.3,
      }));
    };

    const frame = (t: number) => {
      start ||= t;
      const next = fly && (t - start) % 11000 > 5000;
      if (next !== love) { love = next; aim(); }
      const box = el.getBoundingClientRect();
      const p = fly ? Math.min(1, Math.max(0, -box.top / (el.offsetHeight - window.innerHeight))) : 0;
      el.style.setProperty("--cue", Math.max(0, 1 - p * 8).toFixed(3));
      el.classList.toggle("flown", p > 0.12);
      if (box.bottom > 0) {
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);
        g.fillStyle = "#fff";

        const at = c.getBoundingClientRect();
        const px = mx - at.left - w / 2, py = my - at.top - h / 2;
        const zoom = p * p * 1100;

        for (const d of dust) {
          d.x += d.vx; d.y += d.vy;
          if (Math.abs(d.x) > w / 2) d.vx *= -1;
          if (Math.abs(d.y) > h / 2) d.vy *= -1;
          const k = 1 + p * p * 4 * d.tz;
          g.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t / 900 + d.p));
          g.fillRect(w / 2 + d.x * k, h / 2 + d.y * k, d.r, d.r);
        }

        for (const d of dots) {
          if (!still) {
            const dx = d.x - px, dy = d.y - py, q = dx * dx + dy * dy;
            const reach = fly ? 12000 : 3600;
            if (q < reach && q > 0) {
              const f = ((1 - q / reach) * (fly ? 5 : 2.6)) / Math.sqrt(q);
              d.vx += dx * f; d.vy += dy * f;
            }
            d.vx = (d.vx + (d.tx - d.x) * 0.018) * 0.87;
            d.vy = (d.vy + (d.ty - d.y) * 0.018) * 0.87;
            d.x += d.vx; d.y += d.vy;
          }
          const jitter = still ? 0 : 1.6;
          const near = 900 - d.tz - zoom;
          if (near < 40) continue;
          const k = 900 / near;
          const s = d.r * k;
          const x = d.x + Math.sin(t / 420 + d.p * 3) * jitter;
          const y = d.y + Math.cos(t / 510 + d.p * 5) * jitter;
          g.globalAlpha = Math.min(1, Math.max(0.3, 0.8 + d.tz / 260 + (jitter ? Math.sin(t / 600 + d.p) * 0.2 : 0)));
          g.fillRect(w / 2 + x * k - s / 2, h / 2 + y * k - s / 2, s, s);
        }
        g.globalAlpha = 1;
      }
      raf = requestAnimationFrame(frame);
    };

    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    const leave = () => { mx = my = -9999; };
    let width = window.innerWidth;
    const resize = () => { if (window.innerWidth !== width) { width = window.innerWidth; build(); } };

    const font = document.fonts.load(`900 100px ${family}`).catch(() => {});
    font.then(() => {
      if (!alive) return;
      build();
      raf = requestAnimationFrame(frame);
    });
    window.addEventListener("pointermove", move);
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [fly, word]);

  return (
    <header ref={root} className={fly ? "stage3d" : "stage3d short"}>
      <h1 className="sr">{title}</h1>
      <div className="view">
        <canvas ref={canvas} aria-hidden="true" />
        {children}
      </div>
    </header>
  );
}
