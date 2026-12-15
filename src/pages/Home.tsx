import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Headset, CreditCard, UserCheck, Wrench, Settings2, Package,
  Server, Network, Cctv, FileSignature, Lightbulb, Building2, Mail, MapPin, CheckCircle2,
} from "lucide-react";
import heroEquip from "@/assets/img/hero-equipamentos.webp";
import promoImg from "@/assets/img/hero-banner.webp";
import sobreFoto from "@/assets/img/sobre-equipamentos.webp";
import { REAL_PHOTOS, cctvEscritorio } from "@/data/realPhotos";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { FacebookIcon, SERVICE_ICONS, TikTokIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ProductCard } from "@/components/shop/ProductCard";
import { useServices } from "@/lib/useServices";
import { useCategories, usePublicProducts } from "@/lib/usePublicData";
import { waLink, waPortugalLink, waServiceLink } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";
import { SHOP_CATEGORIES, categoryNameOf, hasPromo } from "@/data/shop";
import { SERVICE_OPTIONS } from "@/data/services";
import type { CategoryRow, ProductRow } from "@/lib/types";

/** O que a empresa faz, em três frentes (usado também na página Sobre). */
export const PILLARS = [
  { icon: Wrench, title: "Instalação", text: "Montamos e configuramos câmaras, controlo de acessos, cercas elétricas, portões automáticos, redes e UPS." },
  { icon: Settings2, title: "Manutenção", text: "Revemos, reparamos e atualizamos sistemas que já estão instalados, também com contrato de assistência." },
  { icon: Package, title: "Venda de equipamento", text: "Fornecemos o equipamento, para instalarmos nós ou para quem já tem técnico." },
];

const ADVANTAGES = [
  { icon: ShieldCheck, title: "Qualidade Garantida", text: "Produtos e soluções selecionados." },
  { icon: Headset, title: "Assistência Técnica", text: "Suporte e acompanhamento especializado." },
  { icon: CreditCard, title: "Pagamento Seguro", text: "Condições de pagamento transparentes." },
  { icon: UserCheck, title: "Atendimento Personalizado", text: "Soluções adaptadas a cada cliente." },
];

const BUSINESS = [
  { icon: Server, title: "Infraestrutura informática" },
  { icon: Network, title: "Redes corporativas" },
  { icon: Cctv, title: "Sistemas de segurança" },
  { icon: Building2, title: "Servidores empresariais" },
  { icon: FileSignature, title: "Contratos de manutenção" },
  { icon: Lightbulb, title: "Consultoria tecnológica" },
];

const VALUES = ["Qualidade", "Profissionalismo", "Inovação", "Segurança", "Compromisso com o cliente"];

