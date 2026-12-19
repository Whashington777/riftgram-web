"use client";
import { useState } from "react";
import { Mark } from "./Mark";

const SECTIONS = ["Основные", "История и приватность", "Внешний вид", "Плеер", "Плагины", "Прочее"];
const ROWS = [
  ["Режим призрака", "Не отправлять прочтения и статус онлайн"],
  ["История правок", "Хранить прежние версии сообщений"],
  ["Удалённые сообщения", "Оставлять их в чате локально"],
  ["Исключения для чатов", "Свои правила для отдельных диалогов"],
];

export function SettingsPanel() {
  const [on, setOn] = useState([true, true, true, false]);
  return (
    <figure className="panel">
      <aside className="panel-side">
        <div className="panel-brand"><Mark size={18} /> RiftGram</div>
        {SECTIONS.map((s, i) => <div key={s} className={i === 1 ? "side-item active" : "side-item"}>{s}</div>)}
      </aside>
      <div className="panel-main">
        <div className="panel-head"><h3>История и приватность</h3><span>{on.filter(Boolean).length} из {on.length} включено</span></div>
        {ROWS.map(([title, sub], i) => (
          <button key={title} className="row" role="switch" aria-checked={on[i]} onClick={() => setOn(on.map((v, n) => (n === i ? !v : v)))}>
            <span><b>{title}</b><small>{sub}</small></span>
            <i className={on[i] ? "toggle on" : "toggle"} />
          </button>
        ))}
      </div>
      <figcaption>Схема настроек. Попробуй переключатели.</figcaption>
    </figure>
  );
}
