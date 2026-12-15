import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Cpu, HeartHandshake, Activity, CheckCircle2, MapPin, Phone, Headset } from "lucide-react";
import hero from "@/assets/img/hero-technician.webp";
import heroBanner from "@/assets/img/hero-banner.webp";
import sobreFoto from "@/assets/img/sobre-equipamentos.webp";
import { REAL_PHOTOS } from "@/data/realPhotos";
import contract from "@/assets/img/contract-team.webp";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, CircuitLines } from "@/components/ui/Section";
import { SERVICE_ICONS, WhatsAppIcon } from "@/components/ui/icons";
import { TRUST_ITEMS, WhyUs } from "@/components/blocks";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { ProcessSteps } from "@/components/ProcessSteps";
import { NetworkCanvas } from "@/components/fx/NetworkCanvas";
import { Hero3D } from "@/components/three/Hero3D";
import { CountUp, Marquee, TiltCard, spotlightMove } from "@/components/fx/effects";
import { useCategories, usePublicProducts } from "@/lib/usePublicData";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { useServices } from "@/lib/useServices";
import { waLink, waServiceLink } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";

export const PILLARS = [
  { icon: ShieldCheck, title: "Segurança", text: "Protegemos pessoas, instalações e património." },
  { icon: Cpu, title: "Tecnologia", text: "Implementamos soluções modernas e eficientes." },
  { icon: HeartHandshake, title: "Confiança", text: "Oferecemos acompanhamento técnico e suporte contínuo." },
];

