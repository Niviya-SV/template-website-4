"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { EASE, prefersReducedMotion } from "@/lib/animations";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setInterval(() => setI((n) => (n + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, [paused]);

  const t = TESTIMONIALS[i];
  return (
    <section className="bg-beige/40 py-28 md:py-40" aria-label="Guest reviews" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x mx-auto max-w-4xl text-center">
        <div className="min-h-[20rem] md:min-h-[17rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.8, ease: EASE }}>
              <div className="mb-8 flex justify-center gap-1 text-gold" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}
              </div>
              <blockquote className="font-serif text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.2]">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-8 text-sm"><span className="font-semibold">{t.name}</span><span className="text-espresso/60">, {t.role}</span></figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex justify-center">
          {TESTIMONIALS.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} aria-current={k === i} className="flex h-11 w-11 items-center justify-center">
              <span className={`block h-px transition-all duration-700 ${k === i ? "w-10 bg-espresso" : "w-5 bg-espresso/30"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
