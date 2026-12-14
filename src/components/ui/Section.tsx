import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { NetworkCanvas } from "@/components/fx/NetworkCanvas";

export function SectionHeading({ eyebrow, title, intro, dark, center }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <h2 className={`h-section mt-4 ${dark ? "text-white" : "text-navy-950"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-mist-300" : "text-navy-900/70"}`}>{intro}</p>}
    </Reveal>
  );
}

/** Cabeçalho escuro das páginas interiores. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="bg-grid absolute inset-0" />
      <NetworkCanvas className="opacity-40" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-electric/20 blur-[120px]" />
      <CircuitLines className="pointer-events-none absolute bottom-0 right-0 hidden w-[520px] text-electric-500/25 lg:block" />
      <div className="container relative py-16 sm:py-24">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl animate-fade-up font-display text-4xl font-extrabold uppercase leading-[1.05] [animation-delay:80ms] sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-mist-300 [animation-delay:160ms]">{intro}</p>}
        {children && <div className="mt-8 animate-fade-up [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}

/** Linhas de circuito decorativas (SVG leve). */
export function CircuitLines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 260" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
      <path d="M0 220h120l30-30h110l30 30h230M60 260v-40M200 190v-70h80l25-25h215M280 120V40h90M370 40l30-30h120M150 190l-40-40H40" />
      {[[120, 220], [150, 190], [260, 190], [290, 220], [200, 120], [280, 120], [305, 95], [370, 40], [400, 10], [110, 150], [40, 150]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="currentColor" />
      ))}
    </svg>
  );
}
