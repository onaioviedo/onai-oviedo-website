"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { shoots, site, img } from "@/lib/site";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export default function Chapters() {
  const secs = useRef<(HTMLElement | null)[]>([]);
  const cover = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      // Cover: name drifts apart and the photo recedes as you leave it.
      const c = cover.current;
      if (c) c.style.setProperty("--p", String(clamp(scrollY / vh)));
      let act = -1;
      secs.current.forEach((sec, k) => {
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        const p = clamp(-r.top / (r.height - vh));
        if (r.top < vh * 0.5 && r.bottom > vh * 0.5) act = k;
        // Snap anchors mark where each photo is fully in. Between two anchors the next photo
        // slides up; scroll-snap makes sure the page always comes to rest on a whole photo.
        const marks = Array.from(sec.querySelectorAll<HTMLElement>(".chap__snap"), (m) => m.offsetTop);
        const y = -r.top;
        const figs = sec.querySelectorAll<HTMLElement>("figure");
        const n = figs.length;
        const reveal = (i: number) => (i === 0 ? 1 : i >= n ? 0 : clamp((y - marks[i - 1]) / (marks[i] - marks[i - 1])));
        figs.forEach((f, i) => {
          const r0 = reveal(i);
          const covered = reveal(i + 1);
          if (reduce) {
            f.style.opacity = String(r0 > 0.5 ? 1 : 0);
          } else {
            f.style.clipPath = `inset(${(1 - r0) * 100}% 0 0 0)`;
            f.style.transform = `scale(${1 + (1 - r0) * 0.06 - covered * 0.06})`;
            f.style.filter = covered > 0 ? `blur(${covered * 14}px) brightness(${1 - covered * 0.35})` : "";
            f.style.opacity = String(1 - covered * 0.7);
          }
        });
        sec.style.setProperty("--p", String(p));
      });
      setActive(act);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  const jump = (k: number) => secs.current[k]?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="chap">
      <section className="chap__cover" ref={cover}>
        <img src="/img/hero/della_05-2000.webp" alt="Onai Oviedo in a striped shirt in front of a horse paddock" />
        <h1><span>Onai</span><em>Oviedo</em></h1>
        <p>Model, {site.city}</p>
      </section>

      {shoots.map((s, k) => (
        <section
          key={s.name}
          ref={(el) => { secs.current[k] = el; }}
          className="chap__sec"
          style={{ height: `${s.photos.length * 100}svh` }}
          aria-label={s.name}
        >
          {s.photos.map((p, i) => (
            <span key={p.src} className="chap__snap" style={{ top: `${i * 100}svh` }} aria-hidden="true" />
          ))}
          <div className="chap__stage">
            <h2 className="chap__title">{s.name}</h2>
            {s.photos.map((p, i) => (
              <figure key={p.src} style={{ zIndex: i + 1, aspectRatio: `${p.w} / ${p.h}`, height: `min(78svh, ${((86 * p.h) / p.w).toFixed(2)}vw)` }}>
                <img src={img(p.src, 1600)} alt={p.alt} width={p.w} height={p.h} loading={k === 0 ? "eager" : "lazy"} decoding="async" />
              </figure>
            ))}
            <span className="chap__count num" aria-hidden="true">{s.photos.length} photos</span>
          </div>
        </section>
      ))}

      <section className="chap__end">
        <h2>Bookings</h2>
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener">@{site.instagram}</a>
      </section>

      <nav className={`chap__rail${active >= 0 ? " is-on" : ""}`} aria-label="Shoots">
        {shoots.map((s, k) => (
          <button key={s.name} aria-current={active === k ? "true" : undefined} onClick={() => jump(k)}>{s.name}</button>
        ))}
      </nav>
    </main>
  );
}