export default function Home() {
  const { services } = useServices();
  return (
    <>
      <Seo
        title="C.O CONNECT – Segurança eletrónica, informática e redes em Angola"
        description="Empresa de segurança eletrónica em Angola: instalação de câmaras de vigilância em Luanda, cercas elétricas, portões automáticos, redes empresariais, UPS, websites e assistência técnica."
      />

      {/* HERO */}
      <section className="spotlight-hero relative overflow-hidden bg-navy-950 text-white" onPointerMove={spotlightMove}>
        <div className="bg-grid absolute inset-0" />
        <NetworkCanvas className="opacity-70" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--mx,70%)_var(--my,30%),rgba(22,143,229,.18),transparent_60%)]" />
        <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-electric/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-20 -top-40 h-[36rem] w-[36rem] rounded-full bg-electric-500/15 blur-[140px]" />
        <div className="container relative grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20">
          <div>
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-mist-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" /> Luanda, Angola · Informática e segurança eletrónica
            </p>
            <h1 className="mt-6 animate-fade-up font-display text-[2.6rem] font-extrabold uppercase leading-[1.02] [animation-delay:80ms] sm:text-6xl lg:text-[4.1rem]">
              Tecnologia que protege <span className="text-shine">o que mais importa.</span>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-white/85 [animation-delay:160ms]">
              Soluções profissionais em informática, infraestrutura tecnológica e segurança eletrónica para empresas e particulares em Angola.
            </p>
            <p className="mt-3 max-w-xl animate-fade-up text-[15px] leading-relaxed text-mist-300 [animation-delay:200ms]">
              Ligamos tecnologia, segurança e confiança para garantir que o seu negócio funcione com estabilidade e tranquilidade.
            </p>
            <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:260ms] sm:flex-row">
              <Link to="/contactos#orcamento" className="btn-primary group px-6 py-3.5">Solicitar orçamento <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <Link to="/servicos" className="btn-ghost-dark glass px-6 py-3.5">Conhecer os nossos serviços</Link>
            </div>
            <ul className="mt-10 grid animate-fade-up grid-cols-2 gap-x-6 gap-y-4 [animation-delay:320ms] sm:max-w-lg">
              {TRUST_ITEMS.map((t) => (
                <li key={t.label} className="flex items-center gap-2.5 text-sm text-white/85">
                  <t.icon className="h-5 w-5 shrink-0 text-electric-400" /> {t.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative animate-fade-up [animation-delay:200ms]">
            <div className="relative mx-auto max-w-[560px]">
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-electric/25 blur-[90px]" />
              <TiltCard max={4} className="rounded-[32px]">
                <div className="border-glow relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_80px_-30px_rgba(8,120,209,.55)]">
                  <img
                    src={heroBanner}
                    alt="Ilustração: técnico a instalar equipamentos de segurança eletrónica, controlo de acessos, rede e UPS"
                    width={600} height={486} fetchPriority="high" draggable={false}
                    className="aspect-[600/486] w-full select-none object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/45 via-transparent to-transparent" />
                </div>
              </TiltCard>
              <div className="glass absolute -left-2 -bottom-8 z-10 sm:-left-8 sm:bottom-[10%] flex animate-float items-center gap-3 rounded-2xl bg-navy-950/75 px-4 py-3 sm:-left-8">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric text-white"><ShieldCheck className="h-5 w-5" /></span>
                <span><span className="block text-sm font-semibold">Segurança eletrónica</span><span className="text-xs text-mist-300">CCTV · Acessos · Perimetral</span></span>
              </div>
              <div className="glass absolute -left-8 top-[8%] z-10 hidden animate-float items-center gap-3 rounded-2xl bg-navy-950/75 px-4 py-3 [animation-delay:-3s] sm:flex">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1FAF54] text-white"><Headset className="h-5 w-5" /></span>
                <span><span className="block text-sm font-semibold">Suporte técnico</span><span className="text-xs text-mist-300">Contratos de assistência</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa de serviços */}
        <div className="relative border-t border-white/10 bg-navy-900/60">
          <Marquee className="py-5">
            {services.map((sv) => {
              const Icon = SERVICE_ICONS[sv.icon];
              return (
                <Link key={sv.slug} to={`/servicos/${sv.slug}`} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-mist-300 transition hover:text-white">
                  <Icon className="h-4 w-4 text-electric-500" /> {sv.title}
                </Link>
              );
            })}
          </Marquee>
        </div>
      </section>

      <SiteNumbers services={services.length} />

      {/* SOLUÇÕES EM 3D */}
      <section className="relative overflow-hidden bg-navy-950 pb-20 pt-6 text-white sm:pb-28">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="container relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading dark eyebrow="Explore em 3D" title={<>Tudo o que protege o seu espaço, <span className="text-electric-400">ligado.</span></>} intro="Rode a cena e toque num equipamento para conhecer o serviço: câmaras de vigilância, controlo de acessos, segurança perimetral e redes." />
            <Reveal delay={120}><Link to="/servicos" className="btn-ghost-dark glass mt-2">Ver todos os serviços <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <div className="relative min-h-[320px]">
            <Hero3D fallback={<div className="relative">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[40px] bg-[conic-gradient(from_180deg,rgba(22,143,229,.0),rgba(22,143,229,.35),rgba(22,143,229,.0))] opacity-70 blur-2xl" />
            <TiltCard max={5} className="rounded-[28px]">
            <div className="border-glow relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_80px_-30px_rgba(8,120,209,.55)]">
              <img src={hero} alt="Técnico da C.O CONNECT a instalar uma câmara de vigilância numa fachada comercial em Luanda" width={1400} height={1050} fetchPriority="high" className="aspect-[4/3.4] w-full object-cover sm:aspect-[4/3]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/60 via-transparent to-transparent" />
            </div>
            </TiltCard>
            <div className="glass absolute -left-3 bottom-6 z-10 flex animate-float items-center gap-3 rounded-2xl bg-navy-950/70 px-4 py-3 sm:-left-8">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric text-white"><ShieldCheck className="h-5 w-5" /></span>
              <span><span className="block text-sm font-semibold">Segurança eletrónica</span><span className="text-xs text-mist-300">CCTV · Acessos · Perimetral</span></span>
            </div>
            <div className="glass absolute -right-2 -top-5 z-10 hidden animate-float items-center gap-3 rounded-2xl bg-navy-950/70 px-4 py-3 [animation-delay:-3s] sm:flex">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1FAF54] text-white"><Headset className="h-5 w-5" /></span>
              <span><span className="block text-sm font-semibold">Suporte técnico</span><span className="text-xs text-mist-300">Contratos de assistência</span></span>
            </div>
            </div>} />
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="py-20 sm:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left" className="relative order-2 lg:order-1">
            <TiltCard max={4} className="rounded-3xl">
              <div className="overflow-hidden rounded-3xl border border-navy-950/[0.06] bg-mist shadow-[0_30px_60px_-30px_rgba(6,21,43,.45)]">
                <img src={sobreFoto} alt="Técnico da C.O CONNECT com um gravador de vídeo e uma UPS, junto aos monitores de videovigilância" width={720} height={960} loading="lazy" className="aspect-[4/4.2] w-full object-cover object-[50%_35%] transition duration-700 hover:scale-[1.03]" />
              </div>
            </TiltCard>
            <div className="absolute -bottom-6 right-6 hidden rounded-2xl bg-navy-950 p-5 text-white shadow-glow sm:block">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-electric-400">A nossa missão</p>
              <p className="mt-1 max-w-[16rem] text-sm text-mist-300">Melhorar a segurança, eficiência e continuidade das operações através da tecnologia.</p>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="Sobre a C.O CONNECT" title={<>A tecnologia certa para <span className="text-electric">proteger e impulsionar</span> o seu negócio.</>} />
            <Reveal delay={100}>
              <p className="mt-6 leading-relaxed text-navy-900/75">
                A C.O CONNECT – Comércio &amp; Serviços é uma empresa dedicada ao fornecimento de soluções tecnológicas, informática, infraestrutura de redes e segurança eletrónica.
                Combinamos equipamentos de qualidade, conhecimento técnico e acompanhamento profissional.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={150 + i * 70}>
                  <div className="h-full rounded-2xl border border-navy-950/10 p-5">
                    <p.icon className="h-6 w-6 text-electric" />
                    <h3 className="mt-3 font-display font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm text-navy-900/65">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={300}><Link to="/sobre" className="btn-outline mt-8">Conhecer a empresa <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="bg-mist py-20 sm:py-28" id="servicos">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Os nossos serviços" title="Soluções completas para cada necessidade." intro="Da instalação à manutenção, tratamos da tecnologia que mantém a sua casa ou empresa segura e a funcionar." />
            <Reveal><Link to="/servicos" className="btn-outline shrink-0">Todos os serviços <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <Reveal delay={100} className="mt-12"><ServiceExplorer services={services} /></Reveal>
        </div>
      </section>

      {/* CONTRATOS */}
      <ContractHighlight image={contract} />

      {/* NO TERRENO (fotografias reais) */}
      <section className="py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="No terreno" title={<>A nossa equipa <span className="text-electric">em ação.</span></>} intro="Fotografias reais de instalações feitas pela equipa C.O CONNECT." />
            <Reveal><Link to="/projetos" className="btn-outline shrink-0">Ver projetos <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {REAL_PHOTOS.slice(0, 4).map((p, i) => (
              <Reveal key={p.caption} delay={i * 90} variant="3d">
                <figure className="group relative overflow-hidden rounded-2xl bg-navy-900">
                  <img src={p.src} alt={p.caption} loading="lazy" width={p.w} height={p.h} className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent p-4 pt-10 text-xs font-medium text-white sm:text-sm">{p.caption}</figcaption>
                </figure>
              </Reveal>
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
            <SectionHeading eyebrow="Pedido de orçamento" title="Vamos encontrar a solução certa para si?" intro="Explique-nos as suas necessidades. A nossa equipa entrará em contacto para apresentar uma solução adequada." />
            <Reveal delay={120}>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-electric" />{SITE.location}</li>
                <li className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-electric" /><a href={`tel:+${SITE.whatsappNumber}`} className="hover:text-electric">{SITE.whatsappDisplay}</a></li>
              </ul>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8"><WhatsAppIcon /> Prefere falar pelo WhatsApp?</a>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <div className="card p-6 sm:p-8"><QuoteForm /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function ContractHighlight({ image }: { image: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="bg-grid absolute inset-0" />
      <div className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full bg-electric/20 blur-[120px]" />
      <div className="container relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading dark eyebrow="Contratos de assistência técnica" title={<>A sua empresa não pode parar. <span className="text-electric-400">Nós cuidamos da tecnologia.</span></>} intro="Contratos de assistência técnica para garantir estabilidade, segurança e continuidade operacional." />
          <Reveal delay={100}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Gestão e manutenção de redes", "Manutenção preventiva e corretiva", "Sistemas de segurança eletrónica", "Resposta técnica rápida"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-sm text-white/85"><CheckCircle2 className="h-5 w-5 shrink-0 text-electric-400" />{x}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/assistencia-tecnica#proposta" className="btn-primary">Solicitar proposta de assistência <ArrowRight className="h-4 w-4" /></Link>
              <a href={waServiceLink("assistencia")} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark"><WhatsAppIcon /> Falar no WhatsApp</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={150} variant="right" className="relative">
          <img src={image} alt="Equipa técnica a monitorizar sistemas de uma empresa numa sala de controlo" loading="lazy" width={1400} height={906} className="aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover" />
          <div className="card-dark absolute -bottom-6 left-4 right-4 flex items-center gap-4 bg-navy-950/90 p-4 sm:left-auto sm:right-6 sm:w-80">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/20 text-electric-400"><Activity className="h-5 w-5" /></span>
            <p className="text-sm font-semibold leading-snug">Contrato não é despesa. É controlo, previsibilidade e menos falhas.</p>
          </div>
          <CircuitLines className="pointer-events-none absolute -right-10 -top-10 w-64 text-electric-500/25" />
        </Reveal>
      </div>
    </section>
  );
}

/** Números reais do próprio site (serviços, categorias e artigos publicados na Loja). Sem dados, o número não aparece. */
function SiteNumbers({ services }: { services: number }) {
  const cats = useCategories();
  const products = usePublicProducts();
  const items = [
    { value: services, label: "Áreas de serviço", hint: "da instalação à manutenção", to: "/servicos" },
    { value: cats.data.length, label: "Categorias na Loja", hint: "equipamentos de segurança e informática", to: "/loja" },
    { value: products.data.length, label: "Artigos no catálogo", hint: "peça informações pelo WhatsApp", to: "/loja" },
  ].filter((i) => i.value > 0);
  if (!items.length) return null;
  return (
    <section aria-label="A C.O CONNECT em números" className="relative z-10 -mt-px bg-navy-950 pb-14 pt-2 text-white">
      <div className={`container grid gap-4 ${items.length === 3 ? "sm:grid-cols-3" : items.length === 2 ? "sm:grid-cols-2" : ""}`}>
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 120} variant="3d">
            <Link to={it.to} className="group glass flex items-center gap-4 rounded-2xl px-5 py-4 transition duration-300 hover:-translate-y-1 hover:border-electric-500/50 hover:bg-white/10">
              <span className="min-w-[2.4ch] text-center font-display text-4xl font-extrabold text-electric-400 sm:text-5xl"><CountUp value={it.value} /></span>
              <span>
                <span className="block font-semibold">{it.label}</span>
                <span className="text-xs text-mist-300">{it.hint}</span>
              </span>
              <ArrowRight className="ml-auto h-4 w-4 text-mist-300 transition group-hover:translate-x-1 group-hover:text-white" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
