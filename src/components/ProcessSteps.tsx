import { useEffect, useRef, useState } from "react";
import { MessageSquareText, ScanSearch, FileText, Wrench, LifeBuoy } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";

const STEPS = [
  { icon: MessageSquareText, title: "Contacto", text: "Fala connosco pelo WhatsApp ou pelo formulário e explica o que precisa." },
  { icon: ScanSearch, title: "Diagnóstico", text: "Avaliamos o local, a infraestrutura existente e as suas necessidades." },
  { icon: FileText, title: "Proposta", text: "Apresentamos a solução adequada, com equipamentos e prazos claros." },
  { icon: Wrench, title: "Instalação", text: "A nossa equipa instala e configura tudo com qualidade e organização." },
  { icon: LifeBuoy, title: "Acompanhamento", text: "Damos suporte técnico e manutenção depois da instalação." },
];

/** Linha do tempo do método de trabalho: acende passo a passo ao fazer scroll; cada passo é clicável. */
export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { if (seen) setActive(STEPS.length - 1); return; }
    let k = 0;
    const t = setInterval(() => { k += 1; setActive(k); if (k >= STEPS.length - 1) clearInterval(t); }, 450);
    return () => clearInterval(t);
  }, [seen]);

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="container">
        <SectionHeading center eyebrow="Como trabalhamos" title="Do primeiro contacto ao suporte contínuo." />
        <div ref={ref} className="relative mt-14">
          <div className="absolute left-[27px] top-0 h-full w-0.5 bg-navy-950/10 lg:left-0 lg:top-[27px] lg:h-0.5 lg:w-full" />
          <div className="absolute left-0 top-[27px] hidden h-0.5 bg-gradient-to-r from-electric to-electric-400 transition-all duration-500 lg:block" style={{ width: `${(active / (STEPS.length - 1)) * 100}%` }} />
          <div className="absolute left-[27px] top-0 w-0.5 bg-gradient-to-b from-electric to-electric-400 transition-all duration-500 lg:hidden" style={{ height: `${(active / (STEPS.length - 1)) * 100}%` }} />
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((s, k) => {
              const on = k <= active;
              return (
                <li key={s.title}>
                  <button type="button" onClick={() => setActive(k)} className="group flex w-full gap-5 text-left lg:flex-col lg:gap-0" aria-current={k === active ? "step" : undefined}>
                    <span className={`relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 transition-all duration-500 ${on ? "border-electric bg-electric text-white shadow-glow" : "border-navy-950/10 bg-white text-navy-900/40 group-hover:border-electric/40"}`}>
                      <s.icon className="h-6 w-6" />
                      {k === active && <span className="absolute inset-0 animate-ping rounded-2xl border-2 border-electric/40 [animation-duration:2s]" />}
                    </span>
                    <span className="lg:mt-6">
                      <span className="block font-display text-xs font-bold text-electric">Passo {k + 1}</span>
                      <span className={`mt-1 block font-display text-lg font-bold transition-colors ${on ? "text-navy-950" : "text-navy-900/50"}`}>{s.title}</span>
                      <span className={`mt-1.5 block text-sm leading-relaxed transition-colors ${on ? "text-navy-900/70" : "text-navy-900/40"}`}>{s.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
