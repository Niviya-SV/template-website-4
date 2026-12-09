"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { GALLERY, img, imgLabel } from "@/lib/data";
import { registerGsap, prefersReducedMotion } from "@/lib/animations";
import Reveal from "./Reveal";
import ImageSlot from "./ImageSlot";

export default function Gallery() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || !section.current || !track.current) return;
    const mm = gsap.matchMedia();
    // Desktop: vertical scroll drives a pinned horizontal track. Mobile keeps native swipe.
    mm.add("(min-width: 768px)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth + 96;
      gsap.to(t, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
      gsap.utils.toArray<HTMLElement>(".g-img").forEach((el) => {
        gsap.fromTo(el, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" ref={section} className="overflow-hidden bg-charcoal py-24 text-ivory md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <div className="container-x mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
        <Reveal as="h2" className="display text-[clamp(2.6rem,6vw,5.4rem)]">An Evening, Unhurried.</Reveal>
        <Reveal as="p" delay={0.1} className="max-w-xs text-[0.95rem] leading-7 text-beige"><span className="md:hidden">Swipe to explore. </span><span className="hidden md:inline">Scroll to explore. </span>Rooms, tables and the people behind the pass.</Reveal>
      </div>

      <div ref={track} className="flex items-end gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] snap-x snap-mandatory md:w-max md:gap-10 md:overflow-visible md:px-12 md:pb-0 md:snap-none [&::-webkit-scrollbar]:hidden">
        {GALLERY.map((g, i) => (
          <figure key={g.src} className={`shrink-0 snap-center ${g.w}`}>
            <div className={`group relative w-full overflow-hidden bg-espresso ${g.h} ${i % 2 ? "md:mb-10" : ""}`}>
              <ImageSlot src={img(g.src)} alt={g.caption} label={imgLabel(g.src)} className="g-img scale-[1.15] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.25]" />
            </div>
            <figcaption className="mt-3 font-serif text-lg italic text-beige">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
