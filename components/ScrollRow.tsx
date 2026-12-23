"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let started = false;
    let peekTimer = 0;
    let backTimer = 0;

    const stop = () => {
      cancelled = true;
    };

    const visible = () => {
      const rect = box.getBoundingClientRect();
      return rect.bottom > 90 && rect.top < window.innerHeight - 40;
    };

    const peek = () => {
      if (cancelled || started) return;
      if (box.scrollWidth <= box.clientWidth + 8) return;
      started = true;
      box.scrollTo({ left: Math.min(96, box.scrollWidth - box.clientWidth), behavior: "smooth" });
      backTimer = window.setTimeout(() => {
        if (!cancelled) box.scrollTo({ left: 0, behavior: "smooth" });
      }, 1100);
    };

    const tryPeek = () => {
      if (cancelled || started || !visible()) return;
      peekTimer = window.setTimeout(peek, 400);
      window.removeEventListener("scroll", tryPeek);
    };

    box.addEventListener("pointerdown", stop, { once: true });
    window.addEventListener("scroll", tryPeek, { passive: true });
    tryPeek();

    return () => {
      cancelled = true;
      window.clearTimeout(peekTimer);
      window.clearTimeout(backTimer);
      window.removeEventListener("scroll", tryPeek);
      box.removeEventListener("pointerdown", stop);
    };
  }, []);

  return (
    <div ref={boxRef} className={`overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}>
      {children}
    </div>
  );
}
