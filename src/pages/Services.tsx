import { Seo } from "@/components/Seo";
import { PageHero } from "@/components/ui/Section";
import { CtaBand, ServiceCard } from "@/components/blocks";
import { useServices } from "@/lib/useServices";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Services() {
  const { services } = useServices();
  return (
    <>
      <Seo title="Serviços" description="CCTV, controlo de acessos, cercas elétricas e portões automáticos, informática e redes, UPS, criação de websites e consultoria em Angola." />
      <PageHero eyebrow="Serviços" title="Soluções profissionais de tecnologia e segurança." intro="Instalação, configuração e manutenção com acompanhamento técnico, para empresas e particulares em Angola.">
        <Link to="/contactos#orcamento" className="btn-primary">Solicitar orçamento <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>
      <section className="bg-mist py-16 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
