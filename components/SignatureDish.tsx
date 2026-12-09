"use client";
import { motion } from "framer-motion";
import { SIGNATURE, img } from "@/lib/data";
import { EASE } from "@/lib/animations";
import ParallaxImage from "./ParallaxImage";
import Reveal from "./Reveal";

export default function SignatureDish() {
  return (
    <section id="signature" className="relative overflow-hidden bg-espresso py-28 text-ivory md:py-0">
      <div className="grid md:min-h-[110vh] md:grid-cols-12">
        <div className="relative order-2 flex flex-col justify-center px-6 pt-16 md:order-1 md:col-span-5 md:px-12 md:py-32 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 1.2, ease: EASE }}>
            <h2 className="display text-[clamp(2.8rem,6vw,5.6rem)]">Crafted<br />With Passion.</h2>
            <h3 className="mt-10 font-serif text-3xl italic text-gold md:text-4xl">{SIGNATURE.name}</h3>
            <p className="mt-5 max-w-md text-[0.95rem] leading-7 text-beige">{SIGNATURE.description}</p>
          </motion.div>

          <ul className="mt-10 max-w-sm">
            {SIGNATURE.ingredients.map((ing, i) => (
              <li key={ing} className="relative border-t border-gold/25 py-3 font-serif text-xl">
                <motion.span aria-hidden className="absolute -top-px left-0 h-px bg-gold" initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.15 }} />
                <Reveal delay={0.2 + i * 0.1} y={12}>{ing}</Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 md:order-2 md:col-span-7">
          <ParallaxImage src={img("signature")} name="signature" alt={SIGNATURE.name} className="h-[70vh] w-full md:h-full" parallax={10} scale={1.25} />
        </div>
      </div>
    </section>
  );
}
