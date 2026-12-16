"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Item = { name: string; description: string; type: string; url: string };

export default function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);

  const open = async () => {
    setQuery("");
    setAt(0);
    dialog.current?.showModal();
    if (!items.length) setItems((await import("@/context/search-index.json")).default);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  const q = query.trim().toLowerCase();
  const rank = (i: Item) => (i.name.toLowerCase().startsWith(q) ? 0 : i.name.toLowerCase().includes(q) ? 1 : 2);
  const found = (q ? items.filter((i) => `${i.name} ${i.description}`.toLowerCase().includes(q)).sort((a, b) => rank(a) - rank(b)) : items).slice(0, 30);

  const go = (item: Item) => {
    dialog.current?.close();
    router.push(item.url);
  };

  return (
    <>
      <button className="search-open" onClick={open}>
        <span>Search</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog ref={dialog} className="search-box" aria-label="Search" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div>
          <input
            autoFocus
            value={query}
            placeholder="Search functions and triggers"
            aria-label="Search functions and triggers"
            onChange={(e) => { setQuery(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const next = (at + (e.key === "ArrowDown" ? 1 : -1) + found.length) % (found.length || 1);
                setAt(next);
                dialog.current?.querySelectorAll("li")[next]?.scrollIntoView({ block: "nearest" });
              }
              if (e.key === "Enter" && found[at]) go(found[at]);
            }}
          />
          <ul>
            {found.map((item, i) => (
              <li key={item.url + item.name}>
                <button aria-selected={i === at} onClick={() => go(item)} onPointerMove={() => setAt(i)}>
                  <b>{item.name}</b>
                  <em>{item.type}</em>
                  <span>{item.description}</span>
                </button>
              </li>
            ))}
          </ul>
          {q && items.length > 0 && found.length === 0 && <p>Nothing matches “{query}”.</p>}
        </div>
      </dialog>
    </>
  );
}
