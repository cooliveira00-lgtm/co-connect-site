import { Link } from "react-router-dom";
import { Clock, Mail, MapPin } from "lucide-react";
import { usePublicProducts, useSettings } from "@/lib/usePublicData";
import { hasPromo } from "@/data/shop";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/lib/site";
import { waLink, waPortugalLink } from "@/lib/whatsapp";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();
  const hours = useSettings().business_hours?.trim();
  const { data: products } = usePublicProducts();
  const promos = products.some(hasPromo);
  return (
    <footer className="bg-navy-950 text-mist-300">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Venda de equipamentos e serviços de informática, redes e segurança eletrónica para particulares e empresas. Zango 4, Lado B, Luanda.
          </p>
          <p className="mt-4 font-display text-sm font-semibold text-white">{SITE.slogan}</p>
          <div className="mt-5 flex gap-3">
            <SocialLink href={SITE.social.facebook} label="Facebook da C.O CONNECT"><FacebookIcon className="h-4 w-4" /></SocialLink>
            <SocialLink href={SITE.social.tiktok} label="TikTok da C.O CONNECT"><TikTokIcon className="h-4 w-4" /></SocialLink>
            <SocialLink href={waLink()} label="WhatsApp da C.O CONNECT (Angola)"><WhatsAppIcon className="h-4 w-4" /></SocialLink>
          </div>
        </div>
        <FooterCol title="Loja">
          <li><Link className="hover:text-white" to="/loja?grupo=informatica">Informática</Link></li>
          <li><Link className="hover:text-white" to="/loja?grupo=seguranca-eletronica">Segurança Eletrónica</Link></li>
          <li><Link className="hover:text-white" to="/loja?grupo=redes-e-infraestrutura">Redes</Link></li>
          <li><Link className="hover:text-white" to="/loja?grupo=equipamentos-e-acessorios">Acessórios</Link></li>
          {promos && <li><Link className="hover:text-white" to="/loja?promocoes=1">Promoções</Link></li>}
          <li><Link className="hover:text-white" to="/loja">Ver toda a loja</Link></li>
        </FooterCol>
        <FooterCol title="Serviços">
          <li><Link className="hover:text-white" to="/servicos/cameras-de-vigilancia-cctv">CCTV</Link></li>
          <li><Link className="hover:text-white" to="/servicos/controlo-de-acessos">Controlo de Acessos</Link></li>
          <li><Link className="hover:text-white" to="/servicos/informatica-e-redes">Redes</Link></li>
          <li><Link className="hover:text-white" to="/assistencia-tecnica">Assistência Técnica</Link></li>
          <li><Link className="hover:text-white" to="/servicos/servidores-e-sistemas-empresariais">Servidores</Link></li>
          <li><Link className="hover:text-white" to="/servicos/seguranca-perimetral">Segurança Perimetral</Link></li>
          <li><Link className="hover:text-white" to="/servicos">Todos os serviços</Link></li>
        </FooterCol>
        <FooterCol title="Empresa">
          {NAV.filter((n) => ["/sobre", "/projetos", "/assistencia-tecnica", "/contactos"].includes(n.to)).map((n) => <li key={n.to}><Link className="hover:text-white" to={n.to}>{n.label}</Link></li>)}
        </FooterCol>
        <FooterCol title="Contactos">
          <li><a className="flex gap-3 hover:text-white" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25C063]" /><span><span className="block text-[11px] uppercase tracking-wider text-mist-300/70">WhatsApp Angola</span>{SITE.markets.angola.whatsappDisplay}</span></a></li>
          <li><a className="flex gap-3 hover:text-white" href={waPortugalLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25C063]" /><span><span className="block text-[11px] uppercase tracking-wider text-mist-300/70">WhatsApp Portugal</span>{SITE.markets.portugal.whatsappDisplay}</span></a></li>
          <li><a className="flex gap-3 hover:text-white" href={`mailto:${SITE.email}`}><Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />{SITE.email}</a></li>
          <li><a className="flex gap-3 hover:text-white" href={SITE.social.facebook} target="_blank" rel="noopener noreferrer"><FacebookIcon className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />Facebook COCONNECT</a></li>
          <li><a className="flex gap-3 hover:text-white" href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer"><TikTokIcon className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />TikTok {SITE.social.tiktokHandle}</a></li>
          <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />{SITE.location}</li>
          {hours && <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" /><span className="whitespace-pre-line">{hours}</span></li>}
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {year} {SITE.legalName}. Todos os direitos reservados.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link className="hover:text-white" to="/privacidade">Política de privacidade</Link></li>
            <li><Link className="hover:text-white" to="/termos">Termos e condições</Link></li>
            <li><Link className="hover:text-white" to="/devolucoes">Política de devoluções</Link></li>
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
