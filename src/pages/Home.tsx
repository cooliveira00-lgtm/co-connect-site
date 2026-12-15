import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, Phone, Wrench, Settings2, Package } from "lucide-react";
import heroBanner from "@/assets/img/hero-banner.webp";
import sobreFoto from "@/assets/img/sobre-equipamentos.webp";
import { REAL_PHOTOS, cctvEscritorio } from "@/data/realPhotos";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/icons";
import { WhyUs } from "@/components/blocks";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { useServices } from "@/lib/useServices";
import { waLink, waServiceLink } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";

/** O que a empresa faz, em três frentes (usado também na página Sobre). */
export const PILLARS = [
  { icon: Wrench, title: "Instalação", text: "Montamos e configuramos câmaras, controlo de acessos, cercas elétricas, portões automáticos, redes e UPS." },
  { icon: Settings2, title: "Manutenção", text: "Revemos, reparamos e atualizamos sistemas que já estão instalados, também com contrato de assistência." },
  { icon: Package, title: "Venda de equipamento", text: "Fornecemos o equipamento, para instalarmos nós ou para quem já tem técnico." },
];

const HERO_FACTS = [
  "Instalação, configuração e manutenção",
  "Venda de equipamento",
  "Contratos de assistência para empresas",
  `WhatsApp ${SITE.whatsappDisplay}`,
];

export default function Home() {
  const { services } = useServices();
  return (
    <>
      <Seo
        title="C.O CONNECT – Segurança eletrónica, informática e redes em Angola"
        description="Empresa de segurança eletrónica em Angola: instalação de câmaras de vigilância em Luanda, cercas elétricas, portões automáticos, redes empresariais, UPS, websites e assistência técnica."
      />

      {/* TOPO */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="container relative grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-24 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 text-sm text-mist-300">
              <MapPin className="h-4 w-4 text-electric-400" /> Zango 4, Lado B · Luanda
            </p>
            <h1 className="mt-5 font-display text-[2.4rem] font-extrabold uppercase leading-[1.04] sm:text-6xl lg:text-[3.9rem]">
              Tecnologia que protege <span className="text-electric-400">o que mais importa.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Instalamos câmaras de vigilância, controlo de acessos, cercas elétricas, portões automáticos, redes e UPS em casas, lojas e empresas, e tratamos da manutenção depois.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-6 py-3.5"><WhatsAppIcon /> Pedir orçamento no WhatsApp</a>
              <Link to="/servicos" className="btn-ghost-dark px-6 py-3.5">Ver serviços</Link>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-3 text-sm text-white/80 sm:max-w-lg sm:grid-cols-2">
              {HERO_FACTS.map((t) => (
                <li key={t} className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 shrink-0 text-electric-400" /> {t}</li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src={heroBanner}
              alt="Técnico a instalar equipamentos de segurança eletrónica, controlo de acessos, rede e UPS"
              width={600} height={486} fetchPriority="high"
              className="aspect-[600/486] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* QUEM SOMOS */}
      <section className="py-20 sm:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl border border-navy-950/[0.06] bg-mist">
              <img src={sobreFoto} alt="Técnico da C.O CONNECT com um gravador de vídeo e uma UPS, junto aos monitores de videovigilância" width={720} height={960} loading="lazy" className="aspect-[4/4.2] w-full object-cover object-[50%_35%]" />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="Quem somos" title="Uma empresa de Luanda que instala e cuida da tecnologia do seu espaço." />
            <Reveal delay={80}>
              <p className="mt-6 leading-relaxed text-navy-900/75">
                A C.O CONNECT – Comércio &amp; Serviços trabalha com segurança eletrónica, informática e redes.
                Vemos o local, propomos a solução, instalamos e ficamos disponíveis para a manutenção. Também vendemos os equipamentos.
              </p>
            </Reveal>
            <div className="mt-8 space-y-4">
              {PILLARS.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-display font-bold">{p.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-navy-900/70">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/sobre" className="btn-outline mt-8">Mais sobre a empresa <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="bg-mist py-20 sm:py-28" id="servicos">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Serviços" title="O que fazemos." intro="Escolha um serviço para ver o que inclui. Para um orçamento, fale connosco pelo WhatsApp." />
            <Link to="/servicos" className="btn-outline shrink-0">Todos os serviços <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12"><ServiceExplorer services={services} /></div>
        </div>
      </section>

      {/* CONTRATOS */}
      <ContractHighlight image={cctvEscritorio} />

      {/* TRABALHOS (fotografias reais) */}
      <section className="py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Trabalhos" title="Fotografias do nosso trabalho." intro="Instalações feitas pela equipa C.O CONNECT." />
            <Link to="/projetos" className="btn-outline shrink-0">Ver projetos <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {REAL_PHOTOS.slice(0, 4).map((p) => (
              <figure key={p.caption}>
                <img src={p.src} alt={p.caption} loading="lazy" width={p.w} height={p.h} className="aspect-[3/4] w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-xs text-navy-900/70 sm:text-sm">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      <WhyUs />

      {/* ORÇAMENTO */}
      <section id="orcamento" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Orçamento" title="Peça um orçamento." intro="Diga-nos o que precisa e onde. Respondemos pelo contacto que indicar." />
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-electric" />{SITE.location}</li>
              <li className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-electric" /><a href={`tel:+${SITE.whatsappNumber}`} className="hover:text-electric">{SITE.whatsappDisplay}</a></li>
            </ul>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8"><WhatsAppIcon /> Prefere falar pelo WhatsApp?</a>
          </div>
          <div className="card p-6 sm:p-8"><QuoteForm /></div>
        </div>
      </section>
    </>
  );
}

export function ContractHighlight({ image }: { image: string }) {
  return (
    <section className="bg-navy-900 py-20 text-white sm:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading dark eyebrow="Contratos de assistência técnica" title="Assistência técnica para empresas." intro="Em vez de chamar um técnico só quando algo avaria, a empresa tem um contrato com manutenção regular das redes, dos computadores e dos sistemas de segurança." />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Gestão e manutenção de redes", "Manutenção preventiva e corretiva", "Sistemas de segurança eletrónica", "Apoio técnico quando precisa"].map((x) => (
              <li key={x} className="flex items-center gap-2.5 text-sm text-white/85"><CheckCircle2 className="h-5 w-5 shrink-0 text-electric-400" />{x}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/assistencia-tecnica#proposta" className="btn-primary">Pedir proposta de assistência <ArrowRight className="h-4 w-4" /></Link>
            <a href={waServiceLink("assistencia")} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark"><WhatsAppIcon /> Falar no WhatsApp</a>
          </div>
        </div>
        <Reveal>
          <img src={image} alt="Configuração de sistema CCTV num escritório, feita pela equipa C.O CONNECT" loading="lazy" width={825} height={1100} className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </Reveal>
      </div>
    </section>
  );
}
