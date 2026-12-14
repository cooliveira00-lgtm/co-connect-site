import { Link } from "react-router-dom";
import { SITE } from "@/lib/site";

/** Logótipo oficial C.O CONNECT (só em fundos escuros). Sem ficheiro definido, mostra o nome em texto. */
export function Logo({ onDark = true, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="C.O CONNECT – página inicial" className={`inline-flex shrink-0 items-center ${className}`}>
      {SITE.logoSrc ? (
        <img src={SITE.logoSrc} alt="C.O CONNECT – Comércio & Serviços" width={720} height={167} className="h-10 w-auto sm:h-11" />
      ) : (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-xl font-extrabold tracking-tight ${onDark ? "text-white" : "text-navy-950"}`}>C.O CONNECT</span>
          <span className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${onDark ? "text-mist-300" : "text-navy-900/60"}`}>Comércio &amp; Serviços</span>
        </span>
      )}
    </Link>
  );
}
