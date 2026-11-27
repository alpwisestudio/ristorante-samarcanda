"use client";

import { useEffect, useState } from "react";
import { shop } from "./content";
import { T } from "./lang";

// Su telefono la barra sale quando il form in alto non si vede più.
export function StickyBar() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const form = document.getElementById("prenota");
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setUp(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(form);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`barra fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-30 grid grid-cols-[1fr_auto] gap-2 md:hidden ${up ? "su" : ""}`}>
      <a href="#prenota" className="btn btn-peperoncino py-3.5 shadow-[0_12px_30px_rgb(0_0_0/.45)]">
        <T it="Prenota un tavolo" en="Book a table" />
      </a>
      <a href={shop.phoneHref} aria-label="Chiama / Call" className="btn btn-telo w-14 px-0 shadow-[0_12px_30px_rgb(0_0_0/.45)]">
        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>
      </a>
    </div>
  );
}
