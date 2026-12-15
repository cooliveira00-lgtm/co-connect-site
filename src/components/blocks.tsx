import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, Cpu, Gauge, Headset, Settings2, ShieldCheck, Sparkles, Users, Wrench, HeartHandshake, Rocket, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/fx/effects";
import { SectionHeading, CircuitLines } from "@/components/ui/Section";
import { SERVICE_ICONS, WhatsAppIcon } from "@/components/ui/icons";
import type { Service } from "@/data/services";
import { waLink, waServiceLink } from "@/lib/whatsapp";

export const TRUST_ITEMS = [
  { icon: Rocket, label: "Tecnologia avançada" },
  { icon: BadgeCheck, label: "Garantia de qualidade" },
  { icon: Zap, label: "Serviço rápido e confiável" },
  { icon: Headset, label: "Suporte técnico especializado" },
];

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = SERVICE_ICONS[service.icon];
  return (
    <Reveal delay={(index % 3) * 80} variant="3d" className="h-full">
      <TiltCard className="rounded-2xl">
      <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:shadow-[0_24px_48px_-20px_rgba(6,21,43,.35)]">
        <Link to={`/servicos/${service.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-navy-900" tabIndex={-1} aria-hidden="true">
          <img src={service.image} alt="" loading="lazy" decoding="async" width={1024} height={768} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-lg bg-navy-950/70 px-2.5 py-1 font-display text-xs font-bold text-white backdrop-blur">{service.number}</span>
          <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric text-white shadow-glow"><Icon className="h-5 w-5" /></span>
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
      </TiltCard>
    </Reveal>
  );
}

const WHY = [
  { icon: Settings2, title: "Soluções personalizadas", text: "Cada proposta é desenhada para as necessidades reais do cliente." },
  { icon: Users, title: "Atendimento profissional", text: "Comunicação clara, do primeiro contacto à entrega." },
  { icon: Cpu, title: "Equipamentos tecnológicos", text: "Equipamentos adequados a cada tipo de instalação." },
  { icon: Wrench, title: "Qualidade na instalação", text: "Instalações organizadas, seguras e bem documentadas." },
  { icon: Headset, title: "Suporte técnico", text: "Apoio técnico quando precisa, presencial ou remoto." },
  { icon: Gauge, title: "Acompanhamento contínuo", text: "Manutenção e acompanhamento depois da instalação." },
  { icon: HeartHandshake, title: "Compromisso com o cliente", text: "Trabalhamos para a sua satisfação e tranquilidade." },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="Porquê escolher a C.O CONNECT?" title={<>Mais do que serviços. <span className="text-electric">Somos o seu parceiro tecnológico.</span></>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 4) * 70} variant="3d" className={i === 6 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <TiltCard className="rounded-2xl"><div className="card group h-full p-6 transition hover:border-electric/30">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-electric-400 transition group-hover:bg-electric group-hover:text-white"><w.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{w.text}</p>
              </div></TiltCard>
            </Reveal>
          ))}
          <Reveal delay={210} className="sm:col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-electric to-navy-800 p-6 text-white shadow-glow">
              <Sparkles className="h-7 w-7" />
              <div>
                <p className="mt-6 font-display text-lg font-bold">Pronto para dar o próximo passo?</p>
                <Link to="/contactos#orcamento" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Pedir orçamento <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Faixa de chamada para ação, usada no fim das páginas. */
export function CtaBand({ title = "Vamos encontrar a solução certa para si?", text = "Explique-nos as suas necessidades. A nossa equipa entrará em contacto para apresentar uma solução adequada.", whatsappKey }: { title?: string; text?: string; whatsappKey?: string }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container">
        <Reveal>
          <div className="border-glow relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-white sm:px-12 sm:py-14">
            <div className="bg-grid absolute inset-0" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/30 blur-3xl" />
            <CircuitLines className="pointer-events-none absolute -bottom-6 right-0 hidden w-[420px] text-electric-500/20 md:block" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl">{title}</h2>
                <p className="mt-3 text-mist-300">{text}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/contactos#orcamento" className="btn-primary">Solicitar orçamento <ArrowRight className="h-4 w-4" /></Link>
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
