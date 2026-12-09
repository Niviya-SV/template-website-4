"use client";
import { motion } from "framer-motion";
import { EASE } from "@/lib/animations";

/** Scroll-triggered fade/slide used for paragraphs and small blocks. */
export default function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "p" | "h2" | "h3" | "li" | "blockquote" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </M>
  );
}
