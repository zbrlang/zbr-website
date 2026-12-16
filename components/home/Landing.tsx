"use client";

import { useState } from "react";
import { Band } from "./Fx";

const COMMAND = "npm i -g @zbrlang/zbr";

export default function Landing({ functions, triggers }: { functions: number; triggers: number }) {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText(COMMAND).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });

  return (
    <div className="landing">
      <p className="pitchline">The scripting language for discord bots. <br />Write commands as plain text. No boilerplate.</p>
      <div className="actions">
        <a className="btn solid" href="/docs">Get started</a>
        <a className="btn" href="https://app.zbrlang.tech">Open webapp</a>
        <button className="btn install" onClick={copy}>
          <span>$ {COMMAND}</span>
          <b>{copied ? "Copied" : "Copy"}</b>
        </button>
      </div>
      <ul className="facts">
        <li><b>{functions}</b> functions</li>
        <li><b>{triggers}</b> event triggers</li>
        <li><b>Rust</b> runtime</li>
        <li><b>Hot</b> reload</li>
      </ul>
      <Band className="ticker" speed={1.5} items={["Zban", "Ztitle", "ZaddButton", "ZhttpGet", "Zcooldown", "ZsetVar", "Zreply", "Zusername"]} />
    </div>
  );
}
