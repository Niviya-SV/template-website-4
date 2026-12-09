"use client";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { CONTACT } from "@/lib/data";
import Reveal from "./Reveal";

export const SocialIcon = ({ name }: { name: string }) => name === "Instagram" ? <Instagram size={18} /> : name === "Facebook" ? <Facebook size={18} /> : <Twitter size={18} />;

export default function Contact() {
  return (
    <section id="contact" className="bg-cream py-28 md:py-40">
      <div className="container-x">
        <Reveal as="h2" className="display text-[clamp(2.8rem,7vw,6.5rem)]">Find Us.</Reveal>
        <div className="mt-16 grid gap-14 border-t border-espresso/20 pt-12 md:grid-cols-3 md:gap-8">
          <Reveal>
            <h3 className="font-serif text-2xl text-gold">Address</h3>
            <address className="mt-4 not-italic leading-7">{CONTACT.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-6 text-sm text-espresso/60">Sample address for a fictional restaurant.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-serif text-2xl text-gold">Hours</h3>
            <dl className="mt-4 space-y-2 text-sm">
              {CONTACT.hours.map((h) => <div key={h.days} className="flex justify-between gap-4 border-b border-espresso/10 pb-2"><dt>{h.days}</dt><dd className="text-espresso/70">{h.time}</dd></div>)}
            </dl>
          </Reveal>
          <Reveal delay={0.2}>
            <h3 className="font-serif text-2xl text-gold">Say hello</h3>
            <p className="mt-4 space-y-1 leading-7"><a className="link-underline break-all" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a className="link-underline" href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}>{CONTACT.phone}</a></p>
            <div className="mt-6 flex gap-3">
              {CONTACT.social.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="flex h-11 w-11 items-center justify-center border border-espresso/25 transition-colors duration-500 hover:border-gold hover:bg-gold"><SocialIcon name={s.name} /></a>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
