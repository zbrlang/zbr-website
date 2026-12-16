import { fonts } from "./fonts";
import { Ambient } from "./Fx";
import Cursor from "./Cursor";
import Scroll from "./Scroll";
import Nav from "./Nav";
import Stage from "./Stage";
import End from "./End";
import "./home.css";

type Props = { title: string; word: string; lead?: React.ReactNode; children: React.ReactNode };

export default function Shell({ title, word, lead, children }: Props) {
  return (
    <main className={`home sub ${fonts}`}>
      <Scroll />
      <Ambient />
      <Cursor />
      <Nav />
      <Stage title={title} word={word} fly={false}>
        {lead && <p className="intro">{lead}</p>}
      </Stage>
      {children}
      <End />
    </main>
  );
}
