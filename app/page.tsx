import { fonts } from "@/components/home/fonts";
import Nav from "@/components/home/Nav";
import Hero from "@/components/home/Hero";
import QuickStart from "@/components/home/QuickStart";
import Playground from "@/components/home/Playground";
import Engine from "@/components/home/Engine";
import Syntax from "@/components/home/Syntax";
import Toolkit from "@/components/home/Toolkit";
import Radar from "@/components/home/Radar";
import Faq from "@/components/home/Faq";
import End from "@/components/home/End";
import { Ambient } from "@/components/home/Fx";
import Scroll from "@/components/home/Scroll";
import Loader from "@/components/home/Loader";
import Manifesto from "@/components/home/Manifesto";
import Rail from "@/components/home/Rail";
import Stats from "@/components/home/Stats";
import Editors from "@/components/home/Editors";
import Stage from "@/components/home/Stage";
import Landing from "@/components/home/Landing";
import Cursor from "@/components/home/Cursor";
import Closer from "@/components/home/Closer";
import searchIndex from "@/context/search-index.json";
import triggers from "@/context/triggers.json";
import "@/components/home/home.css";

export default function Home() {
  const functions = searchIndex
    .filter((i) => i.type === "function")
    .map((i) => ({ name: i.name, url: i.url, category: i.url.split("/")[3] }));

  return (
    <main className={`home ${fonts}`}>
      <Loader />
      <Scroll />
      <Ambient />
      <Cursor />
      <Nav home />
      <Stage>
        <Landing functions={functions.length} triggers={triggers.length} />
      </Stage>
      <Hero />
      <div id="about"><Manifesto /></div>
      <Stats functions={functions.length} triggers={triggers.length} />
      <div id="features"><Rail triggerCount={triggers.length} /></div>
      <div id="start"><QuickStart /></div>
      <div id="try"><Playground /></div>
      <div id="engine"><Engine /></div>
      <Syntax />
      <div id="functions"><Toolkit functions={functions} /></div>
      <div id="triggers"><Radar triggers={triggers.map((t) => ({ name: t.name, description: t.description }))} /></div>
      <div id="editors"><Editors /></div>
      <div id="faq"><Faq /></div>
      <Closer />
      <End />
    </main>
  );
}
