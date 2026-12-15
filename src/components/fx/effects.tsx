import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Botão "voltar ao topo", visível depois de descer a página. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      className={`fixed bottom-[5.5rem] right-6 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-navy-950/80 text-white shadow-lg backdrop-blur transition duration-300 hover:bg-electric sm:inline-flex sm:right-7 sm:bottom-[6.25rem] ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

/** Faixa contínua em movimento (pausa ao passar o rato e com "reduzir movimento"). */
