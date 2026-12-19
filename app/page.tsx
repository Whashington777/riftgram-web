import { Mark } from "@/components/Mark";
import { Motion } from "@/components/Motion";
import { SceneLoader } from "@/components/SceneLoader";
import { SettingsPanel } from "@/components/SettingsPanel";
import { Carousel } from "@/components/Carousel";

const CHANNEL = "https://t.me/RiftGrams";
const TITLE = ["Твой", "Telegram.", "Твои"];
const TAGS = ["Режим призрака", "История правок", "Удалённые сообщения", "Regex-фильтры", "Liquid glass", "Текст песен", "Python-плагины", "Свои иконки"];

const LAYERS = [
  { n: "01", t: "Приватность", d: "Никто не узнает, что ты прочитал. Ничего не исчезнет без твоего ведома." },
  { n: "02", t: "Внешний вид", d: "Живое стекло, плеер с текстом песен и иконки под твой вкус." },
  { n: "03", t: "Плагины", d: "Добавляй что хочешь. Плагин получит только то, что заявил при установке." },
];

const STATUSES = [
  ["Прочтение", "скрыто"], ["Онлайн", "скрыт"], ["Правка", "сохранена"], ["Удаление", "сохранено"],
];
const PERMS = [["Сообщения этого чата", true], ["Сеть", true], ["Файлы", false], ["Контакты", false]] as const;

export default function Home() {
  return (
    <>
      <SceneLoader />
      <Motion />
      <nav className="nav" aria-label="Навигация">
        <a href="#hero" className="nav-logo" aria-label="RiftGram"><Mark size={22} /></a>
        <div className="nav-links">
          <a href="#privacy">Приватность</a>
          <a href="#look">Внешний вид</a>
          <a href="#plugins">Плагины</a>
        </div>
        <a className="nav-cta" href="#get">Скачать</a>
      </nav>

      <main>
        <section id="hero" className="hero">
          <h1>
            {TITLE.map((w) => <span key={w} className="word">{w} </span>)}
            <span className="word accent">правила</span>
          </h1>
          <p className="hero-sub" data-rise>Читай незаметно, храни удалённое, ставь плагины. Telegram для Android, в котором последнее слово за тобой.</p>
          <div className="hero-cta" data-rise>
            <a className="btn primary" href="#get">Скачать APK</a>
            <a className="btn" href={CHANNEL} target="_blank" rel="noreferrer">Канал @RiftGrams</a>
          </div>
        </section>

        <section className="panel-wrap"><SettingsPanel /></section>

        <section id="layers" className="layers">
          <div className="layers-pin">
            <div className="layers-text">
              {LAYERS.map((l) => (
                <div key={l.n} className="layer">
                  <span className="layer-n">{l.n}</span>
                  <h2>{l.t}</h2>
                  <p>{l.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="manifesto">
          <p>Обычный Telegram решает за тебя: кто увидит, что ты прочитал, и что исчезнет из чата. RiftGram возвращает эти решения тебе.</p>
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...TAGS, ...TAGS, ...TAGS].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>

        <section id="privacy" className="block">
          <div className="head">
            <h2 data-split>Ты читаешь. <em>Они не в курсе.</em></h2>
            <p data-reveal="up">Собеседник не видит тебя. Ты видишь всё, что он удалил.</p>
          </div>
          <div className="cols">
            <div className="col" data-reveal="left">
              <h3>Призрак <em>в чате</em></h3>
              <p>Заходи, читай, уходи. Для остальных тебя тут не было.</p>
              {STATUSES.slice(0, 2).map(([a, b], i) => (
                <div className="status" key={a} data-reveal="up" data-delay={i * 0.08}><b>{a}</b><span>{b}</span></div>
              ))}
            </div>
            <div className="col" data-reveal="right">
              <h3>Удалили? <em>У тебя осталось</em></h3>
              <p>Первая версия сообщения и всё удалённое остаются на твоём устройстве.</p>
              {STATUSES.slice(2).map(([a, b], i) => (
                <div className="status" key={a} data-reveal="up" data-delay={i * 0.08}><b>{a}</b><span>{b}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section id="look" className="block wide">
          <div className="head">
            <h2 data-split>Выглядит <em>дорого</em></h2>
            <p data-reveal="up">Стекло, музыка и иконки. Открывать приложение теперь приятно.</p>
          </div>
          <Carousel />
        </section>

        <section id="plugins" className="block">
          <div className="head">
            <h2 data-split>Плагины <em>без сюрпризов</em></h2>
            <p data-reveal="up">Видишь, что плагин просит, ещё до установки. Лишнего он не получит.</p>
          </div>
          <div className="bento">
            <div className="cell perm" data-reveal="left">
              <h3>Установить плагин?</h3>
              <small>translate_chat.plugin</small>
              {PERMS.map(([p, ok]) => (
                <div key={p} className="perm-row"><span>{p}</span><span className={ok ? "yes" : "no"}>{ok ? "запрошено" : "нет доступа"}</span></div>
              ))}
            </div>
            <div className="cell" data-reveal="right">
              <h3>Всё <em>на виду</em></h3>
              <p>Список запрошенного показан на экране установки. Решаешь ты.</p>
            </div>
            <div className="cell" data-reveal="scale">
              <h3>Python <em>из коробки</em></h3>
              <p>Движок встроен в приложение, ничего доустанавливать не нужно.</p>
            </div>
          </div>
        </section>

        <section id="get" className="cta">
          <div className="cta-card" data-reveal="scale">
            <h2 data-split>Хватит читать. <em>Ставь.</em></h2>
            <p>Свежий APK для arm64 ждёт в канале. Ставишь как обычное приложение и входишь в свой аккаунт Telegram.</p>
            <a className="btn light" href={CHANNEL} target="_blank" rel="noreferrer">Забрать APK</a>
          </div>
        </section>
      </main>

      <footer>
        <span><Mark size={16} /> RiftGram</span>
        <span>Неофициальный клиент, не связан с Telegram FZ-LLC.</span>
      </footer>
    </>
  );
}
