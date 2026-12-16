"use client";

import { useEffect, useState } from "react";
import { run } from "./interpreter";

const SCRIPTS = [
  { file: "rank.zbr", said: "!rank", code: "#trigger !rank\n#type prefix\n\nZtitle{Zusername's rank}\nZdescription{Here's your progress.}\nZaddField{Level;7;true}\nZaddField{XP;940;true}\nZaddButton{false;top;Leaderboard;primary}" },
  { file: "roll.zbr", said: "!roll", code: "#trigger !roll\n#type prefix\n\nZusername rolled a Zrandom{1;20}!\nZaddButton{false;again;Roll again;primary}\nZaddButton{false;stop;Stop;danger}" },
  { file: "hello.zbr", said: "!hello", code: "#trigger !hello\n#type prefix\n\nHello, Zusername! 👋\nWelcome to ZserverName.\nZaddButton{false;wave;Wave back;success}" },
];

function useTyping() {
  const [s, setS] = useState(0);
  const [n, setN] = useState(0);
  const script = SCRIPTS[s];
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(script.code.length); return; }
    const done = n >= script.code.length;
    const t = setTimeout(() => {
      if (done) { setS((s + 1) % SCRIPTS.length); setN(0); } else setN(n + 1);
    }, done ? 3200 : script.code[n] === "\n" ? 180 : 32);
    return () => clearTimeout(t);
  }, [n, s, script]);
  const typed = script.code.slice(0, n);
  const complete = n >= script.code.length ? typed : typed.slice(0, typed.lastIndexOf("\n") + 1);
  return { s, script, typed, msg: run(complete, ""), pick: (i: number) => { setS(i); setN(0); } };
}

export default function Hero() {
  const { s, script, typed, msg, pick } = useTyping();
  const embed = msg.title || msg.description || msg.fields.length > 0;

  return (
    <section className="hero" id="demo">
      <div className="windows">
        <div className="win code">
          <div className="winbar">
            {SCRIPTS.map((x, i) => (
              <button key={x.file} aria-pressed={i === s} onClick={() => pick(i)}>{x.file}</button>
            ))}
          </div>
          <pre>
            {typed.split("\n").map((line, i) => (
              <div key={i} className={line.startsWith("#") ? "meta" : ""}>{line || " "}</div>
            ))}
          </pre>
          <span className="status">Saved. Hot reload is watching.</span>
        </div>

        <div className="win chat">
          <div className="winbar"><span># bot-commands</span></div>
          <div className="msgs">
            <div className="said" key={script.said}><b>you</b> {script.said}</div>
            {(msg.text || embed || msg.buttons.length > 0) && (
              <div className="reply" key={script.file}>
                <div className="avatar">Z</div>
                <div className="body">
                  <div className="who"><b>Your bot</b><span>APP</span></div>
                  {msg.text && <div className="text">{msg.text}</div>}
                  {embed && (
                    <div className="embed">
                      {msg.title && <b>{msg.title}</b>}
                      {msg.description && <div className="text">{msg.description}</div>}
                      <div className="fields">
                        {msg.fields.map((f, i) => (
                          <div key={i} className="inline"><b>{f.name}</b><div>{f.value}</div></div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="buttons">
                    {msg.buttons.map((b, i) => <span key={i} className={b.style}>{b.label}</span>)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
