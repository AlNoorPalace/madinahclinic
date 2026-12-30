"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// One shared observer for every reveal on the page (cheaper while scrolling than one each).
let io: IntersectionObserver | null = null;
function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) { e.target.classList.add("in"); io!.unobserve(e.target); }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" }
    );
  }
  return io;
}

// One calm reveal: opacity + translate only. Delay is capped so nothing ever feels stuck.
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = observer();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  const style = { "--d": `${Math.min(delay, 200)}ms` } as CSSProperties;
  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}
