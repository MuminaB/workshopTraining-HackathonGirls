"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site } from "@/config/site";
import { SectionHeading, wrap } from "./ui";

const SLIDE_EVERY_MS = 4000;

export default function Gallery() {
  const { gallery } = site;
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const step = (el.firstElementChild as HTMLElement).clientWidth + 16; // slide width + gap
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const behavior = reduced ? "auto" : "smooth";
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior });
    else el.scrollBy({ left: dir * step, behavior });
  };

  useEffect(() => {
    if (!playing || hovered || reduced || gallery.length < 2) return;
    const id = setInterval(() => move(1), SLIDE_EVERY_MS);
    return () => clearInterval(id);
  }, [playing, hovered, reduced, gallery.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (gallery.length === 0) return null;

  const btn = "rounded-full border-2 border-ink/20 px-4 py-2 text-sm font-semibold hover:border-ink";

  return (
    <section id="gallery" className="py-16 sm:py-24" aria-roledescription="carousel" aria-label="Photos from past events">
      <div className={wrap}>
        <SectionHeading title="Moments from past events" />
        <div
          className="mt-10"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <ul
            ref={track}
            tabIndex={0}
            aria-label="Photo slides, scroll sideways to see more"
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth"
          >
            {gallery.map((g) => (
              <li key={g.src} className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[32%]">
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink/5">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 33vw, 85vw" className="object-cover" />
                  </div>
                  {g.caption && <figcaption className="mt-2 text-sm text-ink/70">{g.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
          {gallery.length > 1 && (
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className={btn} onClick={() => move(-1)} aria-label="Previous photo">← Previous</button>
              <button type="button" className={btn} onClick={() => move(1)} aria-label="Next photo">Next →</button>
              {!reduced && (
                <button type="button" className={btn} onClick={() => setPlaying(!playing)} aria-pressed={!playing}>
                  {playing ? "Pause" : "Play"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}