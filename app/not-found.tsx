import type { Metadata } from "next";
import Shell from "@/components/home/Shell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell title="404: page not found" word="404" lead="This page does not exist. The link may be old or mistyped.">
      <section className="section centred">
        <div className="actions">
          <a className="btn solid" href="/">Back to home</a>
          <a className="btn" href="/docs">Read the docs</a>
        </div>
      </section>
    </Shell>
  );
}
