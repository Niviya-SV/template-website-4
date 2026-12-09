"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

let registered = false;
export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/** Shared easing so every animation on the site has the same feel. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const GSAP_EASE = "power3.out";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lenis singleton so navigation links can call scrollTo.
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };
export function scrollToId(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", hash);
}

export const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } },
});
export const stagger = (s = 0.12, d = 0) => ({ hidden: {}, show: { transition: { staggerChildren: s, delayChildren: d } } });
