"use client";
/* eslint-disable @next/next/no-img-element -- photos are pre-optimized WebP with srcset */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/site";
import { ChevronLeft, ChevronRight, Close } from "./Icons";

export default function Book({ photos }: { photos: Photo[] }) {
  const box = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(0);
  const x0 = useRef<number | null>(null);
  const go = useCallback((d: number) => setCur((c) => (c + d + photos.length) % photos.length), [photos.length]);

  const open = (i: number, e: React.MouseEvent) => {
    if (!box.current?.showModal) return;
    e.preventDefault();
    setCur(i);
    box.current.showModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!box.current?.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go]);

  const p = photos[cur];
  return (
    <>
      <div className="grid">
        {photos.map((ph, i) => (
          <a key={ph.src} href={`/img/book/${ph.src}-1600.webp`} className={`tile${ph.wide ? " tile--wide" : ""}${ph.feature ? " tile--feature" : ""}`} onClick={(e) => open(i, e)}>
            <img
              src={`/img/book/${ph.src}-800.webp`}
              srcSet={`/img/book/${ph.src}-800.webp 800w, /img/book/${ph.src}-1600.webp ${ph.w}w`}
              sizes={ph.wide ? "(min-width: 900px) 66vw, 100vw" : "(min-width: 900px) 33vw, 50vw"}
              width={ph.w}
              height={ph.h}
              alt={ph.alt}
              loading={i < 3 ? "eager" : "lazy"}
              decoding="async"
            />
            <span className="tile__credit">{ph.credit}</span>
          </a>
        ))}
      </div>

      <dialog
        ref={box}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => { if (e.target === box.current) box.current?.close(); }}
        onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (x0.current === null) return;
          const dx = e.changedTouches[0].clientX - x0.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          x0.current = null;
        }}
      >
        <button className="lightbox__btn lightbox__close" onClick={() => box.current?.close()} aria-label="Close"><Close /></button>
        <button className="lightbox__btn lightbox__prev" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft /></button>
        <img src={`/img/book/${p.src}-1600.webp`} alt={p.alt} />
        <button className="lightbox__btn lightbox__next" onClick={() => go(1)} aria-label="Next photo"><ChevronRight /></button>
        <p className="lightbox__credit">{p.credit}</p>
        <span className="lightbox__progress" style={{ transform: `scaleX(${(cur + 1) / photos.length})` }} aria-hidden="true" />
      </dialog>
    </>
  );
}
