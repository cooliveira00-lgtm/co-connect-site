import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Search, ArrowRight, Tag } from "lucide-react";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";
import { waLink, waPortugalLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useCategories, usePublicProducts } from "@/lib/usePublicData";
import { useServices } from "@/lib/useServices";
import { SHOP_CATEGORIES, SHOP_SECTIONS, categoriesOfGroup, hasPromo } from "@/data/shop";

type MenuLink = { to: string; label: string };
type MenuGroup = { heading?: string; links: MenuLink[] };
type MenuItem = { label: string; to: string; end?: boolean; groups?: MenuGroup[] };

/** Serviços ligados a cada área da loja (para os menus). */
const AREA_SERVICES: Record<string, string[]> = {
  informatica: ["informatica-e-assistencia-tecnica", "servidores-e-sistemas-empresariais"],
  "seguranca-eletronica": ["cameras-de-vigilancia-cctv", "controlo-de-acessos", "seguranca-perimetral"],
  "redes-e-infraestrutura": ["informatica-e-redes", "solucoes-em-ups"],
};

function useMenu(promos: boolean): MenuItem[] {
  const { data: cats } = useCategories();
  const { services } = useServices();
  const svc = (slugs: string[]) => services.filter((s) => slugs.includes(s.slug)).map((s) => ({ to: `/servicos/${s.slug}`, label: s.title }));
  return [
    { label: "Início", to: "/", end: true },
    {
      label: "Loja", to: "/loja",
      groups: [
        { heading: "Categorias", links: SHOP_CATEGORIES.map((g) => ({ to: `/loja?grupo=${g.slug}`, label: g.title })) },
        { links: [...(promos ? [{ to: "/loja?promocoes=1", label: "Promoções" }] : []), { to: "/loja", label: "Ver toda a loja" }] },
      ],
    },
    ...SHOP_SECTIONS.map((g) => ({
      label: g.title, to: `/loja?grupo=${g.slug}`,
      groups: [
        { heading: "Produtos", links: [...categoriesOfGroup(g, cats).map((c) => ({ to: `/loja?categoria=${encodeURIComponent(c.id)}`, label: c.name })), { to: `/loja?grupo=${g.slug}`, label: `Ver tudo em ${g.title}` }] },
        { heading: "Serviços", links: svc(AREA_SERVICES[g.slug] ?? []) },
      ].filter((x) => x.links.length > 0),
    })),
    {
      label: "Serviços", to: "/servicos",
      groups: [
        { heading: "Serviços", links: services.map((s) => ({ to: `/servicos/${s.slug}`, label: s.title })) },
        { heading: "Empresas", links: [{ to: "/assistencia-tecnica", label: "Assistência técnica e contratos" }, { to: "/servicos", label: "Ver todos os serviços" }] },
      ],
    },
    { label: "Sobre nós", to: "/sobre", groups: [{ links: [{ to: "/sobre", label: "Sobre a C.O CONNECT" }, { to: "/projetos", label: "Projetos realizados" }] }] },
    { label: "Contactos", to: "/contactos" },
  ];
}

