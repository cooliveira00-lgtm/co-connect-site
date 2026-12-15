import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICE_ICONS, WhatsAppIcon } from "@/components/ui/icons";
import { CtaBand, ServiceCard } from "@/components/blocks";
import { useServices } from "@/lib/useServices";
import { waServiceLink } from "@/lib/whatsapp";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { services, loading } = useServices();
  const service = services.find((s) => s.slug === slug);
  if (!service) return loading ? <div className="min-h-[60vh]" /> : <NotFound />;
  const Icon = SERVICE_ICONS[service.icon];
  const others = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <Seo title={`${service.title} em Angola`} description={service.description} image={service.image.startsWith("http") ? service.image : undefined} />
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="container relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <Link to="/servicos" className="mb-5 flex w-fit items-center gap-2 text-sm text-mist-300 hover:text-white"><ArrowLeft className="h-4 w-4" /> Todos os serviços</Link>
            <p className="eyebrow mt-8">Serviço {service.number}</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] sm:text-5xl">{service.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist-300">{service.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={`/contactos?servico=${encodeURIComponent(service.title)}#orcamento`} className="btn-primary">Solicitar orçamento <ArrowRight className="h-4 w-4" /></Link>
              <a href={waServiceLink(service.slug)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><WhatsAppIcon /> Pedir pelo WhatsApp</a>
            </div>
          </div>
          <div className="relative">
            <img src={service.image} alt={service.image_alt ?? service.title} width={1024} height={768} className="aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover" />
            <span className="absolute -bottom-5 left-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-electric text-white shadow-glow"><Icon className="h-7 w-7" /></span>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">O que fazemos</p>
            <h2 className="h-section mt-4">Soluções incluídas</h2>
            <p className="mt-4 text-navy-900/70">Cada solução é dimensionada após avaliação técnica do local e das suas necessidades.</p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.solutions.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 50}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-navy-950/10 bg-white p-4 font-medium">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-electric" /> {s}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      {others.length > 0 && (
        <section className="bg-mist py-20">
          <div className="container">
            <h2 className="font-display text-2xl font-extrabold uppercase">Outros serviços</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}</div>
          </div>
        </section>
      )}
      <CtaBand whatsappKey={service.slug} />
    </>
  );
}
