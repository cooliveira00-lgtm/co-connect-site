import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Animação suave de entrada ao fazer scroll (respeita "reduzir movimento"). */
export type RevealVariant = "up" | "left" | "right" | "zoom" | "3d";

export function Reveal({ children, as: Tag = "div", delay = 0, className = "", variant = "up" }: { children: ReactNode; as?: ElementType; delay?: number; className?: string; variant?: RevealVariant }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal reveal-${variant} ${visible ? "is-visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
