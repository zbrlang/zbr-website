"use client";

import { useState } from "react";
import Shell from "@/components/home/Shell";
import { Flip } from "@/components/home/Fx";

const FEATURES = [
  {
    title: "Function Discovery",
    description:
      "Instant access to syntax, arguments, and examples for any ZBR function.",
  },
  {
    title: "Categorized Reference",
    description:
      "Interactive browsing of functions by categories like Moderation, Embeds, and HTTP.",
  },
  {
    title: "Event Triggers",
    description:
      "Complete reference for all Discord gateway event triggers supported by ZBR.",
  },
  {
    title: "Built with ZBR",
    description:
      "A production-ready example of ZBR's capabilities, including SQLite caching and hot reloading.",
  },
];

const COMMANDS = [
  { trigger: "!help", description: "Displays all available commands." },
  {
    trigger: "!find <fn>",
    description: "Provides detailed documentation for a specific function.",
  },
  {
    trigger: "!search <query>",
    description: "Searches for functions by name or description.",
  },
  {
    trigger: "!category",
    description: "Opens an interactive menu to browse functions by category.",
  },
  { trigger: "!random", description: "Displays a random ZBR function." },
  {
    trigger: "!related <fn>",
    description: "Lists other functions within the same category.",
  },
  {
    trigger: "!triggers",
    description: "Lists all supported ZBR event triggers.",
  },
  {
    trigger: "!stats",
    description: "Shows statistics about the ZBR language.",
  },
  {
    trigger: "!links",
    description: "Provides important links related to ZBRLang and ZBR.",
  },
];

export default function SupportBotContent() {
  const [picked, setPicked] = useState(0);
  return (
    <Shell title="Support Bot" word="SUPPORT BOT" lead="The official Discord utility for the ZBR scripting language. Built entirely in ZBR, it provides developers with instant access to documentation and tools.">
      <section className="section">
        <div className="tiles two">
          {FEATURES.map((f) => (
            <div key={f.title} className="tile" data-rise>
              <h2>{f.title}</h2>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <Flip text="Command Reference" />
        <div className="console" data-rise>
          <div className="list">
            {COMMANDS.map((c, i) => (
              <button key={c.trigger} aria-pressed={i === picked} onClick={() => setPicked(i)} onPointerEnter={() => setPicked(i)} onFocus={() => setPicked(i)}>
                {c.trigger}
              </button>
            ))}
          </div>
          <div className="answer" key={picked}>
            <b>{COMMANDS[picked].trigger}</b>
            <p>{COMMANDS[picked].description}</p>
          </div>
        </div>
      </section>

      <section className="section centred">
        <Flip text="Self-Host the Bot" />
        <p className="lead">Want to run your own instance of the ZBR Support Bot? The entire source code is available on GitHub as a production-ready example of what you can build.</p>
        <div className="actions">
          <a className="btn solid" href="https://github.com/zbrlang/zbr-bot">View on GitHub</a>
          <a className="btn" href="https://zbrlang.tech/docs/resources/support-bot">Full Documentation</a>
        </div>
      </section>
    </Shell>
  );
}
