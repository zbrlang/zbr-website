"use client";

import { useState } from "react";
import { Flip } from "./Fx";

export default function Closer() {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText("npm i -g @zbrlang/zbr").then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <section className="section closer">
      <Flip text="Let's build a bot." />
      <a className="badge" href="/docs" aria-label="Get started">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <path id="ring" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" fill="none" />
          <text><textPath href="#ring" textLength="486">GET STARTED · GET STARTED · GET STARTED ·</textPath></text>
        </svg>
        <span>↗</span>
      </a>
      <button className="cmdline" onClick={copy}>
        <code>npm i -g @zbrlang/zbr</code>
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </section>
  );
}
