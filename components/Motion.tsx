"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { rig } from "@/lib/rig";

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 44 }, left: { x: -56 }, right: { x: 56 }, scale: { scale: 0.92 },
};

function splitWords(root: HTMLElement) {
  if (root.dataset.done) return;
  root.dataset.done = "1";
  const wrap = (node: Node) => {
    [...node.childNodes].forEach((c) => {
      if (c.nodeType !== Node.TEXT_NODE) return wrap(c);
      const frag = document.createDocumentFragment();
      c.textContent!.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (!w.trim()) return void frag.append(" ");
        const s = document.createElement("span");
        s.className = "w";
        s.textContent = w;
        frag.append(s);
      });
      c.replaceWith(frag);
    });
  };
  wrap(root);
}

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      rig.intro = 1;
      document.querySelectorAll<HTMLElement>(".word,[data-rise]").forEach((e) => (e.style.opacity = "1"));
    }

    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", (l: Lenis) => { ScrollTrigger.update(); rig.vel = l.velocity; });
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      const el = document.querySelector<HTMLElement>(a.getAttribute("href")!);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -90 });
      else el.scrollIntoView();
    };
    document.addEventListener("click", onClick);

    const onMove = (e: PointerEvent) => {
      const c = (e.target as Element).closest?.<HTMLElement>(".col,.cell,.slide,.cta-card,.panel");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove);

    const ctx = gsap.context(() => {
      if (!reduced) {
        const intro = gsap.timeline();
        intro.to(rig, { intro: 1, duration: 1.7, ease: "expo.out" }, 0.1);
        intro.fromTo(".nav", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.1);
        intro.fromTo(".word", { y: 26, opacity: 0, filter: "blur(14px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out", stagger: 0.06 }, 0.25);
        intro.fromTo("[data-rise]", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.09 }, 0.8);

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            ...FROM[el.dataset.reveal!], opacity: 0, duration: 0.95, ease: "power3.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.from(".panel", {
          y: 110, scale: 0.92, rotateX: 22, opacity: 0, transformPerspective: 1100, transformOrigin: "50% 100%", ease: "none",
          scrollTrigger: { trigger: ".panel", start: "top 100%", end: "top 40%", scrub: 0.6 },
        });
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          splitWords(el);
          gsap.fromTo(el.querySelectorAll(".w"), { y: 30, opacity: 0, filter: "blur(12px)" }, {
            y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger: 0.05,
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });
        const say = document.querySelector<HTMLElement>(".manifesto p");
        if (say) {
          splitWords(say);
          gsap.fromTo(say.querySelectorAll(".w"), { opacity: 0.13 }, {
            opacity: 1, ease: "none", stagger: 0.1,
            scrollTrigger: { trigger: say, start: "top 78%", end: "bottom 45%", scrub: 0.4 },
          });
        }
        gsap.to(".marquee-track", {
          xPercent: -12, ease: "none",
          scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 0.5 },
        });

        if (matchMedia("(hover: hover)").matches) {
          gsap.utils.toArray<HTMLElement>(".btn,.nav-cta").forEach((b) => {
            const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3.out" });
            const y = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3.out" });
            b.addEventListener("pointermove", (e) => {
              const r = b.getBoundingClientRect();
              x((e.clientX - r.left - r.width / 2) * 0.22);
              y((e.clientY - r.top - r.height / 2) * 0.3);
            });
            b.addEventListener("pointerleave", () => { x(0); y(0); });
          });
        }
      }

      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (s) => { rig.scroll = s.progress; },
      });
      ScrollTrigger.create({
        trigger: "#hero", start: "top top", end: "bottom 15%",
        onUpdate: (s) => { rig.hero = s.progress; },
      });
      ScrollTrigger.create({
        trigger: "#layers", start: "top 80%", end: "top top",
        onUpdate: (s) => { rig.layersIn = s.progress; },
      });
      ScrollTrigger.create({
        trigger: "#layers", start: "bottom bottom", end: "bottom 35%",
        onUpdate: (s) => { rig.layersOut = s.progress; },
      });
      const captions = gsap.utils.toArray<HTMLElement>(".layer");
      let shown = -1;
      ScrollTrigger.create({
        trigger: "#layers", start: "top top", end: "bottom bottom",
        onUpdate: (s) => {
          rig.layers = s.progress;
          const i = Math.min(captions.length - 1, Math.floor(s.progress * captions.length));
          if (i === shown) return;
          shown = i;
          captions.forEach((c, n) => c.classList.toggle("on", n === i));
        },
      });
      captions[0]?.classList.add("on");
      ScrollTrigger.create({
        trigger: "#get", start: "top 65%", end: "top 15%",
        onUpdate: (s) => { rig.cta = s.progress; },
      });
    });
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);
  return null;
}
