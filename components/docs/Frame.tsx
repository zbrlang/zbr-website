"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Node } from "@/lib/docs";
import Search from "@/components/Search";
import "@/components/search.css";

const contains = (node: Node, path: string): boolean => node.href === path || !!node.children?.some((c) => contains(c, path));

function Group({ node, path }: { node: Node; path: string }) {
  const here = contains(node, path);
  const [open, setOpen] = useState(here);
  useEffect(() => { if (here) setOpen(true); }, [here]);
  return (
    <div className="group">
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{node.title}</button>
      {open && <div>{node.children!.map((c) => <Item key={c.title} node={c} path={path} />)}</div>}
    </div>
  );
}

function Item({ node, path }: { node: Node; path: string }) {
  if (node.children) return <Group node={node} path={path} />;
  return <Link href={node.href!} prefetch={false} aria-current={node.href === path ? "page" : undefined}>{node.title}</Link>;
}

export default function Frame({ tree, children }: { tree: Node[]; children: React.ReactNode }) {
  const path = usePathname() ?? "";
  const [menu, setMenu] = useState(false);
  const side = useRef<HTMLElement>(null);

  useEffect(() => setMenu(false), [path]);

  useEffect(() => {
    const root = document.documentElement;
    const set = (light: boolean) => { root.classList.toggle("light", light); root.classList.toggle("dark", !light); };
    set(localStorage.getItem("docs-theme") === "light");
    return () => set(false);
  }, []);

  useEffect(() => {
    const box = side.current, link = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box || !link) return;
    const a = link.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) box.scrollTop += a.top - b.top - box.clientHeight / 3;
  }, [path, menu]);

  useEffect(() => {
    if (!menu) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = ""; };
  }, [menu]);

  const flip = () => {
    const root = document.documentElement;
    const light = !root.classList.contains("light");
    root.classList.toggle("light", light);
    root.classList.toggle("dark", !light);
    localStorage.setItem("docs-theme", light ? "light" : "dark");
  };

  return (
    <>
      <header className="bar">
        <Link href="/" className="brand">
          <Image src="/images/zbr-icon.png" alt="" width={20} height={20} />
          <b>ZBR</b>
        </Link>
        <Link href="/docs" className="label">Docs</Link>
        <Search />
        <Link href="/" className="wide">Home</Link>
        <a href="https://app.zbrlang.tech" className="wide">Webapp</a>
        <a href="https://github.com/zbrlang/zbr" className="wide">GitHub</a>
        <button onClick={flip} aria-label="Switch between light and dark">◐</button>
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
      </header>
      <div className="frame">
        <nav ref={side} className={menu ? "side open" : "side"} aria-label="Docs">
          {tree.map((n) => <Item key={n.title} node={n} path={path} />)}
          <div className="extra">
            <Link href="/">Home</Link>
            <a href="https://app.zbrlang.tech">Webapp</a>
            <a href="https://github.com/zbrlang/zbr">GitHub</a>
          </div>
        </nav>
        {children}
      </div>
    </>
  );
}
