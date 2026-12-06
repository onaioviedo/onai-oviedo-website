"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { shoots, site, img } from "@/lib/site";
import { Close } from "@/app/components/Icons";

const all = shoots.flatMap((s) => s.photos);

export default function Index() {
  const stage = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState(0); // touch: shoot nearest the centre
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const last = useRef({ x: 0, y: 0, n: 0 });
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // Mouse: leave a trail of photos from the shoot under the pointer.
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = last.current;
    if (Math.hypot(e.clientX - l.x, e.clientY - l.y) < 90) return;
    l.x = e.clientX; l.y = e.clientY;
    const pool = hover === null ? all : shoots[hover].photos;
    const p = pool[l.n++ % pool.length];
    const el = document.createElement("img");
    el.src = img(p.src, 800);
    el.alt = "";
    el.className = "trail";
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
    el.style.rotate = `${(Math.random() - 0.5) * 8}deg`;
    stage.current?.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  };

  // Touch / no hover: the name in the middle of the screen is "lit" and its photos cycle behind it.
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => { if (en.isIntersecting) setFocus(Number((en.target as HTMLElement).dataset.k)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    const t = setInterval(() => setTick((x) => x + 1), 1400);
    return () => { io.disconnect(); clearInterval(t); };
  }, []);

  useEffect(() => {
    if (open === null) return;
    box.current?.showModal();
    strip.current?.scrollTo({ left: 0 });
  }, [open]);

  const lit = hover ?? focus;
  const bg = shoots[lit].photos[tick % shoots[lit].photos.length];

  return (
    <main className="idx" onPointerMove={onMove}>
      <div className="idx__bg" aria-hidden="true">
        <img key={bg.src} src={img(bg.src, 800)} alt="" />
      </div>
      <div ref={stage} className="idx__stage" aria-hidden="true" />

      <header className="idx__head">
        <p>Onai Oviedo</p>
        <p>Model, {site.city}</p>
      </header>

      <ol className="idx__list">
        {shoots.map((s, k) => (
          <li key={s.name} ref={(el) => { items.current[k] = el; }} data-k={k} className={lit === k ? "is-lit" : ""}>
            <button onMouseEnter={() => setHover(k)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(k)} onBlur={() => setHover(null)} onClick={() => setOpen(k)}>
              <span className="idx__name">{s.name}</span>
              <span className="idx__n num">{s.photos.length}</span>
            </button>
          </li>
        ))}
      </ol>

      <footer className="idx__foot">
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener">@{site.instagram}</a>
      </footer>

      <dialog ref={box} className="idx__box" onClose={() => setOpen(null)} aria-label={open !== null ? shoots[open].name : "Shoot"}>
        {open !== null && (
          <>
            <h2>{shoots[open].name}</h2>
            <div className="idx__strip" ref={strip}>
              {shoots[open].photos.map((p) => (
                <img key={p.src} src={img(p.src, 1600)} alt={p.alt} width={p.w} height={p.h} />
              ))}
            </div>
            <button className="idx__close" onClick={() => box.current?.close()} aria-label="Close"><Close /></button>
          </>
        )}
      </dialog>
    </main>
  );
}
