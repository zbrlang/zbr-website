"use client";

import { useEffect, useMemo, useState } from "react";
import { run } from "./interpreter";
import { Flip } from "./Fx";

const EXAMPLES = [
  {
    file: "rank.zbr",
    said: "!rank",
    code: `#trigger !rank
#type prefix

Zvar{xp;Zrandom{100;999}}

Ztitle{Zusername's rank}
Zdescription{Here's your progress in ZserverName.}
Zcolor{#ffffff}
ZaddField{Level;7;true}
ZaddField{XP;Zvar{xp};true}
Zfooter{Keep chatting to level up}`,
  },
  {
    file: "roll.zbr",
    said: "!roll",
    code: `#trigger !roll
#type prefix

Zusername rolled a Zrandom{1;20}!
ZaddButton{false;again;Roll again;primary}`,
  },
  {
    file: "hello.zbr",
    said: "!hello",
    code: `#trigger !hello
#type prefix

ZrandomText{Hey;Howdy;Yo}, Zusername! 👋
Latency is Zping{}ms.
ZaddButton{false;wave;Wave back;success}
ZaddButton{false;bye;Bye;danger}`,
  },
];

export default function Playground() {
  const [tab, setTab] = useState(0);
  const [code, setCode] = useState(EXAMPLES[0].code);
  const [runs, setRuns] = useState(0);
  const msg = useMemo(() => run(code, "snow"), [code, runs]); // eslint-disable-line react-hooks/exhaustive-deps
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const embed = msg.title || msg.description || msg.fields.length > 0;

  return (
    <section id="play" className="section">
      <Flip text="Clean. Expressive. Powerful." />
      <p className="lead">Edit the code and watch the reply. This preview runs a handful of ZBR functions in your browser.</p>
      <div className="play" data-wipe>
        <div className="editor">
          <div className="tabs" role="tablist" aria-label="Examples">
            {EXAMPLES.map((e, i) => (
              <button
                key={e.file}
                role="tab"
                aria-selected={tab === i}
                onClick={() => { setTab(i); setCode(e.code); }}
              >
                {e.file}
              </button>
            ))}
          </div>
          <textarea
            aria-label="ZBR code"
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>

        <div className="discord">
          <div className="said"><b>you</b> {EXAMPLES[tab].said}</div>
          {ready && (
            <div className="reply">
              <div className="avatar" aria-hidden="true">Z</div>
              <div className="body">
                <div className="who"><b>Your bot</b><span>APP</span></div>
                {msg.text && <div className="text">{msg.text}</div>}
                {embed && (
                  <div className="embed" style={{ borderColor: "#fff" }}>
                    {msg.title && <b>{msg.title}</b>}
                    {msg.description && <div className="text">{msg.description}</div>}
                    <div className="fields">
                      {msg.fields.map((f, i) => (
                        <div key={i} className={f.inline ? "inline" : ""}>
                          <b>{f.name}</b>
                          <div>{f.value}</div>
                        </div>
                      ))}
                    </div>
                    {msg.footer && <small>{msg.footer}</small>}
                  </div>
                )}
                <div className="buttons">
                  {msg.buttons.map((b, i) => (
                    <button key={i} className={b.style} onClick={() => setRuns(runs + 1)}>
                      {b.label}
                    </button>
                  ))}
                </div>
                {!msg.text && !embed && msg.buttons.length === 0 && (
                  <div className="note">Type a line of text to give your bot something to say.</div>
                )}
              </div>
            </div>
          )}
          {msg.unknown.length > 0 && (
            <p className="note">
              This preview can’t run {msg.unknown.join(", ")}. The real engine may; check the docs.
            </p>
          )}
          <button className="btn small rerun" onClick={() => setRuns(runs + 1)}>Run again</button>
        </div>
      </div>
    </section>
  );
}
