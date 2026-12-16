"use client";

import { useState } from "react";
import Shell from "@/components/home/Shell";

const EXTENSIONS = [
  {"id": "vscode", "name": "VS Code", "description": "Official VS Code extension for ZBR with full editor support.", "features": ["Syntax highlighting for .zbr files", "400+ code snippets", "Smart completions", "Function references"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/vscode"},
  {"id": "zed", "name": "Zed", "description": "Official Zed extension powered by Tree-sitter grammar.", "features": ["Tree-sitter powered parsing", "Lightning-fast performance", "Native Zed integration", "Full language support"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/zed"},
  {"id": "neovim", "name": "Neovim", "description": "Official Neovim extension powered by Tree-sitter grammar.", "features": ["Tree-sitter powered highlighting", "Smart indentation and folding", "Filetype detection", "400+ code snippets"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/neovim"},
  {"id": "helix", "name": "Helix", "description": "Official Helix extension powered by Tree-sitter grammar.", "features": ["Tree-sitter powered highlighting", "Smart indentation and folding", "Native Helix integration", "400+ code snippets"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/helix"},
  {"id": "sublime", "name": "Sublime Text", "description": "Official Sublime Text extension with custom syntax highlighting.", "features": ["Custom .sublime-syntax definition", "Smart bracket matching", "Comment toggling", "400+ function completions"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/sublime"},
  {"id": "intellij", "name": "JetBrains", "description": "Official JetBrains IDE extension with TextMate grammar and live templates.", "features": ["TextMate grammar highlighting", "400+ live templates", "Smart bracket matching", "Comment toggling"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/intellij"},
  {"id": "bat", "name": "bat", "description": "Syntax highlighting for ZBR scripts in bat, a cat(1) clone with wings.", "features": ["Terminal syntax highlighting", "Sublime syntax definition", "bat cache integration", "Git integration support"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/bat"},
  {"id": "highlightjs", "name": "highlight.js", "description": "Language definition for ZBR in highlight.js, a syntax highlighter for the web.", "features": ["Web syntax highlighting", "ESM module format", "Function and trigger highlighting", "Easy integration"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/highlightjs"},
  {"id": "pygments", "name": "Pygments", "description": "Python lexer for Sphinx, GitHub, and GitHub Linguist integration.", "features": ["Sphinx documentation support", "GitHub Linguist compatibility", "Easy Python integration", "Standard lexer format"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/pygments"},
  {"id": "rouge", "name": "Rouge", "description": "Ruby lexer for Jekyll and GitHub Pages.", "features": ["Jekyll site support", "GitHub Pages compatible", "Native Ruby implementation", "High performance"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/rouge"},
  {"id": "chroma", "name": "Chroma", "description": "Go-based XML lexer for Hugo.", "features": ["Hugo static site support", "Fast Go implementation", "XML-based definitions", "Easy to extend"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/chroma"},
  {"id": "prism", "name": "Prism.js", "description": "JavaScript language definition for web highlighting.", "features": ["Web-based syntax highlighting", "Lightweight and fast", "Easy plugin support", "Standard Prism API"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/prism"},
  {"id": "kate", "name": "Kate", "description": "XML syntax definition for KDE's Kate editor and Pandoc PDF output.", "features": ["Native Kate support", "Pandoc PDF highlighting", "XML syntax definition", "Rich theme support"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/kate"},
  {"id": "emacs", "name": "Emacs", "description": "Major mode (zbr-mode.el) with automated keyword loading.", "features": ["zbr-mode.el support", "Auto-load keywords from JSON", "Native Emacs experience", "Customizable settings"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/emacs"},
  {"id": "vim", "name": "Vim", "description": "Traditional syntax/zbr.vim with filetype detection.", "features": ["Classic Vim support", "Automatic filetype detection", "Standard syntax highlighting", "Lightweight"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/vim"},
  {"id": "micro", "name": "Micro", "description": "YAML syntax definition for the Micro terminal editor.", "features": ["Micro terminal editor support", "YAML-based definition", "Easy installation", "Lightweight"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/micro"},
  {"id": "monaco", "name": "Monaco", "description": "TextMate grammar registration for web-based VS Code instances.", "features": ["Monaco editor support", "TextMate grammar registration", "Web IDE ready", "High compatibility"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/monaco"},
  {"id": "tree-sitter-wasm", "name": "Tree-sitter WASM", "description": "Compiled WASM build of the Tree-sitter grammar for browser use.", "features": ["Browser-ready Tree-sitter", "WASM performance", "Includes build script", "Includes web demo"], "url": "https://github.com/zbrlang/zbr-extensions/tree/main/tree-sitter-wasm"},
];

export default function ExtensionsContent() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = EXTENSIONS.filter((e) => `${e.name} ${e.description}`.toLowerCase().includes(q));

  return (
    <Shell title="Extensions" word="EXTENSIONS" lead="Write ZBR commands with full editor support. Syntax highlighting, snippets, and completions everywhere you code, from your editor to the terminal to the web.">
      <section className="section">
        <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search editors and tools" aria-label="Search editors and tools" />
        <div className="tiles three">
          {shown.map((e) => (
            <a key={e.id} href={e.url} className="tile ext" target="_blank" rel="noopener noreferrer">
              <i aria-hidden="true">{e.name[0]}</i>
              <h2>{e.name}</h2>
              <p>{e.description}</p>
              <ul>{e.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <span className="go">GitHub Repository</span>
            </a>
          ))}
        </div>
        {shown.length === 0 && <p className="lead">Nothing matches “{query}”.</p>}
      </section>

      <section className="section centred">
        <p className="lead">Get started with ZBR extensions in minutes. Choose your editor and install the extension to begin writing ZBR code with full editor support.</p>
        <div className="actions">
          <a className="btn solid" href="https://github.com/zbrlang/zbr-extensions">View on GitHub</a>
        </div>
      </section>
    </Shell>
  );
}
