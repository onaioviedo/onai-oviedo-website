"use client";
/* eslint-disable @next/next/no-img-element -- photos are pre-optimized WebP with srcset */
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { shoots, site, img } from "@/lib/site";
import { Download } from "./Icons";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Cover + one chapter per shoot. Each chapter is a sticky stage; scroll-snap anchors
 * (.story__snap) mark where each photo is fully in, so scrolling always rests on a whole photo.
 */
export default function Story({ comp }: { comp: string }) {
  const secs = useRef<(HTMLElement | null)[]>([]);
  const cover = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      cover.current?.style.setProperty("--p", String(clamp(scrollY / vh)));
      let act = -1;
      secs.current.forEach((sec, k) => {
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.top < vh * 0.5 && r.bottom > vh * 0.5) act = k;
        if (r.bottom < 0 || r.top > vh) return;
        const marks = Array.from(sec.querySelectorAll<HTMLElement>(".story__snap"), (m) => m.offsetTop);
        const y = -r.top;
        const figs = sec.querySelectorAll<HTMLElement>("figure");
        const n = figs.length;
        const reveal = (i: number) => (i === 0 ? 1 : i >= n ? 0 : clamp((y - marks[i - 1]) / (marks[i] - marks[i - 1])));
        figs.forEach((f, i) => {
          const r0 = reveal(i);
          const covered = reveal(i + 1);
          if (reduce) {
            f.style.opacity = String(r0 > 0.5 && covered < 0.5 ? 1 : 0);
            return;
          }
          f.style.clipPath = `inset(${(1 - r0) * 100}% 0 0 0)`;
          f.style.transform = `scale(${1 + (1 - r0) * 0.06 - covered * 0.06})`;
          f.style.filter = covered > 0 ? `blur(${covered * 14}px) brightness(${1 - covered * 0.35})` : "";
          f.style.opacity = String(1 - covered * 0.7);
        });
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
    <>
      <section className="story__cover" ref={cover} id="top" aria-label="Cover">
        <img
          src={`/img/hero/${site.cover.src}-1200.webp`}
          srcSet={[1200, 2400, 3200].map((s) => `/img/hero/${site.cover.src}-${s}.webp ${s}w`).join(", ")}
          sizes="(orientation: portrait) 240vw, 100vw"
          width={site.cover.w}
          height={site.cover.h}
          style={{ objectPosition: site.cover.pos }}
          alt={site.cover.alt}
          fetchPriority="high"
        />
        {site.highlights.map((h, i) => {
          const p = site.book.find((b) => b.src === h.src);
          if (!p) return null;
          const [mx, my, mw] = h.m ?? [0, 0, 0];
          return (
            <div
              key={h.src}
              className={`story__hl${h.m ? "" : " is-desk"}`}
              style={{ "--x": `${h.x}%`, "--y": `${h.y}%`, "--w": `${h.w}vw`, "--mx": `${mx}%`, "--my": `${my}%`, "--mw": `${mw}vw`, "--d": `${1.6 + i * 1.1}s`, "--f": `${7 + (i % 3) * 1.5}s`, "--sp": `${30 + ((i * 37) % 50)}svh` } as React.CSSProperties}
              aria-hidden="true"
            >
              <img src={img(p.src, 800)} width={p.w} height={p.h} alt="" decoding="async" />
            </div>
          );
        })}
        <h1><span>Onai</span> <span>Oviedo</span></h1>
        <div className="story__facts">
          <p className="num">{site.city} / {site.heightCm} cm / {site.shoeEu} EU</p>
          <a href={comp} download><Download /> Comp card</a>
        </div>
      </section>

      <div id="book">
        {shoots.map((s, k) => (
          <section
            key={s.name}
            ref={(el) => { secs.current[k] = el; }}
            className="story__sec"
            style={{ height: `${s.photos.length * 100}svh` }}
            aria-label={s.name}
          >
            {s.photos.map((p, i) => (
              <span key={p.src} className="story__snap" style={{ top: `${i * 100}svh` }} aria-hidden="true" />
            ))}
            <div className="story__stage">
              {s.photos.map((p, i) => (
                <figure
                  key={p.src}
                  style={{ zIndex: i + 1, aspectRatio: `${p.w} / ${p.h}`, height: `min(78svh, ${((86 * p.h) / p.w).toFixed(2)}vw)` }}
                >
                  <img
                    src={img(p.src, 800)}
                    srcSet={p.hd ? `${img(p.src, 800)} 800w, ${img(p.src, 1600)} 1600w, ${img(p.src, 2400)} 2400w` : `${img(p.src, 800)} 800w, ${img(p.src, 1600)} ${p.w}w`}
                    sizes={p.w > p.h ? "86vw" : "(min-width: 900px) 52svh, 86vw"}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    loading={k === 0 && i < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      <nav className={`story__rail${active >= 0 ? " is-on" : ""}`} aria-label="Shoots">
        {shoots.map((s, k) => (
          <button key={s.name} aria-current={active === k ? "true" : undefined} onClick={() => jump(k)}>{s.name}</button>
        ))}
      </nav>
    </>
  );
}
