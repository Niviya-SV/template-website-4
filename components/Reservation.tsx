"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { EASE } from "@/lib/animations";
import Reveal from "./Reveal";

const TIMES = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];
type Form = { guests: string; date: string; time: string; name: string; email: string; notes: string };
const EMPTY: Form = { guests: "2", date: "", time: "", name: "", email: "", notes: "" };

function validate(f: Form, today: string) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (!f.date) e.date = "Choose a date.";
  else if (f.date < today) e.date = "Choose today or a later date.";
  if (!f.time) e.time = "Choose a time.";
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.email.trim()) e.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "Enter a valid email, like name@example.com.";
  return e;
}

const field = "w-full border-0 border-b border-ivory/30 bg-transparent py-3 text-base text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none focus:ring-0 transition-colors";

export default function Reservation() {
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [done, setDone] = useState<Form | null>(null);
  const [today, setToday] = useState("");

  // Computed on the client only, so static HTML never differs from hydrated HTML.
  useEffect(() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); setToday(d.toISOString().slice(0, 10)); }, []);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...f, [k]: e.target.value }; setF(next);
    if (errors[k]) setErrors(validate(next, today));
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(f, today); setErrors(err);
    if (Object.keys(err).length === 0) setDone(f);
    else document.getElementById(`res-${Object.keys(err)[0]}`)?.focus();
  };
  const Err = ({ k }: { k: keyof Form }) => errors[k] ? <p id={`err-${k}`} role="alert" className="mt-2 text-sm text-[#e8a090]">{errors[k]}</p> : null;
  const aria = (k: keyof Form) => ({ id: `res-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `err-${k}` : undefined });
  const lbl = "block text-xs font-medium uppercase tracking-wider2 text-gold";

  return (
    <section id="reservation" className="bg-charcoal py-28 text-ivory md:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal as="h2" className="display text-[clamp(2.8rem,6.5vw,6rem)]">Your Table<br />Awaits.</Reveal>
          <Reveal as="p" delay={0.15} className="mt-8 max-w-sm text-[0.95rem] leading-7 text-beige">Tell us when you would like to join us and we will prepare your table.</Reveal>
          <Reveal delay={0.25} className="mt-8 max-w-sm border-l border-gold/50 pl-4 text-sm leading-6 text-beige/80">This form is a front-end demonstration. Maison Élise is a fictional restaurant, and nothing you enter is stored or sent anywhere.</Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} role="status" className="border border-gold/40 p-8 md:p-12">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold"><Check size={22} /></span>
                <h3 className="mt-6 font-serif text-4xl">Thank you, {done.name.split(" ")[0]}.</h3>
                <p className="mt-4 text-beige">Demo confirmation: a table for {done.guests} {done.guests === "1" ? "guest" : "guests"} on {done.date} at {done.time}. No real booking was made, and no email will be sent to {done.email}.</p>
                <button onClick={() => { setDone(null); setF(EMPTY); setErrors({}); }} className="btn btn-outline mt-8">Make another request</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
                <div><label htmlFor="res-guests" className={lbl}>Guests</label>
                  <select {...aria("guests")} value={f.guests} onChange={set("guests")} className={field}>
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n} className="bg-espresso">{n}</option>)}
                  </select></div>
                <div><label htmlFor="res-date" className={lbl}>Date</label>
                  <input type="date" min={today || undefined} value={f.date} onChange={set("date")} {...aria("date")} className={`${field} [color-scheme:dark]`} /><Err k="date" /></div>
                <div><label htmlFor="res-time" className={lbl}>Time</label>
                  <select {...aria("time")} value={f.time} onChange={set("time")} className={field}>
                    <option value="" className="bg-espresso">Select</option>
                    {TIMES.map((t) => <option key={t} value={t} className="bg-espresso">{t}</option>)}
                  </select><Err k="time" /></div>
                <div className="sm:col-span-3 grid gap-8 sm:grid-cols-2">
                  <div><label htmlFor="res-name" className={lbl}>Full name</label><input type="text" autoComplete="name" placeholder="Your name" value={f.name} onChange={set("name")} {...aria("name")} className={field} /><Err k="name" /></div>
                  <div><label htmlFor="res-email" className={lbl}>Email</label><input type="email" autoComplete="email" placeholder="name@example.com" value={f.email} onChange={set("email")} {...aria("email")} className={field} /><Err k="email" /></div>
                </div>
                <div className="sm:col-span-3"><label htmlFor="res-notes" className={lbl}>Special requests <span className="normal-case tracking-normal text-ivory/40">(optional)</span></label>
                  <textarea rows={3} placeholder="Allergies, celebrations, seating preferences" value={f.notes} onChange={set("notes")} {...aria("notes")} className={field} /></div>
                <div className="sm:col-span-3"><button type="submit" className="btn btn-gold w-full sm:w-auto">Reserve Now</button></div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
