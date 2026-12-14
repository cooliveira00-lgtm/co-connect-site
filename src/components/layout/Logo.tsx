import { Link } from "react-router-dom";
import { SITE } from "@/lib/site";

/**
 * Logótipo C.O CONNECT.
 * O ficheiro oficial ainda não foi fornecido: enquanto `SITE.logoSrc` estiver vazio,
 * mostra-se apenas o nome da empresa em texto simples (não é um logótipo novo).
 */
export function Logo({ onDark = true, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="C.O CONNECT – página inicial" className={`inline-flex shrink-0 items-center ${className}`}>
      {SITE.logoSrc ? (
        <img src={SITE.logoSrc} alt="C.O CONNECT – Comércio & Serviços" className="h-10 w-auto" />
      ) : (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-xl font-extrabold tracking-tight ${onDark ? "text-white" : "text-navy-950"}`}>C.O CONNECT</span>
          <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${onDark ? "text-mist-300" : "text-navy-900/60"}`}>Comércio &amp; Serviços</span>
        </span>
      )}
    </Link>
  );
}
