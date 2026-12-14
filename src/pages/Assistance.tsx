import contract from "@/assets/img/contract-team.webp";
import { ArrowDown, CheckCircle2, ShieldOff, Gauge, CalendarCheck, Headset, Quote } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, CircuitLines } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ContractForm } from "@/components/forms/ContractForm";
import { waServiceLink } from "@/lib/whatsapp";

const SCOPE = [
  "Gestão e manutenção de redes corporativas", "Fornecimento e suporte de material informático", "Manutenção preventiva e corretiva",
  "Sistemas de segurança eletrónica", "Manutenção de câmaras de vigilância", "Manutenção de cercas elétricas",
  "Assistência a portões automatizados", "Diagnóstico e resolução de falhas técnicas", "Resposta técnica rápida", "Acompanhamento contínuo",
];
const BENEFITS = [
  { icon: ShieldOff, title: "Menos interrupções", text: "Reduzimos o risco de falhas inesperadas." },
  { icon: Gauge, title: "Maior controlo", text: "Acompanhamento regular da infraestrutura." },
  { icon: CalendarCheck, title: "Previsibilidade", text: "Planeamento das necessidades de manutenção." },
  { icon: Headset, title: "Suporte contínuo", text: "Acompanhamento técnico de acordo com o contrato." },
];

export default function Assistance() {
  return (
    <>
      <Seo title="Assistência técnica e contratos" description="Contratos de assistência técnica informática e de segurança eletrónica em Angola: manutenção de redes, CCTV, cercas elétricas e portões, com resposta rápida." />
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-electric/25 blur-[130px]" />
        <div className="container relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow animate-fade-up">Assistência técnica e contratos</p>
            <h1 className="mt-4 animate-fade-up font-display text-4xl font-extrabold uppercase leading-[1.04] sm:text-5xl lg:text-[3.4rem]">
              A sua empresa não pode parar. <span className="text-electric-400">Nós cuidamos da tecnologia.</span>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg text-white/85">Contratos de assistência técnica para garantir estabilidade, segurança e continuidade operacional.</p>
            <p className="mt-3 max-w-xl animate-fade-up text-mist-300">Na C.O CONNECT, trabalhamos com contratos de assistência técnica personalizados, pensados para empresas, escritórios, condomínios e negócios que dependem diariamente da tecnologia.</p>
            <div className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row">
              <a href="#proposta" className="btn-primary uppercase">Solicitar proposta de assistência <ArrowDown className="h-4 w-4" /></a>
              <a href={waServiceLink("assistencia")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> WhatsApp</a>
            </div>
          </div>
          <div className="relative animate-fade-up">
            <img src={contract} alt="Técnicos a monitorizar a infraestrutura tecnológica de uma empresa" width={1400} height={906} className="aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover" />
            <CircuitLines className="pointer-events-none absolute -bottom-10 -left-10 w-72 text-electric-500/30" />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="O que assumimos por si" title="Tratamos da tecnologia para se concentrar no seu negócio." />
          <ul className="grid gap-3 sm:grid-cols-2">
            {SCOPE.map((s, i) => (
              <Reveal as="li" key={s} delay={(i % 4) * 50}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-navy-950/10 bg-white p-4 text-[15px] font-medium shadow-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-electric" /> {s}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <div className="bg-grid absolute inset-0" />
        <div className="container relative">
          <SectionHeading dark center eyebrow="Benefícios dos contratos" title="Mais estabilidade, menos surpresas." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="card-dark h-full p-7 transition hover:border-electric-500/50 hover:bg-white/[0.07]">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric text-white shadow-glow"><b.icon className="h-6 w-6" /></span>
                  <p className="mt-5 font-display text-xs font-bold text-electric-400">0{i + 1}</p>
                  <h3 className="mt-1 font-display text-xl font-bold">{b.title}</h3>
                  <p className="mt-2 text-sm text-mist-300">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <blockquote className="mx-auto mt-16 max-w-4xl rounded-3xl border border-electric-500/30 bg-gradient-to-r from-electric/20 to-transparent p-8 text-center sm:p-12">
              <Quote className="mx-auto h-8 w-8 text-electric-400" />
              <p className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl">Contrato não é despesa. É controlo, previsibilidade e menos falhas.</p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section id="proposta" className="scroll-mt-24 bg-mist py-20 sm:py-28">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Proposta para empresas" title="Solicitar proposta de assistência" intro="Preencha o formulário. Analisamos a sua infraestrutura e preparamos uma proposta adequada à sua empresa." />
            <Reveal delay={100}>
              <p className="mt-6 text-sm text-navy-900/60">Após o envio, pode também encaminhar o pedido diretamente para o nosso WhatsApp.</p>
            </Reveal>
          </div>
          <Reveal delay={100}><div className="card p-6 sm:p-8"><ContractForm /></div></Reveal>
        </div>
      </section>
    </>
  );
}
