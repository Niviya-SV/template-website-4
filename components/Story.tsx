"use client";
import { motion } from "framer-motion";
import { img } from "@/lib/data";
import { EASE } from "@/lib/animations";
import ParallaxImage from "./ParallaxImage";
import Reveal from "./Reveal";

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream py-28 md:py-44">
      <div className="container-x grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="relative md:col-span-5 md:pt-24">
          <ParallaxImage src={img("story")} name="story" alt="Warm lights over a quiet dining room" className="aspect-[4/5] w-full" />
          <Reveal delay={0.3} className="mt-4 font-serif text-lg italic text-espresso/70 md:absolute md:-right-10 md:bottom-6 md:mt-0 md:-rotate-90 md:origin-bottom-right md:whitespace-nowrap">Est. 1998, a family table</Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <motion.span aria-hidden className="mb-10 block h-px w-40 origin-left bg-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
          <Reveal as="h2" className="display text-[clamp(2.8rem,6.5vw,6rem)]">More Than a Meal.<br />A Memory.</Reveal>
          <Reveal as="p" delay={0.15} className="mt-10 max-w-xl font-serif text-2xl leading-snug text-espresso md:text-[1.7rem]">
            At Maison Élise, every dish begins with a story. Inspired by the traditions of Italy and guided by seasonal ingredients, we create experiences that celebrate the beauty of authentic dining.
          </Reveal>
          <Reveal as="p" delay={0.3} className="mt-8 max-w-md text-[0.95rem] leading-7 text-espresso/75">
            Our kitchen rolls pasta each morning, ages its own cured meats and builds each menu around what the season offers. The dining room is kept intentionally quiet, so the food, the wine and the company can take the lead.
          </Reveal>
          <Reveal delay={0.45} className="mt-12 flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <span className="font-serif text-xl italic">Chef Elisa Marchetti</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
