import { Link } from "react-router-dom";
import { Clock, MapPin, Phone } from "lucide-react";
import { useSettings } from "@/lib/usePublicData";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { waLink } from "@/lib/whatsapp";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();
  const hours = useSettings().business_hours?.trim();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-mist-300">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-electric/10 blur-3xl" />
      <div className="container relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Segurança eletrónica, informática e redes para empresas e particulares. Zango 4, Lado B, Luanda.
          </p>
          <div className="mt-6 flex gap-3">
            <SocialLink href={SITE.social.facebook} label="Facebook da C.O CONNECT"><FacebookIcon className="h-4 w-4" /></SocialLink>
            <SocialLink href={SITE.social.instagram} label="Instagram da C.O CONNECT"><InstagramIcon className="h-4 w-4" /></SocialLink>
            <SocialLink href={SITE.social.tiktok} label="TikTok da C.O CONNECT"><TikTokIcon className="h-4 w-4" /></SocialLink>
            <SocialLink href={waLink()} label="WhatsApp da C.O CONNECT"><WhatsAppIcon className="h-4 w-4" /></SocialLink>
          </div>
        </div>
        <FooterCol title="Navegação">
          {NAV.map((n) => <li key={n.to}><Link className="hover:text-white" to={n.to}>{n.label}</Link></li>)}
        </FooterCol>
        <FooterCol title="Serviços">
          {SERVICES.map((s) => <li key={s.slug}><Link className="hover:text-white" to={`/servicos/${s.slug}`}>{s.title}</Link></li>)}
        </FooterCol>
        <FooterCol title="Contactos">
          <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />{SITE.location}</li>
          {hours && <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" /><span className="whitespace-pre-line">{hours}</span></li>}
          <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" /><a className="hover:text-white" href={`tel:+${SITE.whatsappNumber}`}>{SITE.whatsappDisplay}</a></li>
          <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-2 px-4 py-2.5"><WhatsAppIcon className="h-4 w-4" /> Falar no WhatsApp</a></li>
        </FooterCol>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.legalName}. Todos os direitos reservados.
            <span className="block text-mist-300/70 md:inline md:before:mx-2 md:before:content-['·']">{SITE.signature}</span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link className="hover:text-white" to="/privacidade">Política de privacidade</Link></li>
            <li><Link className="hover:text-white" to="/termos">Termos e condições</Link></li>
            <li><Link className="hover:text-white" to="/cookies">Política de cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-electric-500 hover:bg-electric/20">
      {children}
    </a>
  );
}
