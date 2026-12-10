"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { categories, gallery } from "@/lib/site";

export default function Gallery() {
  const [cat, setCat] = useState<(typeof categories)[number]["id"]>("all");
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const items = gallery.filter((g) => cat === "all" || g.cat === cat);

  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setActive((a) => (a === null ? a : (a + d + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const cur = active !== null ? items[active] : null;

  return (
    <section id="gallery" className="board">
      <div className="container">
        <h2>Notice board</h2>
        <p className="board__lead">Our admission posters, courses and classroom moments.</p>

        <div className="board__tabs" role="group" aria-label="Filter notice board">
          {categories.map((c) => (
            <button key={c.id} className={cat === c.id ? "on" : ""} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        <ul className="board__grid">
          {items.map((g, i) => (
            <li key={g.src}>
              <button
                className="poster"
                onClick={(e) => { lastFocus.current = e.currentTarget; setActive(i); }}
                aria-label={`Enlarge: ${g.caption}`}
              >
                <Image src={g.src} alt={g.alt} width={206} height={206} sizes="(max-width: 600px) 45vw, 206px" loading="lazy" />
                <span className="poster__cap">{g.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={close}>
          <div className="lightbox__in" onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} className="lb-btn lb-close" onClick={close} aria-label="Close"><X size={22} /></button>
            <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft size={26} /></button>
            <Image src={cur.src} alt={cur.alt} width={206} height={206} className="lightbox__img" sizes="340px" />
            <button className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next image"><ChevronRight size={26} /></button>
            <p className="lightbox__cap">{cur.caption} <span>{(active ?? 0) + 1} of {items.length}</span></p>
          </div>
        </div>
      )}
    </section>
  );
}
