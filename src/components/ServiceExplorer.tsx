import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_ICONS, WhatsAppIcon } from "@/components/ui/icons";
import { waServiceLink } from "@/lib/whatsapp";
import type { Service } from "@/data/services";

/** Explorador de serviços: lista à esquerda, detalhe com fotografia e soluções à direita. */
export function ServiceExplorer({ services }: { services: Service[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const s = services[Math.min(i, services.length - 1)];

  // Avança sozinho a cada 7 s até o visitante interagir.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % services.length), 7000);
    return () => clearInterval(t);
  }, [paused, services.length]);

  const select = (k: number) => { setI(k); setPaused(true); };
  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const k = (i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + services.length) % services.length;
    select(k);
    listRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[k]?.focus();
  };
  if (!s) return null;
  const Icon = SERVICE_ICONS[s.icon];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr]" onMouseEnter={() => setPaused(true)}>
      <div ref={listRef} role="tablist" aria-label="Serviços" aria-orientation="vertical" onKeyDown={onKey}
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {services.map((sv, k) => {
          const I = SERVICE_ICONS[sv.icon];
          const on = k === i;
          return (
            <button key={sv.slug} role="tab" id={`tab-${sv.slug}`} aria-selected={on} aria-controls="painel-servico" tabIndex={on ? 0 : -1} onClick={() => select(k)}
              className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 lg:w-full ${on ? "border-electric/40 bg-white shadow-card" : "border-transparent hover:bg-white/70"}`}>
              <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${on ? "bg-electric text-white shadow-glow" : "bg-navy-950/5 text-navy-900 group-hover:bg-electric/10 group-hover:text-electric"}`}><I className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block font-display text-xs font-bold text-electric">{sv.number}</span>
                <span className={`block whitespace-nowrap font-display text-[15px] font-bold lg:whitespace-normal ${on ? "text-navy-950" : "text-navy-900/75"}`}>{sv.title}</span>
              </span>
              {on && !paused && <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left animate-[progress_7s_linear] bg-electric" />}
            </button>
          );
        })}
      </div>

      <div id="painel-servico" role="tabpanel" aria-labelledby={`tab-${s.slug}`} className="relative overflow-hidden rounded-3xl bg-navy-950 text-white shadow-[0_40px_80px_-40px_rgba(6,21,43,.8)]">
        <div key={s.slug} className="grid animate-fade-up md:grid-cols-2">
          <div className="relative min-h-[240px] overflow-hidden md:min-h-full">
            <img src={s.image} alt={s.image_alt ?? s.title} width={1024} height={768} loading="lazy" className="absolute inset-0 h-full w-full scale-105 object-cover transition-transform duration-[2000ms] ease-out hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-navy-950" />
            <span className="absolute left-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-electric/90 text-white shadow-glow backdrop-blur"><Icon className="h-6 w-6" /></span>
          </div>
          <div className="relative p-7 sm:p-9">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative">
              <p className="font-display text-sm font-bold text-electric-400">Serviço {s.number}</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mist-300">{s.description}</p>
              <ul className="mt-6 grid gap-2.5">
                {s.solutions.slice(0, 6).map((x, k) => (
                  <li key={x} className="flex animate-fade-up items-center gap-2.5 text-sm text-white/90" style={{ animationDelay: `${120 + k * 60}ms` }}>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-electric-400" /> {x}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={`/servicos/${s.slug}`} className="btn-primary py-2.5">Ver detalhes <ArrowRight className="h-4 w-4" /></Link>
                <a href={waServiceLink(s.slug)} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark py-2.5"><WhatsAppIcon className="h-4 w-4" /> Pedir orçamento</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
