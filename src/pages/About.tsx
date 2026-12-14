import { cctvEscritorio } from "@/data/realPhotos";
import { Target, Eye } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHero, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand, WhyUs } from "@/components/blocks";
import { PILLARS } from "./Home";

export default function About() {
  return (
    <>
      <Seo title="Sobre nós" description="Conheça a C.O CONNECT – Comércio & Serviços: soluções tecnológicas, informática, redes e segurança eletrónica em Angola." />
      <PageHero eyebrow="Sobre nós" title={<>A tecnologia certa para proteger e impulsionar o seu negócio.</>} intro="Somos uma empresa angolana dedicada a soluções de informática, infraestrutura de redes e segurança eletrónica." />
      <section className="py-20 sm:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Quem somos" title="C.O CONNECT – Comércio & Serviços" />
            <Reveal delay={100}>
              <div className="mt-6 space-y-4 leading-relaxed text-navy-900/75">
                <p>A C.O CONNECT – Comércio &amp; Serviços é uma empresa dedicada ao fornecimento de soluções tecnológicas, informática, infraestrutura de redes e segurança eletrónica.</p>
                <p>Trabalhamos para oferecer soluções eficientes, adaptadas às necessidades de cada cliente, combinando equipamentos de qualidade, conhecimento técnico e acompanhamento profissional.</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-8 flex gap-4 rounded-2xl bg-navy-950 p-6 text-white">
                <Target className="h-7 w-7 shrink-0 text-electric-400" />
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wide">A nossa missão</h3>
                  <p className="mt-2 text-mist-300">Ajudar empresas e particulares a melhorar a segurança, eficiência e continuidade das suas operações através da tecnologia.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <img src={cctvEscritorio} alt="Técnico da C.O CONNECT a configurar um sistema de videovigilância num escritório" loading="lazy" width={825} height={1100} className="aspect-[4/4.4] w-full rounded-3xl object-cover object-[center_35%] shadow-card" />
          </Reveal>
        </div>
      </section>
      <section className="bg-mist py-20 sm:py-24">
        <div className="container">
          <SectionHeading center eyebrow="Os nossos pilares" title="Segurança, tecnologia e confiança." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="card h-full p-8 text-center">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-electric text-white shadow-glow"><p.icon className="h-7 w-7" /></span>
                  <h3 className="mt-5 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-navy-900/70">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-3 text-center text-sm text-navy-900/60">
              <Eye className="mt-0.5 h-4 w-4 shrink-0" /> Servimos empresas, escritórios, condomínios, instituições e clientes particulares em Angola.
            </p>
          </Reveal>
        </div>
      </section>
      <WhyUs />
      <CtaBand />
    </>
  );
}
