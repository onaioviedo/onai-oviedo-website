"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { shoots, site, img } from "@/lib/site";

type Slide = { kind: "cover" } | { kind: "photo"; src: string; w: number; h: number; alt: string; shoot: string; first: boolean };

const slides: Slide[] = [
  { kind: "cover" },
  ...shoots.flatMap((s) => s.photos.map((p, i) => ({ kind: "photo" as const, ...p, shoot: s.name, first: i === 0 }))),
];
const chapterStart = shoots.map((s) => slides.findIndex((x) => x.kind === "photo" && x.shoot === s.name));

export default function Flip() {
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [side, setSide] = useState<"prev" | "next">("next");
  const lock = useRef(0);

  const go = useCallback((i: number) => {
    const t = track.current;
    if (!t) return;
    const n = Math.max(0, Math.min(slides.length - 1, i));
    t.scrollTo({ left: n * t.clientWidth, behavior: "smooth" });
  }, []);

  // Track position: active slide + parallax offset per slide.
  useEffect(() => {
    const t = track.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const pos = t.scrollLeft / t.clientWidth;
      setCur(Math.round(pos));
      t.style.setProperty("--pos", String(pos));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    t.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => t.removeEventListener("scroll", onScroll);
  }, []);

  // Vertical wheel flips one page at a time.
  useEffect(() => {
    const t = track.current!;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // trackpads swipe natively
      e.preventDefault();
      const now = performance.now();
      if (now - lock.current < 650 || Math.abs(e.deltaY) < 8) return;
      lock.current = now;
      go(Math.round(t.scrollLeft / t.clientWidth) + (e.deltaY > 0 ? 1 : -1));
    };
    const onKey = (e: KeyboardEvent) => {
      const i = Math.round(t.scrollLeft / t.clientWidth);
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(i + 1); }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); go(i - 1); }
    };
    t.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("keydown", onKey);
    return () => { t.removeEventListener("wheel", onWheel); document.removeEventListener("keydown", onKey); };
  }, [go]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const c = cursor.current;
    if (c) c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    setSide(e.clientX < window.innerWidth / 2 ? "prev" : "next");
  };
  const onClick = (e: React.MouseEvent) => go(cur + (e.clientX < window.innerWidth / 2 ? -1 : 1));

  const active = slides[cur];
  const chapter = active.kind === "photo" ? active.shoot : null;

  return (
    <div className="flip" onPointerMove={onMove}>
      <div className="flip__track" ref={track} onClick={onClick} tabIndex={-1}>
        {slides.map((s, i) =>
          s.kind === "cover" ? (
            <section key="cover" className="flip__slide flip__cover" style={{ "--i": i } as React.CSSProperties}>
              <img className="flip__cover-img" src="/img/hero/della_05-2000.webp" alt="Onai Oviedo" />
              <h1><span>Onai</span><em>Oviedo</em></h1>
              <p className="flip__hint">Model, {site.city}<span className="flip__hint-mouse">. Scroll to turn the page</span><span className="flip__hint-touch">. Swipe to turn the page</span></p>
            </section>
          ) : (
            <section key={s.src} className={`flip__slide${s.w > s.h ? " flip__slide--wide" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              {s.first && <h2 className="flip__chapter">{s.shoot}</h2>}
              <figure>
                <img src={img(s.src, 1600)} alt={s.alt} width={s.w} height={s.h} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
              </figure>
            </section>
          ),
        )}
      </div>

      <nav className={`flip__index${cur === 0 ? " is-over-cover" : ""}`} aria-label="Shoots">
        {shoots.map((s, k) => (
          <button key={s.name} aria-current={chapter === s.name ? "true" : undefined} onClick={() => go(chapterStart[k])}>{s.name}</button>
        ))}
        <span className="flip__bar" style={{ transform: `scaleX(${cur / (slides.length - 1)})` }} aria-hidden="true" />
      </nav>

      <div ref={cursor} className={`flip__cursor flip__cursor--${side}`} aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><path d={side === "next" ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} /></svg>
      </div>
    </div>
  );
}
