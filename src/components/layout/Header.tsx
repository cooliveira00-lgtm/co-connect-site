import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? "border-white/10 bg-[#071326]/[0.98] shadow-[0_10px_30px_-15px_rgba(0,0,0,.6)] backdrop-blur-xl" : "border-transparent bg-[#071326]"}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy-950">
        Saltar para o conteúdo
      </a>
      <div className={`container flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? "h-[64px]" : "h-[72px]"}`}>
        <Logo />
        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative rounded-lg px-3 py-2 text-[14px] font-medium transition-colors ${isActive ? "text-white after:absolute after:inset-x-3 after:-bottom-[3px] after:h-0.5 after:rounded-full after:bg-electric-500" : "text-mist-300 hover:text-white"}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contactos#orcamento" className="btn-primary hidden px-4 py-2.5 text-xs uppercase tracking-wide sm:inline-flex">
            Solicitar orçamento
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div id="menu-movel" className={`xl:hidden ${open ? "block" : "hidden"}`}>
        <nav aria-label="Navegação móvel" className="container h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 pb-10 pt-4">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => `flex items-center justify-between border-b border-white/5 py-4 text-lg font-medium ${isActive ? "text-electric-400" : "text-white"}`}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link to="/contactos#orcamento" className="btn-primary w-full py-4 uppercase">Solicitar orçamento</Link>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full py-4">
              <WhatsAppIcon /> WhatsApp {SITE.whatsappDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
