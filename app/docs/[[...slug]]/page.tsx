import type { Metadata } from "next";
import Link from "next/link";
import { pages, render } from "@/lib/docs";
import CopyButtons from "@/components/docs/CopyButtons";
import TocSpy from "@/components/docs/TocSpy";

type Props = { params: { slug?: string[] } };

export const dynamicParams = false;

export function generateStaticParams() {
  return pages().map((p) => ({ slug: p.href.split("/").slice(2) }));
}

const hrefOf = (slug: string[] = []) => ["/docs", ...slug].join("/");

export function generateMetadata({ params }: Props): Metadata {
  const page = pages().find((p) => p.href === hrefOf(params.slug));
  const { description } = render(params.slug ?? []);
  return { title: `${page?.title ?? "Docs"} | Docs`, description };
}

export default function DocPage({ params }: Props) {
  const all = pages();
  const i = all.findIndex((p) => p.href === hrefOf(params.slug));
  const page = all[i], prev = all[i - 1], next = all[i + 1];
  const { html, headings } = render(params.slug ?? []);

  const toc = headings.map((h) => (
    <a key={h.id} href={`#${h.id}`} className={h.depth === 3 ? "sub" : undefined}>{h.text}</a>
  ));

  return (
    <>
      <main className="page">
        <p className="crumbs">{["Docs", ...page.group, page.title].join(" / ")}</p>
        {toc.length > 1 && (
          <details className="toc-small">
            <summary>On this page</summary>
            {toc}
          </details>
        )}
        <article dangerouslySetInnerHTML={{ __html: html }} />
        <CopyButtons />
        <TocSpy />
        <nav className="pager" aria-label="Pages">
          {prev ? <Link href={prev.href}><span>Previous</span>{prev.title}</Link> : <i />}
          {next ? <Link href={next.href}><span>Next</span>{next.title}</Link> : <i />}
        </nav>
      </main>
      <aside className="toc">
        {toc.length > 0 && <b>On this page</b>}
        {toc}
      </aside>
    </>
  );
}
