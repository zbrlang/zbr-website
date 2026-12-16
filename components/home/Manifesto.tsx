import { Band } from "./Fx";

const PARTS: (string | { art: string })[] = [
  "ZBR is a scripting language for Discord bots", { art: "chat" },
  "powered by a high-performance Rust runtime engine.", { art: "bars" },
  "You write commands as plain .zbr files", { art: "file" },
  "using ZBR functions, no boilerplate, no event handlers, no framework knowledge required.", { art: "spin" },
];

export default function Manifesto() {
  return (
    <>
      <div className="bands">
        <Band className="b" speed={-3} items={["Zban", "Ztitle", "ZaddButton", "ZhttpGet", "Zcooldown", "Zai"]} />
        <Band className="a" speed={4} items={["Rust Core", "Hot Reload", "SQLite Native", "In-Process", "Slash Commands", "Event Driven"]} />
      </div>
      <section className="manifesto section">
        <p>
          {PARTS.map((part, p) =>
            typeof part === "string" ? (
              part.split(" ").map((word, i) => <span key={`${p}-${i}`} className="w">{word} </span>)
            ) : (
              <span key={p} className={`w pill p-${part.art}`} aria-hidden="true"><i /><i /><i /></span>
            ),
          )}
        </p>
      </section>
    </>
  );
}
