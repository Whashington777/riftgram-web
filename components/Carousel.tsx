"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const SLIDES = [
  { t: "Liquid glass", d: "Панели и поле ввода как настоящее стекло: чат живёт прямо под ними.", art: "glass" },
  { t: "Плеер с текстом", d: "Подпевай прямо в плеере, строка за строкой.", art: "lyrics" },
  { t: "Свои иконки", d: "Цветные наборы и значок приложения по настроению.", art: "icons" },
  { t: "Чистые настройки", d: "Главное сразу под рукой, редкое убрано глубже.", art: "list" },
];

function Art({ kind }: { kind: string }) {
  if (kind === "glass") return <div className="art art-glass"><div className="glass-bar">Сообщение<span /></div></div>;
  if (kind === "lyrics") return <div className="art art-lyrics"><p>Прошлая строка песни</p><p className="now">Эта строка звучит сейчас</p><p>Следующая строка</p></div>;
  if (kind === "icons") return <div className="art art-icons">{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ background: `hsl(${i * 30} 62% 58%)` }} />)}</div>;
  return <div className="art art-list">{[72, 54, 64, 40].map((w) => <div key={w}><span /><i style={{ width: `${w}%` }} /></div>)}</div>;
}

export function Carousel() {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    const el = track.current!;
    const slides = [...el.children] as HTMLElement[];
    const cur = slides[i];
    const x = el.parentElement!.clientWidth / 2 - (cur.offsetLeft + cur.offsetWidth / 2);
    gsap.to(el, { x, duration: 0.9, ease: "power3.out" });
    slides.forEach((s, n) => gsap.to(s, { scale: n === i ? 1 : 0.8, opacity: n === i ? 1 : 0.22, duration: 0.9, ease: "power3.out" }));
  }, [i]);

  useEffect(() => {
    const id = setInterval(() => { if (!touched.current) setI((v) => (v + 1) % SLIDES.length); }, 5000);
    return () => clearInterval(id);
  }, []);
  const go = (n: number) => { touched.current = true; setI(n); };

  return (
    <div className="carousel">
      <div className="track" ref={track}>
        {SLIDES.map((s, n) => (
          <article key={s.t} className="slide" onClick={() => go(n)}>
            <Art kind={s.art} />
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </article>
        ))}
      </div>
      <div className="dots">
        {SLIDES.map((s, n) => <button key={s.t} aria-label={s.t} className={n === i ? "on" : ""} onClick={() => go(n)} />)}
      </div>
    </div>
  );
}
