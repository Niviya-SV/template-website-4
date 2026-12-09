"use client";
import { useEffect, useRef, useState, type MutableRefObject, type Ref } from "react";

interface Props { src: string; alt: string; label: string; className?: string; imgRef?: Ref<HTMLImageElement>; eager?: boolean }

/**
 * Shows the image at `src`. If the file has not been added yet, a labelled empty slot is shown instead,
 * so the layout stays intact. The parent element must be positioned (relative/absolute) and sized.
 */
export default function ImageSlot({ src, alt, label, className = "", imgRef, eager = false }: Props) {
  const local = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = local.current;
    // Covers an error that fired before React hydrated.
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  const setRefs = (el: HTMLImageElement | null) => {
    local.current = el;
    if (typeof imgRef === "function") imgRef(el);
    else if (imgRef) (imgRef as MutableRefObject<HTMLImageElement | null>).current = el;
  };

  return (
    <>
      <div aria-hidden className="absolute inset-0 flex items-center justify-center border border-dashed border-gold/40 bg-gold/5 p-4 text-center font-sans text-xs leading-5 text-gold/80">
        Image slot<br />{label}
      </div>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={setRefs} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className={`relative h-full w-full object-cover ${className}`} />
      )}
    </>
  );
}
