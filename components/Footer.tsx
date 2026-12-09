"use client";
import { motion } from "framer-motion";
import { CONTACT, NAV } from "@/lib/data";
import { EASE, scrollToId } from "@/lib/animations";
import { Logo } from "./Navbar";
import { SocialIcon } from "./Contact";

export default function Footer() {
  return (
    <motion.footer initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5%" }} transition={{ duration: 1.1, ease: EASE }} className="bg-espresso pt-20 text-cream">
      <div className="container-x grid gap-12 pb-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-3xl" />
          <p className="mt-6 max-w-sm text-sm leading-7 text-beige/80">A fictional Italian fine-dining house built around seasonal ingredients, hand-rolled pasta and unhurried evenings.</p>
        </div>
        <nav className="md:col-span-2" aria-label="Footer">
          <h4 className="mb-4 font-serif text-xl text-gold">Explore</h4>
          <ul className="space-y-2 text-sm">{NAV.map((n) => <li key={n.href}><a href={n.href} onClick={(e) => { e.preventDefault(); scrollToId(n.href); }} className="link-underline">{n.label}</a></li>)}</ul>
        </nav>
        <div className="md:col-span-3">
          <h4 className="mb-4 font-serif text-xl text-gold">Visit</h4>
          <p className="text-sm leading-7 text-beige/80">{CONTACT.address.join(", ")}<br />{CONTACT.phone}<br />{CONTACT.email}</p>
        </div>
        <div className="md:col-span-2">
          <h4 className="mb-4 font-serif text-xl text-gold">Hours</h4>
          <ul className="space-y-1 text-sm text-beige/80">{CONTACT.hours.map((h) => <li key={h.days}>{h.days}<br /><span className="text-beige/55">{h.time}</span></li>)}</ul>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 text-xs text-beige/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 Maison Élise. A fictional restaurant created for demonstration.</p>
          <div className="flex gap-1">{CONTACT.social.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="flex h-11 w-11 items-center justify-center transition-colors hover:text-gold"><SocialIcon name={s.name} /></a>)}</div>
        </div>
      </div>
    </motion.footer>
  );
}
