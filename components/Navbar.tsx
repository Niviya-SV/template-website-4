"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { NAV } from "@/lib/data";
import { EASE, scrollToId } from "@/lib/animations";

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`font-serif text-2xl tracking-[0.12em] ${className}`}>MAISON <span className="text-gold">É</span>LISE</span>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => { e.preventDefault(); setOpen(false); setTimeout(() => scrollToId(href), open ? 350 : 0); };

  return (
    <>
      <motion.header initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${scrolled ? "bg-espresso/95 py-3 shadow-[0_1px_0_rgba(185,154,101,0.25)] backdrop-blur" : "bg-transparent py-6"}`}>
        <div className="container-x grid grid-cols-[1fr_auto] items-center text-ivory lg:grid-cols-[1fr_auto_1fr]">
          <a href="#home" onClick={(e) => go(e, "#home")} aria-label="Maison Élise home"><Logo /></a>
          <nav className="hidden gap-10 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} className="link-underline text-[0.8rem] font-medium uppercase tracking-wider2">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-4">
            <a href="#reservation" onClick={(e) => go(e, "#reservation")} className="btn btn-gold hidden lg:inline-flex">Reserve</a>
            <button className="flex h-12 w-12 items-center justify-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div key="mobile" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-espresso px-8 text-ivory lg:hidden">
            <nav className="flex flex-col gap-5" aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: EASE }}
                  className="font-serif text-5xl">{n.label}</motion.a>
              ))}
            </nav>
            <motion.a href="#reservation" onClick={(e) => go(e, "#reservation")} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="btn btn-gold mt-12 self-start">Reserve a Table</motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
