import Link from "next/link";
import { Band } from "./Fx";
import { Flip } from "./Fx";

const EDITORS = [
  ["VS Code", "Highlighting and snippets"], ["Zed", "Tree-sitter grammar"], ["Neovim", "Tree-sitter grammar"],
  ["Helix", "Tree-sitter grammar"], ["Sublime Text", "Syntax and completions"], ["JetBrains", "Syntax and live templates"],
  ["Vim", "Syntax and filetype detection"], ["Emacs", "zbr-mode major mode"], ["Micro", "Highlighting"],
  ["Kate", "Highlighting"], ["highlight.js", "For the web"], ["Prism.js", "For the web"],
  ["Monaco", "Language definition"], ["Tree-sitter WASM", "Parser in the browser"], ["bat", "Terminal highlighting"],
  ["Pygments", "Lexer for Python tools"], ["Rouge", "Lexer for Ruby tools"], ["Chroma", "Lexer for Go tools"],
];

export default function Editors() {
  return (
    <>
      <section className="section editors">
        <Flip text="Your editor speaks ZBR." />
        <p className="lead">Official extensions for the places you already write code.</p>
        <ul>
          {EDITORS.map(([name, what], i) => (
            <li key={name} data-rise style={{ transitionDelay: `${(i % 6) * 60}ms` }}>
              <Link href="/extensions">
                <i aria-hidden="true">{name[0]}</i>
                <b>{name}</b>
                <span>{what}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="bands flat">
        <Band className="a" speed={2.5} items={EDITORS.slice(0, 9).map((e) => e[0])} />
      </div>
    </>
  );
}
