import Link from "next/link";

const COLS: [string, [string, string][]][] = [
  ["Product", [["Documentation", "/docs"], ["API", "/api"], ["Support Bot", "/support-bot"], ["GitHub", "https://github.com/zbrlang"]]],
  ["Ecosystem", [["Extensions", "/extensions"], ["Webapp", "https://app.zbrlang.tech"], ["Releases", "https://github.com/zbrlang/zbr/releases"], ["CLI", "https://www.npmjs.com/package/@zbrlang/zbr"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"], ["Support", "/contact"]]],
];

export default function End() {
  return (
    <footer className="end">
      <div className="cols">
        <p>ZBR is a scripting language for Discord bots powered by a high-performance Rust runtime engine.</p>
        {COLS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h4>{title}</h4>
            {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
          </nav>
        ))}
      </div>
      <div className="giant" aria-hidden="true">
        {["Z", "B", "R"].map((c) => <span key={c}>{c}</span>)}
      </div>
      <a href="#top" className="btn totop">Back to top ↑</a>
      <p className="legal">© 2026 ZBRLang. All rights reserved.</p>
    </footer>
  );
}
