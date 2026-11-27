"use client";

import { useEffect, useState } from "react";
import { painters } from "@/data/painters";
import { tweets, type Tweet } from "@/data/tweets";

const PER_PAGE = 12;

function pickRandom(n: number): Tweet[] {
  const pool = [...tweets];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  // one tweet per painter
  const seen = new Set<number>();
  const out: Tweet[] = [];
  for (const t of pool) {
    if (seen.has(t.painter)) continue;
    seen.add(t.painter);
    out.push(t);
    if (out.length === n) break;
  }
  return out;
}

export default function PaintTwitter() {
  const [open, setOpen] = useState(false);
  const [list, setList] = useState<Tweet[]>([]);

  const shuffle = () => setList(pickRandom(PER_PAGE));

  useEffect(() => {
    if (!open) return;
    shuffle();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="tweets" className="section">
      <h2>Paint Twitter</h2>
      <button className="btn" onClick={() => setOpen(true)}>مشاهده بیشتر</button>

      {open && (
        <div className="overlay full tm">
          <div className="dir-bar">
            <button className="btn" onClick={shuffle}>تازه‌سازی</button>
            <button className="btn" onClick={() => setOpen(false)}>بستن</button>
          </div>
          <div className="tm-grid">
            {list.map((t, i) => {
              const p = painters[t.painter];
              return (
                <article key={i} className="tm-card">
                  <img src={p.img} alt={p.name} />
                  <div>
                    <strong>{p.name}</strong>
                    <p>{t.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
