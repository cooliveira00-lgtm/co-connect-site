import { REAL_PHOTOS } from "@/data/realPhotos";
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
      <PageHero eyebrow="Sobre nós" title="Quem é a C.O CONNECT." intro="Uma empresa de Luanda que instala, vende e faz a manutenção de equipamentos de segurança eletrónica, informática e redes." />
      <section className="py-20 sm:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Quem somos" title="C.O CONNECT – Comércio & Serviços" />
            <Reveal delay={100}>
              <div className="mt-6 space-y-4 leading-relaxed text-navy-900/75">
                <p>A C.O CONNECT – Comércio &amp; Serviços está no Zango 4, Lado B, em Luanda. Trabalhamos com câmaras de vigilância, controlo de acessos, cercas elétricas, portões automáticos, redes, UPS, websites e gestão de tráfego.</p>
                <p>Cada trabalho começa por perceber o que o cliente precisa. Depois vemos o local, enviamos o orçamento, instalamos e ficamos disponíveis para a manutenção. Também vendemos os equipamentos.</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-8 flex gap-4 rounded-2xl bg-navy-950 p-6 text-white">
                <Target className="h-7 w-7 shrink-0 text-electric-400" />
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wide">A nossa missão</h3>
                  <p className="mt-2 text-mist-300">Ajudar empresas e particulares a proteger o que têm e a manter a tecnologia a funcionar.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <img src={REAL_PHOTOS[2].src} alt={REAL_PHOTOS[2].caption} loading="lazy" width={REAL_PHOTOS[2].w} height={REAL_PHOTOS[2].h} className="aspect-[4/4.4] w-full rounded-3xl object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="bg-mist py-20 sm:py-24">
        <div className="container">
          <SectionHeading center eyebrow="O que fazemos" title="Instalação, manutenção e venda de equipamento." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="card h-full p-8 text-center">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-electric/10 text-electric"><p.icon className="h-7 w-7" /></span>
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
