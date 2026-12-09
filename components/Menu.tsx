"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, DISHES, img, imgLabel, type Category } from "@/lib/data";
import { EASE, stagger } from "@/lib/animations";
import Reveal from "./Reveal";
import ImageSlot from "./ImageSlot";

export default function Menu() {
  const [cat, setCat] = useState<Category>("Starters");
  const dishes = useMemo(() => DISHES.filter((d) => d.category === cat), [cat]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = dishes.find((d) => d.id === activeId) ?? dishes[0];

  return (
    <section id="menu" className="bg-ivory py-28 md:py-40">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <Reveal as="h2" className="display text-[clamp(2.8rem,7vw,6.5rem)]">The Menu</Reveal>
          <Reveal as="p" delay={0.1} className="max-w-xs text-[0.95rem] leading-7 text-espresso/70">Seasonal plates, written weekly. Prices in USD, service not included.</Reveal>
        </div>

        <div role="tablist" aria-label="Menu categories" className="-mx-6 mb-12 flex gap-8 overflow-x-auto border-b border-espresso/15 px-6 md:mx-0 md:gap-12 md:px-0">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setActiveId(null); }}
              className={`relative whitespace-nowrap pb-4 font-serif text-2xl transition-colors md:text-3xl ${cat === c ? "text-espresso" : "text-espresso/40 hover:text-espresso/70"}`}>
              {c}
              {cat === c && <motion.span layoutId="menu-underline" className="absolute inset-x-0 -bottom-px h-[2px] bg-gold" transition={{ duration: 0.6, ease: EASE }} />}
            </button>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="relative hidden aspect-[4/5] overflow-hidden bg-espresso lg:col-span-5 lg:block">
            <AnimatePresence mode="popLayout">
              <motion.div key={active.id} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease: EASE }} className="absolute inset-0">
                <ImageSlot src={img(active.image)} alt={active.name} label={imgLabel(active.image)} />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.ul key={cat} variants={stagger(0.1)} initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: 0.25 } }} className="lg:col-span-7 lg:col-start-6">
              {dishes.map((d) => (
                <motion.li key={d.id} variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
                  onMouseEnter={() => setActiveId(d.id)} onFocus={() => setActiveId(d.id)} tabIndex={0}
                  className={`group flex gap-5 border-b border-espresso/15 py-7 outline-none transition-opacity duration-500 ${active.id === d.id ? "lg:opacity-100" : "lg:opacity-60"}`}>
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-espresso md:h-28 md:w-28 lg:hidden">
                    <ImageSlot src={img(d.image)} alt={d.name} label={d.image} className="transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl md:text-4xl">{d.name}</h3>
                      <span className="font-serif text-2xl text-gold md:text-3xl">${d.price}</span>
                    </div>
                    <p className="mt-2 max-w-md text-[0.92rem] leading-6 text-espresso/70">{d.description}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