function SearchBox({ className = "", onDone }: { className?: string; onDone?: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); navigate(q.trim() ? `/loja?q=${encodeURIComponent(q.trim())}` : "/loja"); setQ(""); onDone?.(); };
  return (
    <form role="search" onSubmit={submit} className={`relative ${className}`}>
      <label htmlFor={onDone ? "pesquisa-movel" : "pesquisa"} className="sr-only">Pesquisar produtos</label>
      <input id={onDone ? "pesquisa-movel" : "pesquisa"} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar produtos: câmaras, routers, UPS…"
        className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.07] pl-4 pr-12 text-sm text-white placeholder:text-mist-300/80 focus:border-electric-500 focus:outline-none focus:ring-2 focus:ring-electric-500/30" />
      <button type="submit" aria-label="Pesquisar" className="absolute right-1 top-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-electric text-white hover:bg-electric-500"><Search className="h-4 w-4" /></button>
    </form>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const { data: products } = usePublicProducts();
  const promos = products.some(hasPromo);
  const menu = useMenu(promos);

  useEffect(() => setOpen(false), [pathname, search]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-[#071326] shadow-[0_10px_30px_-18px_rgba(0,0,0,.7)]">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy-950">
        Saltar para o conteúdo
      </a>
      {/* Barra superior */}
      <div className="border-b border-white/10 bg-navy-950 text-[12px] text-mist-300">
        <div className="container flex h-9 items-center justify-between gap-4">
          <p className="truncate"><span className="font-semibold text-white">Bem-vindo à C.O CONNECT</span><span className="hidden sm:inline"> | Tecnologia, Informática e Segurança Eletrónica</span></p>
          <p className="hidden shrink-0 items-center gap-4 md:flex">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">{SITE.markets.angola.flag} Angola {SITE.markets.angola.whatsappDisplay}</a>
            <span className="text-white/20">|</span>
            <a href={waPortugalLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">{SITE.markets.portugal.flag} Portugal {SITE.markets.portugal.whatsappDisplay}</a>
          </p>
        </div>
      </div>

      {/* Logótipo, pesquisa e ações */}
      <div className="container flex h-[68px] items-center gap-4 lg:gap-8">
        <Logo />
        <SearchBox className="hidden flex-1 md:block lg:max-w-xl" />
        <div className="ml-auto flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-white hover:bg-white/5 lg:inline-flex">
            <WhatsAppIcon className="h-5 w-5 text-[#25C063]" /> <span className="leading-tight"><span className="block text-[11px] text-mist-300">WhatsApp Angola</span>{SITE.markets.angola.whatsappDisplay}</span>
          </a>
          <Link to="/contactos#orcamento" className="btn-primary hidden px-4 py-2.5 text-xs uppercase tracking-wide sm:inline-flex">Pedir orçamento</Link>
          <button type="button" onClick={() => setOpen((v) => !v)} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white xl:hidden"
            aria-expanded={open} aria-controls="menu-movel" aria-label={open ? "Fechar menu" : "Abrir menu"}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu principal (computador) */}
      <nav aria-label="Navegação principal" className="hidden border-t border-white/10 xl:block">
        <ul className="container flex h-12 items-center gap-1">
          {menu.map((item) => <DesktopItem key={item.label} item={item} />)}
          {promos && <li className="ml-auto"><Link to="/loja?promocoes=1" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-electric-400 hover:text-white"><Tag className="h-4 w-4" /> Promoções</Link></li>}
        </ul>
      </nav>

      {/* Menu móvel */}
      <div id="menu-movel" className={`xl:hidden ${open ? "block" : "hidden"}`}>
        <nav aria-label="Navegação móvel" className="container h-[calc(100dvh-104px)] overflow-y-auto border-t border-white/10 pb-10 pt-4">
          <SearchBox className="md:hidden" onDone={() => setOpen(false)} />
          <ul className="mt-2 flex flex-col">
            {menu.map((item) => (
              <li key={item.label} className="border-b border-white/5">
                {item.groups ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-medium text-white">
                      {item.label} <ChevronDown className="h-5 w-5 opacity-60 transition group-open:rotate-180" />
                    </summary>
                    <div className="pb-4 pl-3">
                      <Link to={item.to} className="block py-2 text-[15px] font-semibold text-electric-400">Abrir {item.label}</Link>
                      {item.groups.map((g, k) => (
                        <div key={k} className="mt-1">
                          {g.heading && <p className="pt-2 text-[11px] font-semibold uppercase tracking-wider text-mist-300/70">{g.heading}</p>}
                          {g.links.map((l) => <Link key={l.to + l.label} to={l.to} className="block py-2 text-[15px] text-mist-300 hover:text-white">{l.label}</Link>)}
                        </div>
                      ))}
                    </div>
                  </details>
                ) : (
                  <NavLink to={item.to} end={item.end} className={({ isActive }) => `flex items-center justify-between py-4 text-lg font-medium ${isActive ? "text-electric-400" : "text-white"}`}>
                    {item.label} <ArrowRight className="h-4 w-4 opacity-50" />
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link to="/contactos#orcamento" className="btn-primary w-full py-4 uppercase">Pedir orçamento</Link>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full py-3.5"><WhatsAppIcon /> Angola {SITE.markets.angola.whatsappDisplay}</a>
            <a href={waPortugalLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark w-full py-3.5"><WhatsAppIcon /> Portugal {SITE.markets.portugal.whatsappDisplay}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function DesktopItem({ item }: { item: MenuItem }) {
  const { pathname } = useLocation();
  const active = item.end ? pathname === item.to : pathname.startsWith(item.to.split("?")[0]) && item.to !== "/" && !item.to.includes("?");
  const cls = `inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${active ? "text-white" : "text-mist-300 hover:text-white"}`;
  if (!item.groups) return <li><NavLink to={item.to} end={item.end} className={cls}>{item.label}</NavLink></li>;
  return (
    <li className="group relative">
      <Link to={item.to} className={cls} aria-haspopup="true">{item.label} <ChevronDown className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180" /></Link>
      <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className={`grid gap-6 rounded-2xl border border-navy-950/10 bg-white p-5 text-navy-950 shadow-[0_24px_60px_-20px_rgba(6,21,43,.45)] ${item.groups.length > 1 ? "w-[520px] grid-cols-2" : "w-64"}`}>
          {item.groups.map((g, k) => <MenuColumn key={k} group={g} />)}
        </div>
      </div>
    </li>
  );
}

function MenuColumn({ group }: { group: MenuGroup }): ReactNode {
  return (
    <div>
      {group.heading && <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-navy-900/45">{group.heading}</p>}
      <ul className="space-y-0.5">
        {group.links.map((l) => (
          <li key={l.to + l.label}><Link to={l.to} className="block rounded-lg px-2 py-1.5 text-sm text-navy-900/80 hover:bg-mist hover:text-electric">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
