import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { MapPin, Phone, Clock, Globe } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHero, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ContactForm } from "@/components/forms/ContactForm";
import { useSettings } from "@/lib/usePublicData";
import { waLink } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";
import { SERVICE_OPTIONS } from "@/data/services";

/** Só aceita mapas incorporados do Google Maps. */
export const safeMapUrl = (u?: string) => (u && /^https:\/\/(www\.)?google\.com\/maps\/embed\?/.test(u) ? u : null);

export default function Contacts() {
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const settings = useSettings();
  const preset = params.get("servico") ?? "";
  const defaultService = SERVICE_OPTIONS.includes(preset) ? preset : "";
  const mapUrl = safeMapUrl(settings.map_embed_url);
  const hours = settings.business_hours?.trim();

  useEffect(() => {
    if (hash) setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 80);
  }, [hash]);

  return (
    <>
      <Seo title="Contactos e pedidos de orçamento" description="Contacte a C.O CONNECT em Luanda (Zango 4) pelo WhatsApp +244 951 056 009 ou peça um orçamento online para segurança eletrónica, informática e redes." />
      <PageHero eyebrow="Contactos" title="Fale com a C.O CONNECT." intro="Estamos disponíveis para esclarecer dúvidas e preparar uma proposta adequada às suas necessidades.">
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-6 py-3.5"><WhatsAppIcon /> WhatsApp {SITE.whatsappDisplay}</a>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard icon={<WhatsAppIcon className="h-6 w-6" />} title="WhatsApp">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-electric">{SITE.whatsappDisplay}</a>
          </InfoCard>
          <InfoCard icon={<MapPin className="h-6 w-6" />} title="Localização">{SITE.location}</InfoCard>
          <InfoCard icon={<Clock className="h-6 w-6" />} title="Horário de atendimento">
            {hours ? <span className="whitespace-pre-line">{hours}</span> : <span className="text-navy-900/60">Confirme o horário pelo WhatsApp.</span>}
          </InfoCard>
          <InfoCard icon={<Globe className="h-6 w-6" />} title="Redes sociais">
            <div className="flex flex-col gap-1.5">
              <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-electric"><FacebookIcon className="h-4 w-4" /> Facebook</a>
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-electric"><InstagramIcon className="h-4 w-4" /> Instagram {SITE.social.instagramHandle}</a>
            </div>
          </InfoCard>
        </div>
      </section>

      <section id="orcamento" className="scroll-mt-24 bg-mist py-20 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Pedido de orçamento" title="Vamos encontrar a solução certa para si?" intro="Explique-nos as suas necessidades. A nossa equipa entrará em contacto para apresentar uma solução adequada." />
          <Reveal><div className="card p-6 sm:p-8"><QuoteForm key={defaultService} defaultService={defaultService} /></div></Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Mensagem" title="Formulário de contacto" intro="Tem uma pergunta geral? Envie-nos uma mensagem." />
            <Reveal delay={100}><div className="card mt-8 p-6 sm:p-8"><ContactForm /></div></Reveal>
          </div>
          <Reveal delay={100}>
            {mapUrl ? (
              <iframe title="Mapa de localização da C.O CONNECT" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[420px] w-full rounded-3xl border-0 shadow-card" />
            ) : (
              <div className="relative flex h-full min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-navy-950 p-8 text-center text-white">
                <div className="bg-grid absolute inset-0" />
                <MapPin className="relative h-10 w-10 text-electric-400" />
                <p className="relative mt-4 font-display text-xl font-bold">{SITE.location}</p>
                <p className="relative mt-2 max-w-sm text-sm text-mist-300">Para a localização exata, fale connosco pelo WhatsApp.</p>
                <a href={waLink("Olá, C.O CONNECT! Pode enviar-me a vossa localização?")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp relative mt-6"><WhatsAppIcon /> Pedir localização</a>
                <a href={`tel:+${SITE.whatsappNumber}`} className="relative mt-3 inline-flex items-center gap-2 text-sm text-mist-300 hover:text-white"><Phone className="h-4 w-4" /> Ligar {SITE.whatsappDisplay}</a>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="h-full">
      <div className="card h-full p-6">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric/10 text-electric">{icon}</span>
        <h2 className="mt-4 font-display font-bold">{title}</h2>
        <div className="mt-2 text-[15px] text-navy-900/80">{children}</div>
      </div>
    </Reveal>
  );
}
