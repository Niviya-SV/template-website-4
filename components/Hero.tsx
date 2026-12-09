"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import { img, imgLabel } from "@/lib/data";
import { EASE, registerGsap, prefersReducedMotion, scrollToId } from "@/lib/animations";
import { Logo } from "./Navbar";
import ImageSlot from "./ImageSlot";

const WORDS = ["AN", "ART", "OF", "TASTE."];

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || !section.current || !bg.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bg.current, { yPercent: 18, ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={section} className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory">
      <motion.div ref={bg} className="absolute inset-x-0 -top-[10%] h-[120%]" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.4, ease: EASE }}>
        <ImageSlot src={img("hero")} alt="Dining room at Maison Élise" label={imgLabel("hero")} eager />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/35" aria-hidden />

      <div className="container-x relative pb-28 pt-40 md:pb-32">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1.4 }} className="mb-8 md:mb-12">
          <Logo className="text-xl text-beige md:text-2xl" />
        </motion.div>

        <h1 className="display max-w-[16ch] text-[clamp(3.4rem,10.5vw,10rem)]" aria-label="An art of taste.">
          {WORDS.map((w, i) => (
            <span key={w} className="mr-[0.22em] inline-block overflow-hidden align-bottom" aria-hidden>
              <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.3, ease: EASE, delay: 1.5 + i * 0.22 }}>{w}</motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col gap-10 md:mt-12 md:flex-row md:items-end md:justify-between">
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 2.6 }} className="max-w-md text-base leading-relaxed text-beige md:text-lg">
            Where timeless Italian traditions meet the art of extraordinary dining.
          </motion.p>
          <div className="flex flex-col gap-4 sm:flex-row">
            {[{ t: "Explore Our Menu", h: "#menu", c: "btn-gold" }, { t: "Reserve a Table", h: "#reservation", c: "btn-outline" }].map((b, i) => (
              <motion.a key={b.h} href={b.h} onClick={(e) => { e.preventDefault(); scrollToId(b.h); }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 2.9 + i * 0.18 }} className={`btn ${b.c}`}>{b.t}</motion.a>
            ))}
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 1 }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-wider2 text-beige md:flex" aria-hidden>
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-beige/30">
          <motion.span className="absolute inset-x-0 top-0 h-5 bg-gold" animate={{ y: [-20, 48] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} />
        </span>
        <ChevronDown size={14} className="sr-only" />
      </motion.div>
    </section>
  );
}
