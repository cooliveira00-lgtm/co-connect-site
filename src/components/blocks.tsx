import { Link } from "react-router-dom";
import { ArrowRight, Cpu, FileText, Headset, HeartHandshake, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { SERVICE_ICONS, WhatsAppIcon } from "@/components/ui/icons";
import type { Service } from "@/data/services";
import { waLink, waServiceLink } from "@/lib/whatsapp";


export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = SERVICE_ICONS[service.icon];
  return (
    <Reveal delay={(index % 3) * 60} className="h-full">
      <article className="card group flex h-full flex-col overflow-hidden transition hover:border-electric/30">
        <Link to={`/servicos/${service.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-navy-900" tabIndex={-1} aria-hidden="true">
          <img src={service.image} alt="" loading="lazy" decoding="async" width={1024} height={768} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-lg bg-navy-950/70 px-2.5 py-1 font-display text-xs font-bold text-white backdrop-blur">{service.number}</span>
          <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric text-white"><Icon className="h-5 w-5" /></span>
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold">
            <Link to={`/servicos/${service.slug}`} className="hover:text-electric">{service.title}</Link>
          </h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy-900/70">{service.short}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link to={`/servicos/${service.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:gap-2.5 transition-all">
              Ver detalhes <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={waServiceLink(service.slug)} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-navy-950/10 px-3 py-2 text-xs font-semibold text-navy-900 transition hover:border-[#1FAF54] hover:text-[#1A9A4A]">
              <WhatsAppIcon className="h-4 w-4" /> Pedir orçamento
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

const WHY = [
  { icon: FileText, title: "Orçamento antes de começar", text: "Vemos o que precisa e enviamos a proposta com o equipamento e o trabalho a fazer." },
  { icon: Wrench, title: "Instalação arrumada", text: "Cabos organizados e equipamento bem fixado, para durar e ser fácil de manter." },
  { icon: Headset, title: "Apoio depois da instalação", text: "Manutenção e apoio técnico, no local ou à distância." },
  { icon: MessageCircle, title: "Contacto direto", text: "Fala connosco pelo WhatsApp, sem centrais de atendimento." },
];

export function WhyUs() {
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="container">
        <SectionHeading eyebrow="Porquê a C.O CONNECT" title="O que pode esperar de nós." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 4) * 60}>
              <div className="card h-full p-6">
                <w.icon className="h-6 w-6 text-electric" />
                <h3 className="mt-4 font-display text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Faixa de chamada para ação, usada no fim das páginas. */
export function CtaBand({ title = "Precisa de um orçamento?", text = "Diga-nos o que precisa. Respondemos pelo WhatsApp ou pelo contacto que deixar no formulário.", whatsappKey }: { title?: string; text?: string; whatsappKey?: string }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-white sm:px-12 sm:py-14">
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl">{title}</h2>
                <p className="mt-3 text-mist-300">{text}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/contactos#orcamento" className="btn-primary">Pedir orçamento <ArrowRight className="h-4 w-4" /></Link>
                <a href={whatsappKey ? waServiceLink(whatsappKey) : waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> WhatsApp</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PillarIcon({ kind }: { kind: "seg" | "tec" | "conf" }) {
  const I = kind === "seg" ? ShieldCheck : kind === "tec" ? Cpu : HeartHandshake;
  return <I className="h-6 w-6" />;
}