export default function Home() {
  const { services } = useServices();
  const products = usePublicProducts();
  const { data: cats } = useCategories();
  const featured = useMemo(() => {
    const f = products.data.filter((p) => p.featured);
    return (f.length ? f : products.data).slice(0, 12);
  }, [products.data]);
  const promos = products.data.filter(hasPromo);

  return (
    <>
      <Seo
        title="C.O CONNECT – Loja e serviços de informática, segurança eletrónica e redes"
        description="Equipamentos de informática, câmaras de vigilância, controlo de acessos, redes e UPS em Angola, com instalação, manutenção e assistência técnica. Zango 4, Luanda."
      />

      {/* BANNER PRINCIPAL */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-[#0d2b55] text-white">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="container relative grid items-center gap-8 pb-24 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:pb-28 lg:pt-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-400">Informática · Segurança eletrónica · Redes</p>
            <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[3.7rem]">
              Tecnologia Inteligente.<br /><span className="text-electric-400">Segurança Garantida.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Descubra soluções tecnológicas para proteger, conectar e modernizar a sua casa e empresa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/loja" className="btn-primary px-6 py-3.5 uppercase tracking-wide">Explorar produtos <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/servicos" className="btn-ghost-dark px-6 py-3.5 uppercase tracking-wide">Conhecer os nossos serviços</Link>
            </div>
            <p className="mt-8 text-sm text-mist-300">{SITE.slogan}</p>
          </div>
          <div className="relative mx-auto w-full max-w-[560px]">
            <img
              src={heroEquip}
              alt="Técnico a instalar equipamentos: câmaras de vigilância, controlo de acessos, switches, router, computadores e UPS"
              width={644} height={640} fetchPriority="high"
              className="w-full [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_64%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_64%,transparent_100%)]"
            />
          </div>
        </div>
      </section>

      {/* VANTAGENS */}
      <section aria-label="Vantagens" className="relative z-10 -mt-14">
        <div className="container">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-navy-950/[0.08] bg-navy-950/[0.08] shadow-[0_20px_50px_-30px_rgba(6,21,43,.5)] sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((a) => (
              <li key={a.title} className="flex items-center gap-4 bg-white px-5 py-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric"><a.icon className="h-5 w-5" /></span>
                <span><span className="block font-display text-sm font-bold text-navy-950">{a.title}</span><span className="text-[13px] text-navy-900/65">{a.text}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DESTAQUES + BANNER PROMOCIONAL */}
      <section className="py-16 sm:py-20">
        <div className="container grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            <ProductCarousel title="Produtos em destaque" products={featured} cats={cats} loading={products.loading} />
          </div>
          <PromoBanner />
        </div>
      </section>

      {/* PROMOÇÕES (só quando o painel tiver produtos com preço promocional) */}
      {promos.length > 0 && (
        <section className="bg-mist py-16">
          <div className="container">
            <ProductCarousel title="Promoções" products={promos} cats={cats} link="/loja?promocoes=1" />
          </div>
        </section>
      )}

      {/* CATEGORIAS */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Loja" title="Comprar por categoria." />
            <Link to="/loja" className="btn-outline shrink-0">Ver toda a loja <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SHOP_CATEGORIES.map((g) => (
              <Link key={g.slug} to={`/loja?grupo=${g.slug}`} className="group flex flex-col rounded-2xl border border-navy-950/[0.08] bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-electric/30 hover:shadow-[0_18px_40px_-24px_rgba(6,21,43,.45)]">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric/15 to-electric/5 text-electric"><g.icon className="h-7 w-7" strokeWidth={1.6} /></span>
                <h3 className="mt-4 font-display text-base font-bold text-navy-950 sm:text-lg">{g.title}</h3>
                <p className="mt-1 flex-1 text-[13px] leading-relaxed text-navy-900/65 sm:text-sm">{g.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">Explorar <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="bg-navy-950 py-16 text-white sm:py-24">
        <div className="container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading dark eyebrow="Serviços C.O CONNECT" title="Não somos só uma loja." intro="Instalamos, configuramos e fazemos a manutenção das soluções tecnológicas da sua casa ou empresa." />
            <Link to="/servicos" className="btn-ghost-dark shrink-0">Todos os serviços <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((s) => {
              const Icon = SERVICE_ICONS[s.icon];
              const option = SERVICE_OPTIONS.includes(s.title) ? s.title : "";
              return (
                <article key={s.slug} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-electric-500/50">
                  <Link to={`/servicos/${s.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-navy-900" tabIndex={-1} aria-hidden="true">
                    <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-electric text-white"><Icon className="h-4 w-4" /></span>
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-base font-bold"><Link to={`/servicos/${s.slug}`} className="hover:text-electric-400">{s.title}</Link></h3>
                    <ul className="mt-2 flex-1 space-y-1 text-[13px] text-mist-300">
                      {s.solutions.slice(0, 3).map((x) => <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-400" />{x}</li>)}
                    </ul>
                    <div className="mt-4 flex gap-2">
                      <Link to={`/contactos${option ? `?servico=${encodeURIComponent(option)}` : ""}#orcamento`} className="btn-primary flex-1 px-2 py-2 text-xs">Pedir orçamento</Link>
                      <a href={waServiceLink(s.slug)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp sobre ${s.title}`} className="btn-whatsapp px-3 py-2"><WhatsAppIcon className="h-4 w-4" /></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUÇÕES PARA EMPRESAS */}
      <section className="py-16 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Soluções para empresas" title="A tecnologia certa para o crescimento da sua empresa." intro="Ajudamos empresas a modernizar a sua infraestrutura tecnológica, melhorar a segurança e garantir a continuidade das suas operações." />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {BUSINESS.map((b) => (
                <li key={b.title} className="flex items-center gap-3 rounded-xl border border-navy-950/[0.08] bg-white px-4 py-3 text-sm font-medium text-navy-950">
                  <b.icon className="h-5 w-5 shrink-0 text-electric" /> {b.title}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/assistencia-tecnica#proposta" className="btn-primary uppercase tracking-wide">Solicitar proposta comercial <ArrowRight className="h-4 w-4" /></Link>
              <a href={waServiceLink("empresas")} target="_blank" rel="noopener noreferrer" className="btn-outline"><WhatsAppIcon className="h-4 w-4 text-[#1A9A4A]" /> Falar no WhatsApp</a>
            </div>
          </div>
          <Reveal>
            <img src={cctvEscritorio} alt="Configuração de sistema CCTV num escritório, feita pela equipa C.O CONNECT" loading="lazy" width={825} height={1100} className="aspect-[4/3.4] w-full rounded-3xl object-cover" />
          </Reveal>
        </div>
      </section>

      <ProcessSteps />

      {/* QUEM SOMOS */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <img src={sobreFoto} alt="Técnico da C.O CONNECT com um gravador de vídeo e uma UPS, junto aos monitores de videovigilância" width={720} height={960} loading="lazy" className="aspect-[4/4.2] w-full rounded-3xl object-cover object-[50%_35%]" />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="Quem somos" title="C.O CONNECT – Comércio & Serviços" />
            <div className="mt-6 space-y-4 leading-relaxed text-navy-900/75">
              <p>A C.O CONNECT – Comércio &amp; Serviços é uma empresa dedicada à comercialização de equipamentos tecnológicos e à prestação de serviços especializados nas áreas de informática, redes e segurança eletrónica.</p>
              <p>Trabalhamos para oferecer soluções eficientes, modernas e adaptadas às necessidades de particulares e empresas, combinando tecnologia, conhecimento técnico e atendimento personalizado.</p>
              <p>A nossa missão é proporcionar tecnologia acessível, segurança e conectividade, ajudando os nossos clientes a proteger os seus espaços e a desenvolver os seus negócios.</p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {VALUES.map((v) => <li key={v} className="rounded-full border border-electric/25 bg-white px-3.5 py-1.5 text-sm font-medium text-navy-950">{v}</li>)}
            </ul>
            <Link to="/sobre" className="btn-outline mt-8">Mais sobre a empresa <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* TRABALHOS (fotografias reais) */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Trabalhos" title="Fotografias do nosso trabalho." intro="Instalações feitas pela equipa C.O CONNECT." />
            <Link to="/projetos" className="btn-outline shrink-0">Ver projetos <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {REAL_PHOTOS.slice(0, 4).map((p) => (
              <figure key={p.caption}>
                <img src={p.src} alt={p.caption} loading="lazy" width={p.w} height={p.h} className="aspect-[3/4] w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-xs text-navy-900/70 sm:text-sm">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTOS E ORÇAMENTO */}
      <section id="orcamento" className="scroll-mt-32 bg-mist py-16 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Contactos" title="Fale connosco." intro="Escolha o contacto do seu país. Os contactos de Angola e de Portugal são diferentes." />
            <div className="mt-8 grid gap-4">
              <div className="rounded-2xl border border-navy-950/[0.08] bg-white p-5">
                <p className="font-display font-bold text-navy-950">{SITE.markets.angola.flag} Angola</p>
                <ul className="mt-3 space-y-2 text-sm text-navy-900/80">
                  <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-electric"><WhatsAppIcon className="h-4 w-4 text-[#1A9A4A]" /> {SITE.markets.angola.whatsappDisplay}</a></li>
                  <li><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 break-all hover:text-electric"><Mail className="h-4 w-4 shrink-0 text-electric" /> {SITE.email}</a></li>
                  <li className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-electric" /> {SITE.location}</li>
                  <li className="flex gap-4 pt-1">
                    <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-electric"><FacebookIcon className="h-4 w-4" /> Facebook</a>
                    <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-electric"><TikTokIcon className="h-4 w-4" /> TikTok</a>
                  </li>
                </ul>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-4 w-full"><WhatsAppIcon /> WhatsApp Angola</a>
              </div>
              <div className="rounded-2xl border border-navy-950/[0.08] bg-white p-5">
                <p className="font-display font-bold text-navy-950">{SITE.markets.portugal.flag} Portugal</p>
                <p className="mt-3 inline-flex items-center gap-2 text-sm text-navy-900/80"><WhatsAppIcon className="h-4 w-4 text-[#1A9A4A]" /> {SITE.markets.portugal.whatsappDisplay}</p>
                <a href={waPortugalLink()} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4 w-full"><WhatsAppIcon className="h-4 w-4 text-[#1A9A4A]" /> WhatsApp Portugal</a>
              </div>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-navy-950">Pedido de orçamento</h3>
            <p className="mb-6 mt-1 text-sm text-navy-900/65">Para clientes em Angola. Diga-nos o que precisa e onde; respondemos pelo contacto que indicar.</p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ProductCarousel({ title, products, cats, loading = false, link = "/loja" }: { title: string; products: ProductRow[]; cats: CategoryRow[]; loading?: boolean; link?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current; if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">{title}</h2>
        <div className="flex items-center gap-2">
          <Link to={link} className="mr-2 hidden text-sm font-semibold text-electric hover:underline sm:inline">Ver todos</Link>
          <button type="button" onClick={() => move(-1)} aria-label="Anteriores" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-950/10 bg-white text-navy-950 hover:border-electric hover:text-electric"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Seguintes" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-950/10 bg-white text-navy-950 hover:border-electric hover:text-electric"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
      {loading ? (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-mist" />)}</div>
      ) : products.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-navy-950/15 p-8 text-center text-navy-900/65">
          Catálogo em atualização. <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-electric">Pergunte-nos pelo WhatsApp</a>.
        </div>
      ) : (
        <div ref={track} className="-mx-1 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-3 [scrollbar-width:thin]">
          {products.map((p) => (
            <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[calc(50%-8px)] xl:w-[calc(33.333%-11px)]">
              <ProductCard product={p} category={categoryNameOf(p, cats)} />
            </div>
          ))}
        </div>
      )}
      <Link to={link} className="mt-2 inline-flex text-sm font-semibold text-electric sm:hidden">Ver todos →</Link>
    </div>
  );
}

function PromoBanner() {
  return (
    <aside className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-950 p-6 text-white">
      <img src={promoImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">Soluções completas</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight">Soluções tecnológicas à sua medida</h2>
        <p className="mt-2 text-sm text-white/85">Equipamentos, instalação e assistência técnica para particulares e empresas.</p>
        <Link to="/servicos" className="btn-primary mt-5 w-full uppercase tracking-wide">Explorar soluções <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </aside>
  );
}
