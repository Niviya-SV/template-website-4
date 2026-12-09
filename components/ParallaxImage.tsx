"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ImageSlot from "./ImageSlot";
import { imgLabel } from "@/lib/data";
import { registerGsap, prefersReducedMotion, GSAP_EASE } from "@/lib/animations";

interface Props { src: string; name?: string; alt: string; className?: string; clip?: boolean; parallax?: number; scale?: number; hover?: boolean; sizes?: string }

/** Image with GSAP clip-path reveal, scale settle and scroll parallax. All tweens live in a gsap.context for clean unmount. */
export default function ParallaxImage({ src, name = "", alt, className = "", clip = true, parallax = 8, scale = 1.2, hover = false }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLImageElement>(null);

  useEffect(() => {
    registerGsap();
    if (prefersReducedMotion() || !wrap.current || !inner.current) return;
    const ctx = gsap.context(() => {
      if (clip) gsap.fromTo(wrap.current, { clipPath: "inset(14% 14% 14% 14%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: GSAP_EASE, scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true } });
      gsap.fromTo(inner.current, { scale, yPercent: -parallax }, { scale: 1.08, yPercent: parallax, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, wrap);
    return () => ctx.revert();
  }, [clip, parallax, scale]);

  return (
    <div ref={wrap} className={`group relative overflow-hidden bg-espresso ${className}`}>
      <ImageSlot imgRef={inner} src={src} alt={alt} label={imgLabel(name)} className={`will-change-transform ${hover ? "transition-transform duration-[1400ms] ease-out group-hover:scale-110" : ""}`} />
    </div>
  );
}
